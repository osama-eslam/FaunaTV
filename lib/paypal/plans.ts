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
  if (configured) return configured;

  const product = await paypalFetch<PayPalProduct>("/v1/catalogs/products", {
    method: "POST",
    body: {
      name: PRODUCT_NAME,
      description: "Full access to the FaunaTV premium archive",
      type: "DIGITAL",
      category: "ONLINE_GAMING_OR_STREAMING",
    },
    // Makes a retried request return the original product rather than a second
    // one. PayPal deduplicates on this value for 72 hours.
    requestId: `faunatv-product-v1`,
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
        name: `${PRODUCT_NAME} — ${plan.name_en}`,
        description: plan.description_en ?? plan.name_en,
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
      requestId: `faunatv-plan-${plan.id}-v1`,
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
