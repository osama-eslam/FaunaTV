import { NextResponse } from "next/server";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { createSupabaseServiceClient, hasServiceRole } from "@/lib/supabase/service";
import { resolvePrice } from "@/lib/premium/pricing";
import { createIntention, PaymobError } from "@/lib/paymob/client";
import { checkoutRedirectUrl, paymobNotificationUrl } from "@/lib/premium/urls";
import type { PremiumSettingsRow, SubscriptionPlanRow } from "@/lib/premium/types";

/**
 * Starts a checkout.
 *
 * The security property this route exists to guarantee: **the browser chooses
 * what is being bought, never what it costs.** The request body carries a plan
 * id and nothing else that matters. The amount, the currency and the exchange
 * rate are all derived server-side from the database and the FX cache. A
 * request claiming `amount: 1` is not rejected — the field is simply never
 * read.
 *
 * The buyer is taken from the verified session cookie, not from the body, so
 * there is no user id for a caller to substitute.
 *
 * ------------------------------------------------------------------
 * One product, and only one
 * ------------------------------------------------------------------
 * A fixed-period subscription is the only thing this endpoint will sell. The
 * single-legend purchase it used to also create intentions for is withdrawn:
 * it is gone from the paywall, from the pricing page and from the Refund &
 * Cancellation Policy, and refusing it here is what makes that a fact about
 * the system rather than a claim about the interface. A caller that posts
 * `kind: "legend"` is answered with 410, not quietly served.
 *
 * The refusal is deliberately at the entry point rather than deeper in.
 * Everything downstream — reconciliation, activate_payment, entitlements —
 * stays exactly as it was, because transactions created before the withdrawal
 * still have to settle and the access they bought still has to hold.
 */

export const runtime = "nodejs";
/** Reads the session cookie and the visitor's edge country — never cacheable. */
export const dynamic = "force-dynamic";

type CheckoutBody = { kind?: string; planId?: string; lang?: string };

/** A user-safe failure. Internal detail is logged, never returned. */
function fail(status: number, code: string, message: string) {
  return NextResponse.json({ error: code, message }, { status });
}

export async function POST(request: Request) {
  // ---- Authentication ------------------------------------------------
  // Deliberately before the configuration check: an anonymous caller should
  // always get 401 and learn nothing about how the server is provisioned.
  const supabase = await createSupabaseReadOnlyServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return fail(401, "unauthenticated", "Please sign in before continuing to payment.");
  }

  // ---- Configuration ------------------------------------------------
  if (!hasServiceRole()) {
    console.error("[checkout] SUPABASE_SERVICE_ROLE_KEY is not configured");
    return fail(
      503,
      "not_configured",
      "Payments are not available right now. Please try again later."
    );
  }

  // ---- Request parsing -----------------------------------------------
  let body: CheckoutBody;
  try {
    body = (await request.json()) as CheckoutBody;
  } catch {
    return fail(400, "invalid_body", "We could not read that request.");
  }

  const lang = body.lang === "en" ? "en" : "ar";
  const service = createSupabaseServiceClient();

  // Retire checkouts that were started and never finished, before adding
  // another. A customer who closes the Paymob tab leaves a row at
  // 'processing' that nothing else would ever resolve, so their history —
  // and the admin's — fills with payments that look permanently in flight.
  //
  // Swept here rather than on a schedule because this is the one endpoint
  // that (a) already holds a service-role client and (b) is called rarely
  // enough for the sweep to cost nothing. It only ever touches rows that are
  // both stale and unsettled, so a payment still genuinely in progress, and
  // any row already marked paid, are untouched.
  void service.rpc("expire_stale_payments").then(
    () => undefined,
    () => undefined // The function may not be deployed yet; never fail checkout over bookkeeping.
  );

  // ---- What is being bought -------------------------------------------
  // 410 rather than 400: a client asking for a legend purchase is not
  // malformed, it is asking for something this merchant used to sell and no
  // longer does, and that distinction is what the status code is for.
  if (body.kind === "legend") {
    return fail(
      410,
      "legend_purchase_withdrawn",
      "Individual purchases are no longer offered. Premium is available as a weekly or monthly subscription."
    );
  }

  if (body.kind !== "subscription") {
    return fail(400, "invalid_kind", "We could not read that request.");
  }

  if (typeof body.planId !== "string" || !body.planId) {
    return fail(400, "invalid_plan", "Please choose a plan.");
  }

  const { data: settingsRow } = await service
    .from("premium_settings")
    .select("*")
    .eq("id", true)
    .maybeSingle();
  const settings = settingsRow as PremiumSettingsRow | null;

  const { data: planRow } = await service
    .from("subscription_plans")
    .select("*")
    .eq("id", body.planId)
    .eq("is_active", true)
    .maybeSingle();

  const plan = planRow as SubscriptionPlanRow | null;
  if (!plan) {
    return fail(404, "plan_not_found", "That plan is no longer available.");
  }

  // ---- What it costs (server-derived) ---------------------------------
  const amountUsdMinor = plan.price_usd_minor;
  const itemName = lang === "en" ? plan.name_en : plan.name_ar;
  const planId = plan.id;

  // ---- Price resolution ----------------------------------------------
  // No `preferredCurrency` is passed: the currency comes from the edge
  // header inside resolvePrice, so the client cannot select a cheap one.
  const price = await resolvePrice(amountUsdMinor, lang, {
    fallbackCurrency: settings?.fallback_currency,
  });

  // ---- Record the attempt before leaving for Paymob -------------------
  // Written first so that a notification arriving before the redirect
  // completes still finds a row to activate.
  const { data: transaction, error: txError } = await service
    .from("payment_transactions")
    .insert({
      user_id: user.id,
      kind: "subscription",
      plan_id: planId,
      // Always null now. The column and its check constraint stay because
      // historical legend purchases are still in this table and still have to
      // be readable — see the migration that closed this path.
      legend_id: null,
      status: "pending",
      amount_usd_minor: price.usdMinor,
      charged_amount_minor: price.chargedMinor,
      charged_currency: price.currency,
      fx_rate: price.rate,
      fx_source: price.rateSource,
      fx_fetched_at: price.rateFetchedAt,
    })
    .select("id")
    .single();

  if (txError || !transaction) {
    console.error("[checkout] could not record transaction", txError);
    return fail(500, "db_error", "We could not start this payment. Please try again.");
  }

  // ---- Create the Paymob intention ------------------------------------
  try {
    const intention = await createIntention({
      amountMinor: price.chargedMinor,
      currency: price.currency,
      specialReference: transaction.id,
      items: [
        {
          name: itemName.slice(0, 50),
          amount: price.chargedMinor,
          description: "FaunaTV Premium",
          quantity: 1,
        },
      ],
      billing: { email: user.email },
      // Language-aware: `/premium/result` is rewritten onto the Arabic tree,
      // so an English customer without the prefix came back to an Arabic
      // confirmation of their own payment.
      redirectionUrl: await checkoutRedirectUrl(transaction.id, lang),
      // Undefined in local development, where Paymob cannot reach localhost.
      // Set PAYMOB_WEBHOOK_URL to a tunnel to exercise the webhook there.
      notificationUrl: paymobNotificationUrl(),
    });

    await service
      .from("payment_transactions")
      .update({
        status: "processing",
        paymob_intention_id: intention.intentionId,
        paymob_order_id: intention.orderId || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", transaction.id);

    return NextResponse.json({
      checkoutUrl: intention.checkoutUrl,
      transactionId: transaction.id,
      // Echoed so the UI can state the exact charge before redirecting — the
      // brief's rule about never showing one currency and charging another.
      amount: {
        display: price.display,
        currency: price.currency,
        minor: price.chargedMinor,
        isFallback: price.isFallback,
        requestedCurrency: price.requestedCurrency,
      },
    });
  } catch (error) {
    const isPaymob = error instanceof PaymobError;
    console.error("[checkout] intention failed", isPaymob ? error.message : error);

    await service
      .from("payment_transactions")
      .update({
        status: "failed",
        failure_reason: isPaymob ? error.message.slice(0, 500) : "intention_failed",
        updated_at: new Date().toISOString(),
      })
      .eq("id", transaction.id);

    return fail(
      502,
      "provider_error",
      isPaymob ? error.userMessage : "We could not start this payment. Please try again."
    );
  }
}
