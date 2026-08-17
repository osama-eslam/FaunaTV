import "server-only";

import { createSupabaseServiceClient, hasServiceRole } from "@/lib/supabase/service";
import { inquireByMerchantOrderId } from "@/lib/paymob/inquiry";
import type { PaymentStatus } from "./types";

/**
 * Reconciliation: the server asking Paymob what really happened, and
 * activating from that answer.
 *
 * ------------------------------------------------------------------
 * The bug this fixes
 * ------------------------------------------------------------------
 * The chain from a signed-in reader to premium access is:
 *
 *   auth.users.id
 *     -> payment_transactions.user_id        (written at checkout)
 *     -> special_reference == our row id     (sent to Paymob)
 *     -> Paymob order.merchant_order_id      (echoed back)
 *     -> activate_payment(transaction_id)    (grants access)
 *     -> user_subscriptions / entitlements
 *
 * Every link in that chain was correct and is still correct — confirmed
 * against the live account, where Paymob's `merchant_order_id` is exactly our
 * transaction UUID. What was missing is that **only the webhook ever walked
 * it.** If the notification did not arrive — wrong URL, undeployed
 * environment, an outbound failure at Paymob, a customer paying against a
 * localhost callback — nothing else in the system would ever look, and the row
 * sat at `processing` while the money was captured.
 *
 * So this module walks the same chain from the other end, on demand, using
 * facts obtained from Paymob over our own authenticated connection. The
 * webhook stays the fast path; this is what makes activation *guaranteed*
 * rather than merely likely.
 *
 * ------------------------------------------------------------------
 * What is trusted, and what is not
 * ------------------------------------------------------------------
 *   * The browser supplies **only a transaction id**, and it is used solely as
 *     a lookup key. It never carries a status, an amount, or a user.
 *   * The user is taken from the verified session by the caller and checked
 *     against `payment_transactions.user_id`. A guessed id belonging to
 *     somebody else reconciles nothing and returns null — so no one can
 *     activate a payment onto another account, and nobody learns whether the
 *     id existed.
 *   * The amount and currency Paymob reports are checked against what we
 *     recorded at checkout. A payment for a different figure is never
 *     activated, because the alternative is granting a year of access to
 *     someone who paid for a week.
 *   * Activation goes through `activate_payment`, the same SQL function the
 *     webhook uses, which is atomic and idempotent. Reconciling ten times
 *     grants access once.
 */

/** Statuses worth asking Paymob about. */
const UNSETTLED: PaymentStatus[] = ["pending", "processing", "expired"];

/**
 * `expired` is in that list deliberately. It is only ever set by our own
 * `expire_stale_payments()` sweep, which guesses from elapsed time that a
 * checkout was abandoned. That guess is wrong precisely in the case this
 * module exists for — a real payment whose webhook never arrived — so an
 * expired row must remain recoverable. `failed` and `cancelled` are excluded
 * because those came from Paymob itself.
 */

export type ReconcileResult = {
  status: PaymentStatus;
  /** True when this call is what activated the entitlement. */
  activated: boolean;
};

/**
 * Reconciles one transaction and returns its true status.
 *
 * Returns null when the transaction does not exist *or* does not belong to
 * `userId` — the two are deliberately indistinguishable to the caller.
 */
export async function reconcileTransaction(
  transactionId: string,
  userId: string
): Promise<ReconcileResult | null> {
  if (!hasServiceRole()) {
    console.error("[reconcile] SUPABASE_SERVICE_ROLE_KEY is not configured");
    return null;
  }

  const service = createSupabaseServiceClient();

  const { data: row, error } = await service
    .from("payment_transactions")
    .select("id, user_id, status, charged_amount_minor, charged_currency, paymob_order_id")
    .eq("id", transactionId)
    .maybeSingle();

  if (error || !row) return null;

  // Ownership. The single most important line in this file: it is what stops
  // a transaction id from being a bearer token for somebody else's purchase.
  if (row.user_id !== userId) return null;

  const status = row.status as PaymentStatus;

  // Already settled by the webhook, or settled against us by Paymob. Nothing
  // to ask, and nothing that should be re-decided.
  if (!UNSETTLED.includes(status)) {
    return { status, activated: false };
  }

  const facts = await inquireByMerchantOrderId(row.id);

  // No transaction against this order yet, or Paymob is unreachable. Leave the
  // row exactly as it is — "we do not know" must never become "it failed".
  if (!facts) {
    return { status: status === "expired" ? "expired" : "processing", activated: false };
  }

  // Paymob answered about a different order than the one we asked about.
  // Should be impossible; refusing costs nothing and the alternative is
  // activating against the wrong row.
  if (facts.merchantOrderId !== row.id) {
    console.error(`[reconcile] merchant_order_id mismatch for ${row.id}`);
    return { status, activated: false };
  }

  const now = new Date().toISOString();

  // ---- Still in flight -------------------------------------------------
  if (facts.pending && !facts.success) {
    await service
      .from("payment_transactions")
      .update({ status: "processing", updated_at: now })
      .eq("id", row.id)
      .neq("status", "paid");
    return { status: "processing", activated: false };
  }

  // ---- Not a successful capture ---------------------------------------
  if (!facts.success || facts.isVoided) {
    const next: PaymentStatus = facts.isVoided ? "cancelled" : "failed";
    await service
      .from("payment_transactions")
      .update({
        status: next,
        failure_reason: facts.isVoided ? "voided" : "declined",
        paymob_transaction_id: facts.transactionId || null,
        updated_at: now,
      })
      .eq("id", row.id)
      .neq("status", "paid");
    return { status: next, activated: false };
  }

  if (facts.isRefunded) {
    await service
      .from("payment_transactions")
      .update({ status: "refunded", updated_at: now })
      .eq("id", row.id);
    return { status: "refunded", activated: false };
  }

  // ---- Successful, but is it the payment we asked for? -----------------
  // Under-payment or a currency swap must not buy access. Logged loudly and
  // parked as failed rather than activated: a human should look at a captured
  // payment whose figures do not match the order it claims to settle.
  if (
    facts.amountCents !== row.charged_amount_minor ||
    facts.currency !== String(row.charged_currency).toUpperCase()
  ) {
    console.error(
      `[reconcile] amount/currency mismatch on ${row.id}: ` +
        `expected ${row.charged_amount_minor} ${row.charged_currency}, ` +
        `Paymob reports ${facts.amountCents} ${facts.currency}`
    );
    await service
      .from("payment_transactions")
      .update({
        status: "failed",
        failure_reason: "amount_mismatch",
        paymob_transaction_id: facts.transactionId || null,
        updated_at: now,
      })
      .eq("id", row.id)
      .neq("status", "paid");
    return { status: "failed", activated: false };
  }

  // ---- Verified. Activate, atomically and idempotently. -----------------
  const { data: activated, error: activationError } = await service.rpc("activate_payment", {
    p_transaction_id: row.id,
    p_paymob_transaction_id: facts.transactionId || null,
    p_paymob_order_id: facts.orderId || null,
  });

  if (activationError) {
    console.error("[reconcile] activation failed", activationError);
    return { status, activated: false };
  }

  return { status: "paid", activated: activated === true };
}

/**
 * Recovers any of this user's payments that were captured but never activated.
 *
 * The result screen reconciles the transaction it was given, which covers the
 * customer who is standing there waiting. This covers the one who closed the
 * tab, or whose payment stranded weeks ago before reconciliation existed: the
 * next time they look at their profile, it is put right without them having to
 * find a link or contact anybody.
 *
 * Cheap when there is nothing to do. The `status in (...)` query is indexed
 * and returns no rows for the overwhelming majority of readers, so no Paymob
 * call is made at all unless there is genuinely an unsettled payment.
 * Deliberately capped: recovering the few most recent is the whole point, and
 * an unbounded loop would be a way to make one request fan out into many.
 */
export async function reconcileUserPayments(userId: string, limit = 3): Promise<boolean> {
  if (!hasServiceRole()) return false;

  try {
    const service = createSupabaseServiceClient();
    const { data: rows } = await service
      .from("payment_transactions")
      .select("id")
      .eq("user_id", userId)
      .in("status", UNSETTLED)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (!rows || rows.length === 0) return false;

    let activatedAny = false;
    for (const row of rows) {
      const result = await reconcileTransaction(row.id, userId);
      if (result?.activated) activatedAny = true;
    }
    return activatedAny;
  } catch {
    return false;
  }
}
