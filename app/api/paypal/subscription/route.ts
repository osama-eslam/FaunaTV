import { NextResponse } from "next/server";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { createSupabaseServiceClient, hasServiceRole } from "@/lib/supabase/service";
import { getSubscription, PayPalError } from "@/lib/paypal/client";
import { isGatewayAllowed } from "@/lib/premium/gateways";
import { isPlanId } from "@/lib/premium/geoPricing";
import type { SubscriptionPlanRow } from "@/lib/premium/types";

/**
 * Two jobs, split by verb.
 *
 * ```
 * GET  /api/paypal/subscription?plan=monthly
 *        -> { paypalPlanId, custom_id }   what the button needs to create one
 *
 * POST /api/paypal/subscription  { subscriptionID, plan }
 *        -> { status }                    called from onApprove
 * ```
 *
 * ------------------------------------------------------------------
 * Why the browser is not believed
 * ------------------------------------------------------------------
 * `onApprove` hands the page a subscription id. That is a *claim*: it arrives
 * from the browser, and a forged one costs nothing to send. So the POST here
 * never writes anything on the strength of it. It fetches the subscription from
 * PayPal over the server's own authenticated connection and reads three things
 * from PayPal's answer:
 *
 *   * the status — is this actually active;
 *   * the plan id — which of our plans was really bought;
 *   * `custom_id` — **which of our users it belongs to**, set by us when the
 *     subscription was created and echoed back by PayPal.
 *
 * `custom_id` is what stops a subscription id being a bearer token. Without it,
 * anyone who learned somebody else's id could post it here and be granted their
 * subscription. It is compared against the session cookie, and a mismatch is
 * refused.
 *
 * ------------------------------------------------------------------
 * This is the fast path, not the only one
 * ------------------------------------------------------------------
 * Activation also happens from the webhook, which is the authority. This exists
 * so a customer who has just approved a payment sees their subscription
 * immediately rather than waiting on a notification. Both routes funnel into
 * the same idempotent `activate_paypal_cycle`, so whichever arrives second
 * changes nothing.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function fail(status: number, code: string, message: string) {
  return NextResponse.json({ error: code, message }, { status });
}

export async function GET(request: Request) {
  const supabase = await createSupabaseReadOnlyServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return fail(401, "unauthenticated", "Please sign in before continuing to payment.");

  if (!(await isGatewayAllowed("paypal"))) {
    return fail(403, "gateway_unavailable", "PayPal is not available in your region.");
  }
  if (!hasServiceRole()) return fail(503, "not_configured", "Payments are unavailable.");

  const planId = new URL(request.url).searchParams.get("plan");
  if (!isPlanId(planId)) return fail(400, "invalid_plan", "Please choose a plan.");

  const service = createSupabaseServiceClient();
  const { data } = await service
    .from("subscription_plans")
    .select("*")
    .eq("id", planId)
    .eq("is_active", true)
    .maybeSingle();

  const plan = data as SubscriptionPlanRow | null;
  if (!plan) return fail(404, "plan_not_found", "That plan is no longer available.");

  if (!plan.paypal_plan_id) {
    console.error(`[paypal] plan "${planId}" has no paypal_plan_id — run POST /api/paypal/plans`);
    return fail(503, "paypal_plan_missing", "This plan is not available through PayPal yet.");
  }

  return NextResponse.json(
    {
      paypalPlanId: plan.paypal_plan_id,
      // Travels to PayPal as custom_id and comes back on both the confirm
      // fetch and every webhook. It is the only link between a PayPal
      // subscription and a row in auth.users.
      customId: user.id,
    },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}

export async function POST(request: Request) {
  const supabase = await createSupabaseReadOnlyServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return fail(401, "unauthenticated", "Please sign in before continuing to payment.");
  if (!hasServiceRole()) return fail(503, "not_configured", "Payments are unavailable.");

  let body: { subscriptionID?: unknown; plan?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return fail(400, "invalid_body", "We could not read that request.");
  }

  const subscriptionId =
    typeof body.subscriptionID === "string" && body.subscriptionID.trim().length > 0
      ? body.subscriptionID.trim()
      : null;

  if (!subscriptionId) return fail(400, "invalid_subscription", "Missing subscription id.");

  let subscription;
  try {
    subscription = await getSubscription(subscriptionId);
  } catch (error) {
    const detail = error instanceof PayPalError ? error.message : String(error);
    console.error("[paypal/subscription] lookup failed", detail);
    return fail(502, "provider_error", "We could not confirm this payment. Please try again.");
  }

  // ---- Whose subscription is this? -------------------------------------
  // The single most important check in this file. Answered by PayPal, not by
  // the caller.
  if (subscription.custom_id !== user.id) {
    console.warn(
      `[paypal/subscription] ${subscriptionId} belongs to ${subscription.custom_id ?? "nobody"}, ` +
        `not to the caller`
    );
    // Deliberately the same answer as "no such subscription", so this cannot
    // be used to probe for other people's ids.
    return fail(404, "not_found", "We could not find that subscription.");
  }

  const service = createSupabaseServiceClient();

  // Which of our plans does PayPal's plan id correspond to? Read from the
  // database rather than from the request, so a caller cannot buy a weekly
  // plan and claim a yearly one.
  const { data: planRow } = await service
    .from("subscription_plans")
    .select("*")
    .eq("paypal_plan_id", subscription.plan_id)
    .maybeSingle();

  const plan = planRow as SubscriptionPlanRow | null;
  if (!plan) {
    console.error(`[paypal/subscription] no local plan for PayPal plan ${subscription.plan_id}`);
    return fail(500, "plan_mismatch", "We could not confirm this payment. Please contact support.");
  }

  const status = subscription.status?.toUpperCase();
  if (status !== "ACTIVE" && status !== "APPROVED") {
    // Not an error — PayPal may simply not have finished. The client polls.
    return NextResponse.json(
      { status: status?.toLowerCase() ?? "pending", activated: false },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  }

  // ---- Credit the first cycle ------------------------------------------
  // Keyed on the subscription id rather than a sale id, because the first
  // payment's sale may not exist yet at approval time. The webhook credits
  // later cycles under their own sale ids, so this can never double-credit:
  // the reference differs every time and the unique index enforces it.
  const amountMinor = plan.price_usd_minor;

  const { data: activated, error } = await service.rpc("activate_paypal_cycle", {
    p_user_id: user.id,
    p_plan_id: plan.id,
    p_subscription_id: subscriptionId,
    p_reference: `sub:${subscriptionId}:initial`,
    p_amount_usd_minor: amountMinor,
    p_charged_amount_minor: amountMinor,
    p_charged_currency: "USD",
  });

  if (error) {
    console.error("[paypal/subscription] activation failed", error);
    return fail(500, "activation_failed", "We could not activate your subscription. Please contact support.");
  }

  return NextResponse.json(
    { status: "active", activated: activated === true },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
