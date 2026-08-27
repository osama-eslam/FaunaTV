import "server-only";

import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { createSupabaseServiceClient, hasServiceRole } from "@/lib/supabase/service";
import { isPlanId, resolveGeoPrice, type GeoPrice, type PlanId } from "./geoPricing";
import type { PaymentMethod } from "./countries";
import { isPayDebug } from "./payDebug";
import type { SubscriptionPlanRow } from "./types";

/**
 * Everything `/api/pay/card` and `/api/pay/wallet` do before they diverge.
 *
 * The two routes differ in exactly one respect — which Paymob integration signs
 * the payment token, and therefore what the customer is handed afterwards. Every
 * step before that is identical, and identical steps that decide *who is paying*
 * and *how much* are the last thing that should exist in two copies.
 *
 * ------------------------------------------------------------------
 * The guarantee this file exists to hold
 * ------------------------------------------------------------------
 * **The browser chooses what is being bought, never what it costs, and never
 * who is buying it.**
 *
 *   * The plan comes from the body, and is checked against a two-value union.
 *     It is a choice between two published products, not a number.
 *   * The amount and currency come from the region tier table, keyed on the
 *     edge geo header. A body carrying `amount`, `currency` or `country` is not
 *     rejected — those fields are simply never read.
 *   * The buyer comes from the verified session cookie. There is no user id in
 *     the request for anyone to substitute.
 *
 * A row in `payment_transactions` is written *before* the customer leaves for
 * Paymob, so a notification that arrives before the redirect completes still
 * finds something to activate.
 */

/**
 * A user-safe failure.
 *
 * `detail` is the internal explanation. It is attached to the response ONLY
 * when the caller proved it holds PAYMENTS_DEBUG_TOKEN — see lib/premium/payDebug.ts
 * — and is otherwise dropped, because Paymob error bodies quote back
 * integration ids and account identifiers that have no business in a
 * customer's browser. It is written to the server log either way.
 */
export function fail(status: number, code: string, message: string, detail?: string) {
  return NextResponse.json(
    { error: code, message, ...(detail ? { detail } : {}) },
    { status }
  );
}

export type PreparedPayment = {
  service: SupabaseClient;
  userId: string;
  email: string | undefined;
  /** The customer's own display name, for Paymob billing_data. May be absent. */
  customerName: string | undefined;
  lang: "ar" | "en";
  planId: PlanId;
  price: GeoPrice;
  /** The plan's display name, for the Paymob line item. */
  itemName: string;
  /** Our `payment_transactions.id` — sent to Paymob as `merchant_order_id`. */
  transactionId: string;
};

export type PayBody = {
  plan?: unknown;
  planId?: unknown;
  lang?: unknown;
  walletNumber?: unknown;
};

/**
 * Authenticates the caller, prices the plan for their region, and records the
 * attempt.
 *
 * Returns either a finished `NextResponse` to send back untouched, or the
 * context the calling route needs. The union is deliberate: it keeps every
 * refusal — and its status code — in one place, so the two routes cannot answer
 * the same condition differently.
 */
export async function preparePayment(
  body: PayBody,
  method: "card" | "wallet"
): Promise<{ error: NextResponse } | { ok: PreparedPayment }> {
  // ---- Authentication ------------------------------------------------
  // Deliberately before the configuration check: an anonymous caller should
  // always get 401 and learn nothing about how the server is provisioned.
  const supabase = await createSupabaseReadOnlyServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      error: fail(401, "unauthenticated", "Please sign in before continuing to payment."),
    };
  }

  // ---- Configuration ------------------------------------------------
  if (!hasServiceRole()) {
    console.error(
      "[pay] SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_URL is not configured"
    );
    return {
      error: fail(
        503,
        "not_configured",
        "Payments are not available right now. Please try again later.",
        (await isPayDebug())
          ? "SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_URL is missing from this environment"
          : undefined
      ),
    };
  }

  // ---- What is being bought -------------------------------------------
  // `plan` and `planId` are both accepted because the brief names the field
  // "plan choice" while the existing checkout endpoint already calls it
  // `planId`; refusing one of the two would be a gratuitous difference between
  // two endpoints on the same site.
  const requested = body.plan ?? body.planId;
  if (!isPlanId(requested)) {
    return { error: fail(400, "invalid_plan", "Please choose the weekly or monthly plan.") };
  }
  const planId: PlanId = requested;

  const lang = body.lang === "en" ? "en" : "ar";
  const service = createSupabaseServiceClient();

  // Retire checkouts that were started and never finished, before adding
  // another. A customer who closes the payment tab leaves a row at 'processing'
  // that nothing else would ever resolve. Fire-and-forget, and never allowed to
  // fail a payment over bookkeeping.
  void service.rpc("expire_stale_payments").then(
    () => undefined,
    () => undefined
  );

  // The plan row is read for its *name and existence*, not for its price — the
  // price under this strategy is the regional tier, not the stored USD figure.
  // It still has to exist and be active: `activate_payment` joins
  // `subscription_plans` to work out how long to extend access for, so a
  // transaction pointing at a missing plan is one that can never be activated.
  const { data: planRow } = await service
    .from("subscription_plans")
    .select("*")
    .eq("id", planId)
    .eq("is_active", true)
    .maybeSingle();

  const plan = planRow as SubscriptionPlanRow | null;
  if (!plan) {
    return { error: fail(404, "plan_not_found", "That plan is no longer available.") };
  }

  // ---- What it costs (server-derived) ---------------------------------
  const price = await resolveGeoPrice(planId, lang);

  // ---- Is this method offered where they are? -------------------------
  // The wallet rule, enforced on the server rather than only in the UI. A US
  // customer who posts directly to `/api/pay/wallet` is refused here, before an
  // order exists — which is what makes "wallets are Egypt-only" a property of
  // the system and not a claim about the interface.
  // The central config names methods per gateway, so a Paymob card and a
  // PayPal card are distinguishable — which matters, because outside the
  // Middle East the first is refused and the second is the only option.
  const required: PaymentMethod = method === "wallet" ? "paymob_wallet" : "paymob_card";

  if (!price.methods.includes(required)) {
    return {
      error: fail(
        403,
        "method_unavailable",
        method === "wallet"
          ? "Mobile wallet payments are available in Egypt only. Please pay by card."
          : "That payment method is not available in your region."
      ),
    };
  }

  // ---- Record the attempt before leaving for Paymob -------------------
  const { data: transaction, error: txError } = await service
    .from("payment_transactions")
    .insert({
      user_id: user.id,
      kind: "subscription",
      plan_id: planId,
      // Always null. The column stays because historical legend purchases are
      // still in this table — see 20260815_subscriptions_only.sql.
      legend_id: null,
      status: "pending",
      amount_usd_minor: price.amountUsdMinor,
      charged_amount_minor: price.amountMinor,
      charged_currency: price.currency,
      fx_rate: price.fxRate,
      fx_source: price.fxSource,
      fx_fetched_at: price.fxFetchedAt,
    })
    .select("id")
    .single();

  if (txError || !transaction) {
    console.error("[pay] could not record transaction", txError);
    return {
      error: fail(500, "db_error", "We could not start this payment. Please try again."),
    };
  }

  return {
    ok: {
      service,
      userId: user.id,
      email: user.email,
      // Written at registration into auth user_metadata (see RegisterScreen).
      // Absent for accounts created before that field existed, which is why
      // the Paymob client falls back to the brand rather than to a blank.
      customerName:
        typeof user.user_metadata?.full_name === "string"
          ? user.user_metadata.full_name
          : undefined,
      lang,
      planId,
      price,
      itemName: lang === "en" ? plan.name_en : plan.name_ar,
      transactionId: transaction.id as string,
    },
  };
}

/**
 * Marks a started transaction as in flight, with the Paymob identifiers that
 * make it reconcilable.
 *
 * `paymob_order_id` is unique in the schema, which is what stops a retried
 * checkout from attaching two of our rows to one Paymob order.
 */
export async function markProcessing(
  service: SupabaseClient,
  transactionId: string,
  paymobOrderId: string,
  paymobTransactionId?: string | null
): Promise<void> {
  await service
    .from("payment_transactions")
    .update({
      status: "processing",
      paymob_order_id: paymobOrderId,
      ...(paymobTransactionId ? { paymob_transaction_id: paymobTransactionId } : {}),
      updated_at: new Date().toISOString(),
    })
    .eq("id", transactionId);
}

/** Records why a payment never started. Best-effort: the customer is already being told. */
export async function markFailed(
  service: SupabaseClient,
  transactionId: string,
  reason: string
): Promise<void> {
  await service
    .from("payment_transactions")
    .update({
      status: "failed",
      failure_reason: reason.slice(0, 500),
      updated_at: new Date().toISOString(),
    })
    .eq("id", transactionId);
}
