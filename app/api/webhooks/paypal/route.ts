import { NextResponse } from "next/server";
import { createSupabaseServiceClient, hasServiceRole } from "@/lib/supabase/service";
import { getSubscription, verifyWebhookSignature } from "@/lib/paypal/client";
import type { SubscriptionPlanRow } from "@/lib/premium/types";

/**
 * PayPal subscription notifications.
 *
 * A public URL that grants paid access, written on the assumption that anyone
 * can call it with anything. The same three rules as the Paymob webhook:
 *
 *  - **Nothing is trusted before the signature verifies.** Not the user, not
 *    the amount, not the event type.
 *  - **The buyer is never taken from the payload's word alone.** It comes from
 *    `custom_id`, which we set when the subscription was created, and which is
 *    re-read from PayPal rather than from the notification whenever the event
 *    does not carry it.
 *  - **Replays return 200.** PayPal retries anything that is not a 2xx, so
 *    answering an already-processed event with an error produces a retry loop
 *    that ends only when PayPal gives up. A replay is a success that changes
 *    nothing — enforced by a unique index on the reference, not by hoping.
 *
 * ------------------------------------------------------------------
 * Events handled
 * ------------------------------------------------------------------
 *   BILLING.SUBSCRIPTION.ACTIVATED  — mandate created; credit the first cycle
 *   PAYMENT.SALE.COMPLETED          — a cycle was billed; credit it
 *   BILLING.SUBSCRIPTION.CANCELLED  — stop renewing, keep paid time
 *
 * PAYMENT.SALE.COMPLETED is the one that matters long-term: it is the only
 * event that arrives for the second and every subsequent month, and it is what
 * makes a subscription actually recur rather than lapse after one period.
 *
 * SUSPENDED and PAYMENT.FAILED are deliberately not acted on. PayPal retries a
 * failed payment for days before giving up, and revoking access on the first
 * failure would cut off a customer whose card simply needed re-authorising.
 * Access lapses on its own when `expires_at` passes, which is the correct and
 * least destructive behaviour.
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
  // payment as acknowledged.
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
      case "BILLING.SUBSCRIPTION.ACTIVATED":
        return await creditCycle(service, {
          subscriptionId: String(resource.id ?? ""),
          // The activation event carries no sale. Keyed to match what
          // /api/paypal/subscription writes, so whichever of the two arrives
          // second is a no-op rather than a second month of free access.
          reference: `sub:${String(resource.id ?? "")}:initial`,
          userId: typeof resource.custom_id === "string" ? resource.custom_id : null,
          paypalPlanId: typeof resource.plan_id === "string" ? resource.plan_id : null,
          amount: readAmount(resource.billing_info),
        });

      case "PAYMENT.SALE.COMPLETED": {
        const subscriptionId =
          typeof resource.billing_agreement_id === "string"
            ? resource.billing_agreement_id
            : "";

        // A sale that is not against a subscription is not ours to handle.
        if (!subscriptionId) {
          return NextResponse.json({ received: true, ignored: "not_a_subscription_sale" });
        }

        const amount = resource.amount as Record<string, unknown> | undefined;

        return await creditCycle(service, {
          subscriptionId,
          // The sale id: unique per cycle, which is exactly what makes each
          // month credit once and only once.
          reference: `sale:${String(resource.id ?? "")}`,
          userId: typeof resource.custom_id === "string" ? resource.custom_id : null,
          paypalPlanId: null,
          amount: {
            value: typeof amount?.total === "string" ? amount.total : null,
            currency: typeof amount?.currency === "string" ? amount.currency : null,
          },
        });
      }

      case "BILLING.SUBSCRIPTION.CANCELLED":
      case "BILLING.SUBSCRIPTION.EXPIRED": {
        const subscriptionId = String(resource.id ?? "");
        if (!subscriptionId) return NextResponse.json({ received: true, matched: false });

        const { error } = await service.rpc("cancel_paypal_subscription", {
          p_subscription_id: subscriptionId,
        });
        if (error) {
          console.error("[paypal/webhook] cancellation failed", error);
          return NextResponse.json({ error: "cancel_failed" }, { status: 500 });
        }
        // Access is intentionally not revoked. The customer keeps what they
        // paid for; the row lapses when its time runs out.
        return NextResponse.json({ received: true, status: "cancelled" });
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

/** Pulls the last payment amount out of a subscription's billing_info, if present. */
function readAmount(billingInfo: unknown): { value: string | null; currency: string | null } {
  const info = billingInfo as
    | { last_payment?: { amount?: { value?: string; currency_code?: string } } }
    | undefined;
  return {
    value: info?.last_payment?.amount?.value ?? null,
    currency: info?.last_payment?.amount?.currency_code ?? null,
  };
}

/**
 * Records one billing cycle and extends access.
 *
 * `userId` and `paypalPlanId` are both optional because PayPal's events are
 * inconsistent about carrying them — PAYMENT.SALE.COMPLETED in particular often
 * has neither. Whatever is missing is fetched from PayPal by subscription id,
 * which is the authoritative source and, crucially, not something the caller
 * supplied.
 */
async function creditCycle(
  service: ReturnType<typeof createSupabaseServiceClient>,
  input: {
    subscriptionId: string;
    reference: string;
    userId: string | null;
    paypalPlanId: string | null;
    amount: { value: string | null; currency: string | null };
  }
): Promise<NextResponse> {
  if (!input.subscriptionId) {
    console.error("[paypal/webhook] event carried no subscription id");
    return NextResponse.json({ received: true, matched: false });
  }

  let userId = input.userId;
  let paypalPlanId = input.paypalPlanId;

  if (!userId || !paypalPlanId) {
    const subscription = await getSubscription(input.subscriptionId);
    userId = userId ?? subscription.custom_id ?? null;
    paypalPlanId = paypalPlanId ?? subscription.plan_id ?? null;
  }

  if (!userId || !paypalPlanId) {
    console.error(
      `[paypal/webhook] could not resolve user/plan for subscription ${input.subscriptionId}`
    );
    // Acknowledged: retrying will not make PayPal tell us something different.
    return NextResponse.json({ received: true, matched: false });
  }

  const { data: planRow } = await service
    .from("subscription_plans")
    .select("*")
    .eq("paypal_plan_id", paypalPlanId)
    .maybeSingle();

  const plan = planRow as SubscriptionPlanRow | null;
  if (!plan) {
    console.error(`[paypal/webhook] no local plan for PayPal plan ${paypalPlanId}`);
    return NextResponse.json({ received: true, matched: false });
  }

  // What PayPal says was charged, falling back to the plan's list price when
  // the event did not carry an amount. Both are integers of minor units.
  const chargedMinor =
    input.amount.value !== null
      ? Math.round(Number(input.amount.value) * 100)
      : plan.price_usd_minor;

  const { data: activated, error } = await service.rpc("activate_paypal_cycle", {
    p_user_id: userId,
    p_plan_id: plan.id,
    p_subscription_id: input.subscriptionId,
    p_reference: input.reference,
    p_amount_usd_minor: plan.price_usd_minor,
    p_charged_amount_minor:
      Number.isFinite(chargedMinor) && chargedMinor > 0 ? chargedMinor : plan.price_usd_minor,
    p_charged_currency: input.amount.currency ?? "USD",
  });

  if (error) {
    console.error("[paypal/webhook] activation failed", error);
    return NextResponse.json({ error: "activation_failed" }, { status: 500 });
  }

  return NextResponse.json({
    received: true,
    status: "paid",
    // false means this was a replay of a cycle already credited.
    activated: activated === true,
  });
}

/** PayPal probes the URL with a GET when you save it in the dashboard. */
export function GET() {
  return NextResponse.json({ ok: true });
}
