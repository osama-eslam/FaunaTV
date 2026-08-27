import { NextResponse } from "next/server";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { createSupabaseServiceClient, hasServiceRole } from "@/lib/supabase/service";
import {
  captureOrder,
  completedCapture,
  createOrder,
  PayPalError,
} from "@/lib/paypal/client";
import { isGatewayAllowed } from "@/lib/premium/gateways";
import { isPlanId } from "@/lib/premium/geoPricing";
import type { SubscriptionPlanRow } from "@/lib/premium/types";

/**
 * A one-off PayPal payment, in two steps.
 *
 * ```
 * POST /api/paypal/order          { plan: "monthly" }        -> { orderId }
 * POST /api/paypal/order?capture  { orderID: "5O1..." }      -> { status }
 * ```
 *
 * ------------------------------------------------------------------
 * What replaced what
 * ------------------------------------------------------------------
 * This is the whole PayPal integration now. The Subscriptions version needed a
 * catalogue product, a billing plan per tariff, an administrator-only bootstrap
 * endpoint to create them, and a mandate tracked across five webhook events —
 * all to sell a fixed period of access paid for once, which is what the rest of
 * this schema already modelled. An order carries its own amount, so none of
 * that intermediate machinery has anything left to do.
 *
 * ------------------------------------------------------------------
 * The browser never holds a figure PayPal would honour
 * ------------------------------------------------------------------
 * The create step takes a plan id and nothing else that matters. The amount is
 * read from `subscription_plans` on the server and sent to PayPal from here, so
 * a request body carrying `amount` is not rejected — the field is simply never
 * read.
 *
 * The capture step is where money moves, and it believes nothing the caller
 * says. It captures through PayPal, then checks PayPal's own answer:
 *
 *   * the capture status is COMPLETED — approved is not paid;
 *   * `custom_id` matches the session user — this is what stops an order id
 *     being a bearer token anyone who learned one could redeem;
 *   * the captured amount matches the plan's price — so an order created for a
 *     weekly plan cannot be redeemed as a monthly one.
 *
 * A forged call buys an attacker a round trip that answers "not found".
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function fail(status: number, code: string, message: string) {
  return NextResponse.json({ error: code, message }, { status });
}

const PRIVATE = { "Cache-Control": "private, no-store" } as const;

export async function POST(request: Request) {
  const supabase = await createSupabaseReadOnlyServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return fail(401, "unauthenticated", "Please sign in before continuing to payment.");
  if (!hasServiceRole()) return fail(503, "not_configured", "Payments are unavailable.");

  if (!(await isGatewayAllowed("paypal"))) {
    return fail(403, "gateway_unavailable", "PayPal is not available in your region.");
  }

  let body: { plan?: unknown; orderID?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return fail(400, "invalid_body", "We could not read that request.");
  }

  const isCapture = new URL(request.url).searchParams.has("capture");
  const service = createSupabaseServiceClient();

  // ================================================================
  // Step 2 — capture
  // ================================================================
  if (isCapture) {
    const orderId =
      typeof body.orderID === "string" && body.orderID.trim() ? body.orderID.trim() : null;
    if (!orderId) return fail(400, "invalid_order", "Missing order id.");

    let order;
    try {
      order = await captureOrder(orderId);
    } catch (error) {
      const detail = error instanceof PayPalError ? error.message : String(error);
      console.error("[paypal/order] capture failed", detail);
      return fail(502, "provider_error", "We could not complete this payment. Please try again.");
    }

    const capture = completedCapture(order);
    if (!capture) {
      // Approved but not captured, or captured and declined. Neither is money
      // received, and neither is an error worth alarming the customer about —
      // the webhook settles it if it later completes.
      return NextResponse.json(
        { status: order.status?.toLowerCase() ?? "pending", activated: false },
        { headers: PRIVATE }
      );
    }

    // Whose payment is this? Answered by PayPal, not by the caller.
    if (capture.custom_id !== user.id) {
      console.warn(
        `[paypal/order] ${orderId} belongs to ${capture.custom_id ?? "nobody"}, not the caller`
      );
      // Same answer as "no such order", so this cannot be used to probe.
      return fail(404, "not_found", "We could not find that payment.");
    }

    // Which plan does the captured amount correspond to? Matched against the
    // database rather than trusted from the request, so an order created for a
    // cheap plan cannot be redeemed as an expensive one.
    const capturedMinor = Math.round(Number(capture.amount?.value ?? "0") * 100);

    const { data: planRow } = await service
      .from("subscription_plans")
      .select("*")
      .eq("price_usd_minor", capturedMinor)
      .eq("is_active", true)
      .maybeSingle();

    const plan = planRow as SubscriptionPlanRow | null;
    if (!plan) {
      // The money is taken and we cannot tell what it bought. Loud, and left
      // for a human — refunding or granting automatically would both be worse
      // than a support case with the capture id in the log.
      console.error(
        `[paypal/order] captured ${capturedMinor} on ${orderId} matches no active plan`
      );
      return fail(500, "plan_mismatch", "We could not confirm this payment. Please contact support.");
    }

    const { data: activated, error } = await service.rpc("activate_paypal_cycle", {
      p_user_id: user.id,
      p_plan_id: plan.id,
      p_subscription_id: orderId,
      // The capture id: unique per payment, and the idempotency key that makes
      // this credit exactly once however many times it is called.
      p_reference: `capture:${capture.id ?? orderId}`,
      p_amount_usd_minor: plan.price_usd_minor,
      p_charged_amount_minor: capturedMinor,
      p_charged_currency: capture.amount?.currency_code ?? "USD",
    });

    if (error) {
      console.error("[paypal/order] activation failed", error);
      return fail(500, "activation_failed", "We could not activate your subscription. Please contact support.");
    }

    return NextResponse.json(
      { status: "paid", activated: activated === true },
      { headers: PRIVATE }
    );
  }

  // ================================================================
  // Step 1 — create
  // ================================================================
  if (!isPlanId(body.plan)) return fail(400, "invalid_plan", "Please choose a plan.");

  const { data: planRow } = await service
    .from("subscription_plans")
    .select("*")
    .eq("id", body.plan)
    .eq("is_active", true)
    .maybeSingle();

  const plan = planRow as SubscriptionPlanRow | null;
  if (!plan) return fail(404, "plan_not_found", "That plan is no longer available.");

  try {
    const order = await createOrder({
      amountUsdMinor: plan.price_usd_minor,
      // Rides on the purchase unit and comes back on the capture and on every
      // webhook. The only link between a PayPal payment and a row in auth.users.
      customId: user.id,
      description: `FaunaTV Premium — ${plan.name_en}`,
    });

    return NextResponse.json({ orderId: order.id }, { headers: PRIVATE });
  } catch (error) {
    const detail = error instanceof PayPalError ? error.message : String(error);
    console.error("[paypal/order] create failed", detail);
    return fail(502, "provider_error", "We could not start this payment. Please try again.");
  }
}
