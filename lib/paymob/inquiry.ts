import "server-only";

/**
 * Asking Paymob directly what happened to a payment.
 *
 * ------------------------------------------------------------------
 * Why this exists
 * ------------------------------------------------------------------
 * Activation used to depend entirely on the webhook. That is one delivery
 * mechanism, over the public internet, to a URL that has to be both correct
 * and reachable — and when it is not, the money is taken and the customer is
 * never upgraded, with nothing in the system able to notice or recover.
 *
 * That is not hypothetical. Verified against the live test account: order
 * 583386073 reads `payment_status: "PAID"`, `paid_amount_cents: 500000`, with
 * a successful transaction against it, while our own row for the very same
 * `merchant_order_id` still said `processing`. The customer paid and stayed on
 * the free tier.
 *
 * So the webhook is now the *fast* path, not the only one. This module lets
 * the server ask Paymob, over its own authenticated connection, whether a
 * given checkout was paid — which makes activation recoverable no matter what
 * happens to a notification.
 *
 * ------------------------------------------------------------------
 * Why the legacy endpoint
 * ------------------------------------------------------------------
 * The Unified Intention API (`POST /v1/intention/`) has no retrieve: a GET
 * against it answers `405 Method "GET" not allowed`, confirmed directly.
 * `POST /api/ecommerce/orders/transaction_inquiry` is the documented inquiry,
 * it accepts our own `merchant_order_id` — the id we minted — and it returns
 * the full transaction object including the amount actually captured.
 *
 * Looking it up by *our* reference is the important part. There is no request
 * input involved: the caller passes a transaction id it read from our own
 * table, and Paymob answers about that order or about nothing.
 */

import { paymobAuthToken } from "./legacy";

const PAYMOB_BASE = "https://accept.paymob.com";

/** What Paymob says about a payment. Every field comes from Paymob, none from a browser. */
export type PaymobTransactionFacts = {
  transactionId: string;
  orderId: string;
  /** Our own transaction id, echoed back. Verified by the caller. */
  merchantOrderId: string;
  success: boolean;
  pending: boolean;
  isVoided: boolean;
  isRefunded: boolean;
  /** Minor units, as captured. Verified by the caller against what we asked for. */
  amountCents: number;
  currency: string;
};

/**
 * The auth token, or null.
 *
 * Minting and caching live in `lib/paymob/legacy.ts`, which the card and wallet
 * flows also use — one token cache for the whole legacy integration rather than
 * one per module.
 *
 * The `null` is the difference that matters here. Every other caller is
 * mid-checkout and must fail loudly; this module's whole contract is "we do not
 * know", so a credentials problem has to degrade into that rather than throw.
 */
async function authToken(): Promise<string | null> {
  try {
    return await paymobAuthToken();
  } catch (error) {
    console.error("[paymob] inquiry could not obtain an auth token", error);
    return null;
  }
}

/**
 * The transaction Paymob holds against one of our transaction ids.
 *
 * Returns null for three different situations that the caller must treat
 * identically — no transaction exists yet (the customer opened checkout and
 * has not paid), Paymob is unreachable, or the account is misconfigured. In
 * all three the honest answer is "we do not know", and the caller leaves the
 * row exactly as it found it. Guessing here would either strand a payment or
 * grant access for one that never happened.
 */
export async function inquireByMerchantOrderId(
  merchantOrderId: string
): Promise<PaymobTransactionFacts | null> {
  const token = await authToken();
  if (!token) return null;

  try {
    const response = await fetch(`${PAYMOB_BASE}/api/ecommerce/orders/transaction_inquiry`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ merchant_order_id: merchantOrderId }),
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
    });

    // 404 is the ordinary "nothing has been paid against this order yet".
    if (response.status === 404) return null;

    if (!response.ok) {
      console.error(`[paymob] transaction_inquiry failed with ${response.status}`);
      return null;
    }

    const t = (await response.json()) as {
      id?: number | string;
      success?: boolean;
      pending?: boolean;
      is_voided?: boolean;
      is_refunded?: boolean;
      amount_cents?: number | string;
      currency?: string;
      order?: { id?: number | string; merchant_order_id?: string };
    };

    if (!t.order?.merchant_order_id) return null;

    return {
      transactionId: String(t.id ?? ""),
      orderId: String(t.order.id ?? ""),
      merchantOrderId: String(t.order.merchant_order_id),
      success: t.success === true,
      pending: t.pending === true,
      isVoided: t.is_voided === true,
      isRefunded: t.is_refunded === true,
      amountCents: Number(t.amount_cents ?? 0),
      currency: String(t.currency ?? "").toUpperCase(),
    };
  } catch {
    return null;
  }
}
