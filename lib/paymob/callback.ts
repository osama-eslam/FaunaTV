import "server-only";

import { createSupabaseServiceClient, hasServiceRole } from "@/lib/supabase/service";
import { verifyPaymobHmac } from "@/lib/paymob/hmac";

/**
 * The Paymob transaction callback, as one function.
 *
 * ------------------------------------------------------------------
 * Why this is not simply a route handler
 * ------------------------------------------------------------------
 * There are now two public URLs Paymob may notify — `/api/premium/webhook`
 * (the hosted intention checkout) and `/api/pay/webhook` (the legacy card and
 * wallet flows) — because a Paymob *integration* carries its own callback URL
 * and the two flows use different integrations.
 *
 * Two URLs must not mean two implementations. This is the code that decides
 * whether somebody gets paid access, and a second copy of it is a second place
 * for the HMAC check to drift, be relaxed during a debugging session, or miss a
 * fix. So the routes are thin and this is the only thing either of them does.
 *
 * ------------------------------------------------------------------
 * The security properties, unchanged
 * ------------------------------------------------------------------
 *  - **Nothing is trusted before the HMAC verifies.** Not the user, not the
 *    amount, not the success flag. An unsigned request is rejected before a
 *    single database read.
 *  - **The buyer is never taken from the payload.** The signed
 *    `merchant_order_id` identifies our own transaction row, and the user is
 *    read from that row. There is no field an attacker could set to award
 *    themselves someone else's purchase — or their own.
 *  - **Activation is one atomic call.** `activate_payment` grants access and
 *    marks the row paid inside a single transaction, with unique indexes as the
 *    last line of defence against concurrent duplicates.
 *  - **Replays return 200.** Paymob retries anything that is not a 2xx, so
 *    answering an already-processed notification with an error produces an
 *    infinite retry loop. A replay is a success; it simply changes nothing.
 */

export type PaymobCallbackBody = {
  type?: string;
  obj?: Record<string, unknown>;
};

/** What the calling route should answer with. */
export type CallbackResult = {
  status: number;
  body: Record<string, unknown>;
};

/**
 * Processes one notification.
 *
 * `source` appears only in log lines, so an operator reading production logs
 * can tell which of the two URLs a notification arrived on. It has no effect on
 * any decision made here.
 */
export async function handlePaymobCallback(
  body: PaymobCallbackBody,
  receivedHmac: string | null,
  source: string
): Promise<CallbackResult> {
  const transaction = body.obj;
  if (!transaction || typeof transaction !== "object") {
    return { status: 400, body: { error: "invalid_payload" } };
  }

  // ---- Authenticate the notification ---------------------------------
  if (!verifyPaymobHmac(transaction, receivedHmac)) {
    console.warn(`[${source}] rejected notification with an invalid HMAC`);
    // 401, and deliberately no detail — a probe learns nothing about which part
    // of its forgery was wrong.
    return { status: 401, body: { error: "invalid_signature" } };
  }

  // ---- Everything below is now trusted --------------------------------
  // Configuration is checked only after the signature verifies, so an
  // unauthenticated probe always gets 401 and learns nothing about whether the
  // service role is set. 500 (not 503) so Paymob keeps retrying once the
  // configuration is fixed, rather than treating a real payment as acknowledged
  // and never sending it again.
  if (!hasServiceRole()) {
    console.error(`[${source}] SUPABASE_SERVICE_ROLE_KEY is not configured`);
    return { status: 500, body: { error: "not_configured" } };
  }

  const order = transaction.order as Record<string, unknown> | undefined;
  const specialReference =
    (order?.merchant_order_id as string | undefined) ??
    (transaction.merchant_order_id as string | undefined) ??
    null;
  const paymobOrderId = order?.id != null ? String(order.id) : null;
  const paymobTransactionId = transaction.id != null ? String(transaction.id) : null;

  const success = transaction.success === true;
  const pending = transaction.pending === true;
  const isVoided = transaction.is_voided === true;
  const isRefunded = transaction.is_refunded === true;

  if (!specialReference) {
    // Signed but unusable. Acknowledged so Paymob stops retrying something we
    // can never match, and logged so it is visible.
    console.error(`[${source}] signed notification carried no merchant_order_id`);
    return { status: 200, body: { received: true, matched: false } };
  }

  const service = createSupabaseServiceClient();

  // Our transaction id was sent as merchant_order_id. Look the row up by it —
  // this is the only link between the notification and a buyer.
  const { data: row, error: lookupError } = await service
    .from("payment_transactions")
    .select("id, status, user_id")
    .eq("id", specialReference)
    .maybeSingle();

  if (lookupError) {
    console.error(`[${source}] lookup failed`, lookupError);
    return { status: 500, body: { error: "lookup_failed" } };
  }

  if (!row) {
    console.error(`[${source}] no transaction matches reference`, specialReference);
    return { status: 200, body: { received: true, matched: false } };
  }

  const now = new Date().toISOString();

  // ---- Unsuccessful outcomes ------------------------------------------
  if (!success) {
    // A 'pending' notification is an interim state, not a failure — marking it
    // failed would discard a payment that is still in progress. Mobile wallets
    // make this the common case rather than the rare one: the customer has
    // been sent to approve a PIN and has not done so yet.
    if (pending) {
      await service
        .from("payment_transactions")
        .update({ status: "processing", updated_at: now })
        .eq("id", row.id)
        .neq("status", "paid");
      return { status: 200, body: { received: true, status: "processing" } };
    }

    // Never downgrade a paid row: a late failure notification for an already
    // settled payment must not revoke access.
    await service
      .from("payment_transactions")
      .update({
        status: isVoided ? "cancelled" : "failed",
        failure_reason:
          typeof transaction.data === "object" && transaction.data !== null
            ? String(
                (transaction.data as Record<string, unknown>).message ?? "declined"
              ).slice(0, 500)
            : "declined",
        paymob_transaction_id: paymobTransactionId,
        updated_at: now,
      })
      .eq("id", row.id)
      .neq("status", "paid");

    return { status: 200, body: { received: true, status: "failed" } };
  }

  // ---- Refunds ---------------------------------------------------------
  if (isRefunded) {
    await service
      .from("payment_transactions")
      .update({ status: "refunded", updated_at: now })
      .eq("id", row.id);
    // Access is deliberately not revoked automatically — whether a refund
    // withdraws access is a commercial decision, and doing it silently here
    // would be the wrong default. Surfaced in the admin screen instead.
    return { status: 200, body: { received: true, status: "refunded" } };
  }

  // ---- Success ---------------------------------------------------------
  const { data: activated, error: activationError } = await service.rpc("activate_payment", {
    p_transaction_id: row.id,
    p_paymob_transaction_id: paymobTransactionId,
    p_paymob_order_id: paymobOrderId,
  });

  if (activationError) {
    console.error(`[${source}] activation failed`, activationError);
    // 500 so Paymob retries. The activation is atomic, so a retry is safe.
    return { status: 500, body: { error: "activation_failed" } };
  }

  return {
    status: 200,
    body: {
      received: true,
      status: "paid",
      // false means this was a replay of an already-activated payment.
      activated: activated === true,
    },
  };
}
