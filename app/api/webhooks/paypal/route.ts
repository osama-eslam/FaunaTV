import { NextResponse } from "next/server";
import { createSupabaseServiceClient, hasServiceRole } from "@/lib/supabase/service";
import { getOrder, verifyWebhookSignature } from "@/lib/paypal/client";
import { isPlanId } from "@/lib/premium/countries";
import type { SubscriptionPlanRow } from "@/lib/premium/types";

/**
 * PayPal payment notifications.
 *
 * A public URL that grants paid access, written on the assumption that anyone
 * can call it with anything. The same three rules as the Paymob webhook:
 *
 *  - **Nothing is trusted before the signature verifies.** Not the buyer, not
 *    the amount, not the event type.
 *  - **The buyer is never taken from the caller's word.** It comes from
 *    `custom_id`, which we set when the order was created and which PayPal
 *    echoes back.
 *  - **Replays return 200.** PayPal retries anything that is not a 2xx, so
 *    answering an already-processed event with an error produces a retry loop.
 *    A replay is a success that changes nothing — enforced by a unique index on
 *    the capture reference, not by hoping.
 *
 * ------------------------------------------------------------------
 * This is the safety net, not the main path
 * ------------------------------------------------------------------
 * `/api/paypal/order?capture` already captures and activates while the customer
 * is watching, which is what makes the subscription live before the page
 * re-renders. This exists for the case that flow cannot cover: the customer who
 * approves the payment and closes the tab before the capture call returns.
 * Both funnel into the same idempotent `activate_paypal_cycle`, so whichever
 * arrives second changes nothing.
 *
 * ------------------------------------------------------------------
 * Events handled
 * ------------------------------------------------------------------
 *   PAYMENT.CAPTURE.COMPLETED — money received; credit the period
 *   PAYMENT.CAPTURE.REFUNDED  — record it; access is not revoked automatically
 *
 * The subscription lifecycle events this file used to handle are gone with the
 * Subscriptions integration. A one-off payment has no mandate to activate,
 * suspend or cancel.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type PayPalEvent = {
  id?: string;
  event_type?: string;
  resource?: Record<string, unknown>;
};

export async function POST(request: Request) {
  // The raw body, read once and never re-serialised: the signature is computed
  // over these exact bytes, and JSON.stringify(JSON.parse(x)) is not always x.
  const rawBody = await request.text();

  if (!(await verifyWebhookSignature({ headers: request.headers, rawBody }))) {
    console.warn("[paypal/webhook] rejected notification with an invalid signature");
    return NextResponse.json({ error: "invalid_signature" }, { status: 401 });
  }

  // ---- Everything below is now trusted ---------------------------------
  // Checked after verification so an unauthenticated probe learns nothing
  // about how the server is provisioned. 500, not 503, so PayPal keeps
  // retrying once the configuration is fixed rather than treating a real
  // payment as acknowledged and never sending it again.
  if (!hasServiceRole()) {
    console.error("[paypal/webhook] SUPABASE_SERVICE_ROLE_KEY is not configured");
    return NextResponse.json({ error: "not_configured" }, { status: 500 });
  }

  let event: PayPalEvent;
  try {
    event = JSON.parse(rawBody) as PayPalEvent;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const type = event.event_type ?? "";
  const resource = event.resource ?? {};
  const service = createSupabaseServiceClient();

  try {
    switch (type) {
      case "PAYMENT.CAPTURE.COMPLETED":
        return await creditCapture(service, resource);

      case "PAYMENT.CAPTURE.REFUNDED":
      case "PAYMENT.CAPTURE.REVERSED": {
        const captureId = String(resource.id ?? "");
        if (!captureId) return NextResponse.json({ received: true, matched: false });

        await service
          .from("payment_transactions")
          .update({ status: "refunded", updated_at: new Date().toISOString() })
          .eq("paypal_reference", `capture:${captureId}`);

        // Access is deliberately not revoked. Whether a refund withdraws access
        // is a commercial decision, and making it silently here would be the
        // wrong default — it is surfaced in the admin screen instead.
        return NextResponse.json({ received: true, status: "refunded" });
      }

      default:
        // Acknowledged so PayPal stops retrying an event we will never act on.
        return NextResponse.json({ received: true, ignored: type });
    }
  } catch (error) {
    console.error(`[paypal/webhook] ${type} failed`, error);
    // 500 so PayPal retries. Every path above is idempotent, so a retry is safe.
    return NextResponse.json({ error: "handler_failed" }, { status: 500 });
  }
}

/**
 * Credits one completed capture.
 *
 * `custom_id` is read from the event where PayPal includes it, and fetched from
 * the order when it does not. Either way it comes from PayPal rather than from
 * the request, which is the property that matters — the notification is signed,
 * but the buyer is still established from a field only we ever set.
 */
async function creditCapture(
  service: ReturnType<typeof createSupabaseServiceClient>,
  resource: Record<string, unknown>
): Promise<NextResponse> {
  const captureId = String(resource.id ?? "");
  if (!captureId) {
    console.error("[paypal/webhook] capture event carried no id");
    return NextResponse.json({ received: true, matched: false });
  }

  const amount = resource.amount as Record<string, unknown> | undefined;
  const capturedMinor = Math.round(Number(amount?.value ?? "0") * 100);
  const currency = typeof amount?.currency_code === "string" ? amount.currency_code : "USD";

  // custom_id carries "<userId>:<planId>". Matching a plan by its price used
  // to work when there was one worldwide price; with three tiers the same
  // figure can belong to two plans, so the plan has to be named rather than
  // inferred.
  let customId = typeof resource.custom_id === "string" ? resource.custom_id : null;

  // The order id sits behind an `up` link in the capture resource. When
  // custom_id is absent the order is the only place left to find the buyer.
  const orderId = readOrderId(resource);

  if (!customId && orderId) {
    const order = await getOrder(orderId);
    customId = order.purchase_units?.[0]?.custom_id ?? null;
  }

  const [userId, boughtPlanId] = (customId ?? "").split(":");

  if (!userId || !isPlanId(boughtPlanId)) {
    console.error(
      `[paypal/webhook] could not resolve a user and plan for capture ${captureId}`
    );
    // Acknowledged: retrying will not make PayPal answer differently.
    return NextResponse.json({ received: true, matched: false });
  }

  const { data: planRow } = await service
    .from("subscription_plans")
    .select("*")
    .eq("id", boughtPlanId)
    .maybeSingle();

  const plan = planRow as SubscriptionPlanRow | null;
  if (!plan) {
    console.error(
      `[paypal/webhook] capture ${captureId} names plan "${boughtPlanId}", which is missing`
    );
    return NextResponse.json({ received: true, matched: false });
  }

  const { data: activated, error } = await service.rpc("activate_paypal_cycle", {
    p_user_id: userId,
    p_plan_id: plan.id,
    p_subscription_id: orderId ?? captureId,
    // The same key the capture route uses, so whichever of the two runs second
    // is a no-op rather than a second period of free access.
    p_reference: `capture:${captureId}`,
    p_amount_usd_minor: capturedMinor > 0 ? capturedMinor : plan.price_usd_minor,
    p_charged_amount_minor: capturedMinor > 0 ? capturedMinor : plan.price_usd_minor,
    p_charged_currency: currency,
  });

  if (error) {
    console.error("[paypal/webhook] activation failed", error);
    return NextResponse.json({ error: "activation_failed" }, { status: 500 });
  }

  return NextResponse.json({
    received: true,
    status: "paid",
    // false means this capture was already credited.
    activated: activated === true,
  });
}

/** The order id, from the `up` link PayPal attaches to a capture resource. */
function readOrderId(resource: Record<string, unknown>): string | null {
  const links = resource.links as Array<{ rel?: string; href?: string }> | undefined;
  const up = links?.find((link) => link.rel === "up")?.href;
  if (!up) return null;
  const match = up.match(/\/checkout\/orders\/([^/?#]+)/);
  return match?.[1] ?? null;
}

/** PayPal probes the URL with a GET when you save it in the dashboard. */
export function GET() {
  return NextResponse.json({ ok: true });
}
