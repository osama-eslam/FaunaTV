import "server-only";

import { isPaymobSupportedCurrency } from "@/lib/premium/currency";

/**
 * Paymob Unified Intention API.
 *
 * The whole integration is deliberately server-only. The secret key is used as
 * a bearer token here; the public key appears solely inside the checkout URL
 * this module builds. Nothing in this file may be imported by a Client
 * Component — `server-only` makes that a build error rather than a leak.
 *
 * Switching to production is a credentials change, not a code change: set
 * PAYMOB_MODE=live and swap the four keys. The mode is checked as
 * `=== "live"` so a missing or misspelled value can never accidentally mean
 * production.
 */

const PAYMOB_BASE = "https://accept.paymob.com";

export function isLiveMode(): boolean {
  return process.env.PAYMOB_MODE === "live";
}

export class PaymobError extends Error {
  constructor(
    message: string,
    /** Safe to show a user. Internal detail stays in `message`. */
    readonly userMessage: string,
    readonly status?: number
  ) {
    super(message);
    this.name = "PaymobError";
  }
}

/**
 * The payment integrations this checkout may use.
 *
 * Paymob's `payment_methods` takes the **numeric integration IDs** issued to
 * your merchant account (Dashboard → Developers → Payment Integrations), not
 * method names. Sending the string "card" returns
 * `404 Integration ID/Name does not exist in our system`, because Paymob looks
 * the value up as an integration *name* and finds nothing — verified directly
 * against the live test API.
 *
 * Comma-separated so several methods (card, wallet, instalments) can be
 * offered without a code change, and so switching to production is still only
 * an environment change.
 */
function integrationIds(): number[] {
  return (process.env.PAYMOB_INTEGRATION_ID ?? "")
    .split(",")
    .map((id) => Number(id.trim()))
    .filter((id) => Number.isInteger(id) && id > 0);
}

function requireConfig(): { secretKey: string; publicKey: string; integrations: number[] } {
  const secretKey = process.env.PAYMOB_SECRET_KEY;
  const publicKey = process.env.PAYMOB_PUBLIC_KEY;
  if (!secretKey || !publicKey) {
    throw new PaymobError(
      "PAYMOB_SECRET_KEY / PAYMOB_PUBLIC_KEY are not configured",
      "Payments are not currently available. Please try again later."
    );
  }

  const integrations = integrationIds();
  if (integrations.length === 0) {
    throw new PaymobError(
      "PAYMOB_INTEGRATION_ID is not configured — copy the numeric integration " +
        "id(s) from Paymob Dashboard → Developers → Payment Integrations",
      "Payments are not currently available. Please try again later."
    );
  }

  return { secretKey, publicKey, integrations };
}

export type IntentionItem = {
  name: string;
  amount: number;
  description: string;
  quantity: number;
};

export type BillingData = {
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
};

export type CreatedIntention = {
  intentionId: string;
  orderId: string;
  clientSecret: string;
  checkoutUrl: string;
};

/**
 * Paymob requires every billing field to be non-empty and rejects the request
 * outright if one is blank — including fields we have no reason to collect for
 * a digital purchase. "NA" is Paymob's own documented filler for exactly this.
 */
function normaliseBilling(billing: Partial<BillingData>): BillingData {
  const fill = (value: string | undefined) => {
    const trimmed = value?.trim();
    return trimmed && trimmed.length > 0 ? trimmed : "NA";
  };
  return {
    first_name: fill(billing.first_name),
    last_name: fill(billing.last_name),
    email: fill(billing.email),
    phone_number: fill(billing.phone_number),
  };
}

/**
 * Creates a payment intention and returns the hosted checkout URL.
 *
 * `amountMinor` and `currency` are supplied by the caller, which derived them
 * from the database price and a server-fetched rate. Nothing here accepts a
 * figure that originated in a browser.
 *
 * `specialReference` is our own transaction id. Paymob echoes it back on the
 * webhook, and it is what ties a notification to the row that created it —
 * without needing to trust anything else in the payload.
 */
export async function createIntention(params: {
  amountMinor: number;
  currency: string;
  specialReference: string;
  items: IntentionItem[];
  billing: Partial<BillingData>;
  redirectionUrl: string;
  notificationUrl?: string;
}): Promise<CreatedIntention> {
  const { secretKey, publicKey, integrations } = requireConfig();
  const currency = params.currency.toUpperCase();

  // Second line of defence. resolvePrice() already refuses to quote an
  // unsupported currency, but an intention built in one would be rejected by
  // Paymob with an opaque error — better to fail here with a clear one.
  if (!isPaymobSupportedCurrency(currency)) {
    throw new PaymobError(
      `Currency ${currency} is not enabled on this Paymob merchant account`,
      "This currency cannot be processed. Please try again."
    );
  }

  if (!Number.isInteger(params.amountMinor) || params.amountMinor <= 0) {
    throw new PaymobError(
      `Refusing to create an intention for amount ${params.amountMinor}`,
      "We could not start this payment. Please try again."
    );
  }

  let response: Response;
  try {
    response = await fetch(`${PAYMOB_BASE}/v1/intention/`, {
      method: "POST",
      headers: {
        Authorization: `Token ${secretKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: params.amountMinor,
        currency,
        payment_methods: integrations,
        items: params.items,
        billing_data: normaliseBilling(params.billing),
        special_reference: params.specialReference,
        redirection_url: params.redirectionUrl,
        ...(params.notificationUrl ? { notification_url: params.notificationUrl } : {}),
      }),
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new PaymobError(
      "Network failure reaching Paymob",
      "We could not reach the payment provider. Please check your connection and try again."
    );
  }

  if (!response.ok) {
    // Read the body for our own logs, but never surface it — provider errors
    // can echo configuration detail.
    const detail = await response.text().catch(() => "");
    throw new PaymobError(
      `Paymob intention failed (${response.status}): ${detail.slice(0, 500)}`,
      response.status === 401
        ? "Payments are not correctly configured. Please contact support."
        : "We could not start this payment. Please try again.",
      response.status
    );
  }

  const body = (await response.json()) as {
    id?: string | number;
    client_secret?: string;
    intention_order_id?: string | number;
  };

  if (!body.client_secret) {
    throw new PaymobError(
      "Paymob returned no client_secret",
      "We could not start this payment. Please try again."
    );
  }

  return {
    intentionId: String(body.id ?? ""),
    orderId: String(body.intention_order_id ?? body.id ?? ""),
    clientSecret: body.client_secret,
    checkoutUrl: `${PAYMOB_BASE}/unifiedcheckout/?publicKey=${encodeURIComponent(
      publicKey
    )}&clientSecret=${encodeURIComponent(body.client_secret)}`,
  };
}
