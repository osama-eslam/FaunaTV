import "server-only";

import { paypalFetch } from "./client";
import { createSupabaseServiceClient } from "@/lib/supabase/service";
import type { BillingInterval, SubscriptionPlanRow } from "@/lib/premium/types";

/**
 * Creating the PayPal billing plans that back our own.
 *
 * PayPal's model is two levels: a **product** (the thing being sold, one per
 * merchant here) and **plans** under it (price + cadence). Our
 * `subscription_plans` rows are the source of truth for what is on sale; this
 * mirrors each active one into PayPal and stores the resulting id back on the
 * row.
 *
 * ------------------------------------------------------------------
 * Why this is an explicit action and not a lazy "create if missing"
 * ------------------------------------------------------------------
 * Creating a plan on a **live** PayPal account is a real, externally visible
 * act, and PayPal plans cannot be deleted — only deactivated. A lazily
 * self-healing bootstrap that ran on a cold start would quietly accumulate
 * duplicates on the merchant's live account every time a row was edited or a
 * deploy raced itself.
 *
 * So it is a deliberate POST to /api/paypal/plans, run by an administrator,
 * and it is idempotent against our own database: a plan that already carries a
 * `paypal_plan_id` is skipped rather than recreated.
 */

const PRODUCT_NAME = "FaunaTV Premium";

/**
 * PayPal's product category for this catalogue.
 *
 * `category` is an **enum**, not free text, and PayPal rejects anything outside
 * it with a flat `INVALID_REQUEST / "violates schema"` that names no field. An
 * earlier version of this file sent `ONLINE_GAMING_OR_STREAMING`, which reads
 * like a plausible member of that enum and is not one — that was the 400.
 *
 * `DIGITAL_MEDIA_BOOKS_MOVIES_MUSIC` is a real member and the closest fit for a
 * documentary archive. `ENTERTAINMENT_AND_MEDIA` and `ONLINE_SERVICES` are also
 * valid if a different classification is ever wanted; the override exists so
 * that is a configuration change rather than a deploy.
 *
 * The field is optional in PayPal's schema — omitting it entirely is also valid
 * and is what the override does when set to an empty string.
 */
const PRODUCT_CATEGORY = "DIGITAL_MEDIA_BOOKS_MOVIES_MUSIC";

/** PayPal's own limits, applied before sending rather than discovered by a 400. */
const PRODUCT_NAME_MAX = 127;
const PRODUCT_DESCRIPTION_MAX = 256;
const PLAN_NAME_MAX = 127;
/** Plan descriptions are capped at 127, unlike a product's 256. Easy to miss. */
const PLAN_DESCRIPTION_MAX = 127;

function clamp(value: string, max: number): string {
  const trimmed = value.trim();
  return trimmed.length <= max ? trimmed : trimmed.slice(0, max - 1).trimEnd() + "…";
}

/** PayPal's cadence vocabulary for ours. */
const INTERVAL_UNIT: Record<BillingInterval, string> = {
  week: "WEEK",
  month: "MONTH",
  year: "YEAR",
};

type PayPalProduct = { id: string };
type PayPalPlan = { id: string; status?: string };

/**
 * The PayPal product all plans hang from, created once.
 *
 * `PAYPAL_PRODUCT_ID` short-circuits this entirely, which is what you want on a
 * live account: set it after the first creation and there is no path that can
 * ever make a second product.
 */
async function ensureProduct(): Promise<string> {
  const configured = process.env.PAYPAL_PRODUCT_ID?.trim();
  if (configured) {
    // PayPal specifies this format exactly (`^PROD-[A-Z0-9]*$`, 22 characters).
    // Checking here turns a mistyped variable into a sentence that says so,
    // rather than into a 400 on the *next* call that names no field.
    if (!/^PROD-[A-Z0-9]{1,32}$/.test(configured)) {
      throw new Error(
        `PAYPAL_PRODUCT_ID is "${configured}", which is not a PayPal product id ` +
          `(expected PROD-XXXXXXXXXXXXXXXX). Clear it to create a new product, or ` +
          `correct it from PayPal Dashboard -> Catalog.`
      );
    }
    return configured;
  }

  // `category` is optional in PayPal's schema. An empty override omits it
  // entirely, which is the safe escape hatch if the enum ever changes again.
  const category = (process.env.PAYPAL_PRODUCT_CATEGORY ?? PRODUCT_CATEGORY).trim();

  const product = await paypalFetch<PayPalProduct>("/v1/catalogs/products", {
    method: "POST",
    body: {
      name: clamp(PRODUCT_NAME, PRODUCT_NAME_MAX),
      description: clamp(
        "Full access to the FaunaTV premium archive",
        PRODUCT_DESCRIPTION_MAX
      ),
      // PHYSICAL | DIGITAL | SERVICE. A streaming subscription is DIGITAL.
      type: "DIGITAL",
      ...(category ? { category } : {}),
    },
    // Makes a retried request return the original product rather than a second
    // one. PayPal deduplicates on this value for 72 hours.
    //
    // Bumped to v2 alongside the payload fix: PayPal keys deduplication on this
    // string, and reusing v1 — which is associated with the rejected body —
    // risks the corrected request being answered from that cached failure
    // rather than being evaluated afresh.
    requestId: "faunatv-product-v2",
  });

  return product.id;
}

export type PlanSyncResult = {
  planId: string;
  paypalPlanId: string;
  created: boolean;
};

/**
 * Mirrors every active plan into PayPal, storing the id back on our row.
 *
 * Prices come from `price_usd_minor` and are billed in **USD**. That is not an
 * oversight: PayPal is offered to the whole world here, a PayPal plan's
 * currency is fixed at creation and cannot be changed, and the canonical list
 * price is the USD one. Regional pricing stays a Paymob concern, where it is
 * settled per transaction rather than baked into a mandate.
 */
export async function syncPayPalPlans(): Promise<PlanSyncResult[]> {
  const service = createSupabaseServiceClient();

  const { data: rows, error } = await service
    .from("subscription_plans")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) throw new Error(`could not read subscription_plans: ${error.message}`);

  const plans = (rows ?? []) as SubscriptionPlanRow[];
  const results: PlanSyncResult[] = [];

  // Only pay for a product call if something actually needs creating.
  const missing = plans.filter((plan) => !plan.paypal_plan_id);
  if (missing.length === 0) {
    return plans.map((plan) => ({
      planId: plan.id,
      paypalPlanId: plan.paypal_plan_id!,
      created: false,
    }));
  }

  const productId = await ensureProduct();

  for (const plan of plans) {
    if (plan.paypal_plan_id) {
      results.push({ planId: plan.id, paypalPlanId: plan.paypal_plan_id, created: false });
      continue;
    }

    const created = await paypalFetch<PayPalPlan>("/v1/billing/plans", {
      method: "POST",
      body: {
        product_id: productId,
        name: clamp(`${PRODUCT_NAME} — ${plan.name_en}`, PLAN_NAME_MAX),
        // 127, not the 256 a product description allows.
        description: clamp(plan.description_en ?? plan.name_en, PLAN_DESCRIPTION_MAX),
        status: "ACTIVE",
        billing_cycles: [
          {
            frequency: {
              interval_unit: INTERVAL_UNIT[plan.billing_interval],
              interval_count: Math.max(1, plan.interval_count),
            },
            tenure_type: "REGULAR",
            sequence: 1,
            // 0 means "bill forever, until cancelled", which is what a
            // subscription is. Any other value would silently stop billing
            // after that many cycles.
            total_cycles: 0,
            pricing_scheme: {
              fixed_price: {
                value: (plan.price_usd_minor / 100).toFixed(2),
                currency_code: "USD",
              },
            },
          },
        ],
        payment_preferences: {
          auto_bill_outstanding: true,
          setup_fee: { value: "0.00", currency_code: "USD" },
          setup_fee_failure_action: "CONTINUE",
          // After three consecutive failures PayPal suspends the subscription
          // rather than retrying indefinitely.
          payment_failure_threshold: 3,
        },
      },
      // Ties the request to our plan id, so a retry cannot create a duplicate.
      // Bumped with the product id for the same reason: PayPal caches a
      // response against this key, and the v1 attempts never reached this call.
      requestId: `faunatv-plan-${plan.id}-v2`,
    });

    const { error: updateError } = await service
      .from("subscription_plans")
      .update({ paypal_plan_id: created.id, updated_at: new Date().toISOString() })
      .eq("id", plan.id);

    if (updateError) {
      // The plan now exists on PayPal but we failed to record it. Say so
      // loudly and with the id: it cannot be deleted, so the fix is to write
      // this value into the row by hand rather than to run this again.
      throw new Error(
        `PayPal plan ${created.id} was created for "${plan.id}" but could not be ` +
          `saved (${updateError.message}). Set subscription_plans.paypal_plan_id = ` +
          `'${created.id}' manually — do NOT re-run, it would create a duplicate.`
      );
    }

    results.push({ planId: plan.id, paypalPlanId: created.id, created: true });
  }

  return results;
}
