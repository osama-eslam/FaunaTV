import "server-only";

/**
 * PayPal REST, server side.
 *
 * `PAYPAL_CLIENT_SECRET` is an account credential — it mints tokens that can
 * read subscriptions, create billing plans and issue refunds — so `server-only`
 * is what turns "do not import this in a Client Component" from a convention
 * into a build error.
 *
 * The client *id* is different: it is `NEXT_PUBLIC_PAYPAL_CLIENT_ID` because
 * the browser SDK genuinely needs it. That is by PayPal's design and is not a
 * leak — the id identifies the merchant, the secret is what authorises acting
 * as them, and only one of the two is here.
 *
 * Switching between sandbox and live is a credentials change, not a code
 * change. `PAYPAL_MODE` is checked as `=== "live"`, so a missing or misspelled
 * value can never accidentally mean production.
 */

const LIVE_BASE = "https://api-m.paypal.com";
const SANDBOX_BASE = "https://api-m.sandbox.paypal.com";

export function isPayPalLive(): boolean {
  return process.env.PAYPAL_MODE === "live";
}

export function paypalBase(): string {
  return isPayPalLive() ? LIVE_BASE : SANDBOX_BASE;
}

export class PayPalError extends Error {
  constructor(
    message: string,
    /** Safe to show a user. Internal detail stays in `message`. */
    readonly userMessage: string,
    readonly status?: number
  ) {
    super(message);
    this.name = "PayPalError";
  }
}

function requireCredentials(): { clientId: string; secret: string } {
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID?.trim();
  const secret = process.env.PAYPAL_CLIENT_SECRET?.trim();

  if (!clientId || !secret) {
    throw new PayPalError(
      "NEXT_PUBLIC_PAYPAL_CLIENT_ID / PAYPAL_CLIENT_SECRET are not configured",
      "Payments are not available right now. Please try again later."
    );
  }
  return { clientId, secret };
}

// ====================================================================
// OAuth
// ====================================================================

/**
 * PayPal access tokens last about nine hours. Cached in module scope with a
 * generous margin, for the same reason the Paymob client caches its own: a
 * checkout that fails because a token expired between minting and use is a
 * paying customer told to try again.
 *
 * Per-instance, which is right — it is a performance cache for an idempotent
 * call, not shared state anything depends on.
 */
let cachedToken: { token: string; expiresAt: number } | null = null;

export async function paypalAccessToken(): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now()) return cachedToken.token;

  const { clientId, secret } = requireCredentials();
  const basic = Buffer.from(`${clientId}:${secret}`).toString("base64");

  let response: Response;
  try {
    response = await fetch(`${paypalBase()}/v1/oauth2/token`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${basic}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: "grant_type=client_credentials",
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new PayPalError(
      "Network failure reaching PayPal (oauth2/token)",
      "We could not reach the payment provider. Please try again."
    );
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new PayPalError(
      `PayPal oauth2/token failed (${response.status}): ${detail.slice(0, 400)}`,
      response.status === 401
        ? "Payments are not correctly configured. Please contact support."
        : "We could not start this payment. Please try again.",
      response.status
    );
  }

  const body = (await response.json()) as { access_token?: string; expires_in?: number };
  if (!body.access_token) {
    throw new PayPalError(
      "PayPal returned no access_token",
      "Payments are not available right now. Please try again later."
    );
  }

  // Expire our copy a minute early rather than on PayPal's exact boundary.
  const ttlMs = Math.max(60, (body.expires_in ?? 32400) - 60) * 1000;
  cachedToken = { token: body.access_token, expiresAt: Date.now() + ttlMs };
  return body.access_token;
}

/** Drops the cached token. Called on a 401, where reusing it is actively harmful. */
function invalidateToken(): void {
  cachedToken = null;
}

// ====================================================================
// Transport
// ====================================================================

/**
 * Turns a PayPal error body into a line that names the actual problem.
 *
 * PayPal's top-level `message` for a rejected payload is always the same
 * sentence — *"Request is not well-formed, syntactically incorrect, or violates
 * schema"* — which says only that something is wrong, never what. The useful
 * part is the `details` array underneath it, where each entry carries the
 * offending `field`, an `issue` code, and often the allowed values.
 *
 * Logging the raw body would include it, but the body is long enough that the
 * details are usually the part that gets truncated away — which is exactly how
 * a one-line schema mistake turns into an afternoon. Flattening the details
 * first puts the answer at the front.
 */
function describePayPalError(raw: string): string {
  try {
    const body = JSON.parse(raw) as {
      name?: string;
      message?: string;
      details?: Array<{ field?: string; issue?: string; description?: string; value?: unknown }>;
      debug_id?: string;
    };

    const details = (body.details ?? [])
      .map((detail) => {
        const field = detail.field ? `${detail.field}: ` : "";
        const value = detail.value !== undefined ? ` (sent: ${JSON.stringify(detail.value)})` : "";
        return `${field}${detail.issue ?? ""} ${detail.description ?? ""}${value}`.trim();
      })
      .filter(Boolean);

    const parts = [
      body.name ?? "",
      body.message ?? "",
      // debug_id is what PayPal support asks for first.
      body.debug_id ? `debug_id=${body.debug_id}` : "",
      ...details,
    ].filter(Boolean);

    return parts.join(" | ").slice(0, 900);
  } catch {
    // Not JSON — an HTML error page from a proxy, most likely.
    return raw.slice(0, 600);
  }
}

export async function paypalFetch<T>(
  path: string,
  init: {
    method: "GET" | "POST" | "PATCH";
    body?: unknown;
    /** PayPal deduplicates POSTs carrying the same value. */
    requestId?: string;
  }
): Promise<T> {
  const token = await paypalAccessToken();

  let response: Response;
  try {
    response = await fetch(`${paypalBase()}${path}`, {
      method: init.method,
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        ...(init.requestId ? { "PayPal-Request-Id": init.requestId } : {}),
      },
      ...(init.body !== undefined ? { body: JSON.stringify(init.body) } : {}),
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
    });
  } catch {
    throw new PayPalError(
      `Network failure reaching PayPal (${path})`,
      "We could not reach the payment provider. Please try again."
    );
  }

  if (!response.ok) {
    if (response.status === 401) invalidateToken();
    const raw = await response.text().catch(() => "");
    throw new PayPalError(
      `PayPal ${path} failed (${response.status}): ${describePayPalError(raw)}`,
      "We could not complete this request. Please try again.",
      response.status
    );
  }

  // 204 on some PATCH calls.
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

// ====================================================================
// Orders (one-off payments)
// ====================================================================

export type PayPalAmount = { value?: string; currency_code?: string };

export type PayPalCapture = {
  id?: string;
  status?: string;
  amount?: PayPalAmount;
  custom_id?: string;
};

export type PayPalOrder = {
  id: string;
  status?: string;
  purchase_units?: Array<{
    custom_id?: string;
    amount?: PayPalAmount;
    payments?: { captures?: PayPalCapture[] };
  }>;
};

/**
 * Creates an order for a fixed amount.
 *
 * Everything that decides what is charged is assembled here, on the server,
 * from the plan row: the browser sends a plan id and receives an order id, and
 * at no point holds a figure PayPal would honour.
 *
 * `customId` is our own user id. It rides on the purchase unit, comes back on
 * the capture and on every webhook, and is the only link between a PayPal
 * payment and a row in auth.users — which is what stops an order id from being
 * a bearer token that anyone who learned one could redeem.
 */
export async function createOrder(params: {
  amountUsdMinor: number;
  customId: string;
  description: string;
  /** Our own reference, echoed back by PayPal. */
  invoiceId?: string;
}): Promise<PayPalOrder> {
  if (!Number.isInteger(params.amountUsdMinor) || params.amountUsdMinor <= 0) {
    throw new PayPalError(
      `Refusing to create an order for amount ${params.amountUsdMinor}`,
      "We could not start this payment. Please try again."
    );
  }

  return await paypalFetch<PayPalOrder>("/v2/checkout/orders", {
    method: "POST",
    body: {
      intent: "CAPTURE",
      purchase_units: [
        {
          // PayPal caps this at 127 characters and rejects a longer one.
          description: params.description.slice(0, 127),
          custom_id: params.customId,
          ...(params.invoiceId ? { invoice_id: params.invoiceId } : {}),
          amount: {
            currency_code: "USD",
            value: (params.amountUsdMinor / 100).toFixed(2),
          },
        },
      ],
      payment_source: {
        paypal: {
          experience_context: {
            // Nothing is shipped, so PayPal should not ask for an address.
            shipping_preference: "NO_SHIPPING",
            // "Pay Now" rather than "Continue": the amount is already final,
            // and a review step the customer cannot change anything on is a
            // step that only loses people.
            user_action: "PAY_NOW",
            brand_name: "FaunaTV",
          },
        },
      },
    },
    requestId: params.invoiceId,
  });
}

/**
 * Captures an approved order — the point at which money actually moves.
 *
 * `PayPal-Request-Id` is deliberately the order id: a double-clicked button or
 * a retried request is answered from the first capture rather than charging
 * twice. PayPal treats a repeat capture of an already-captured order as an
 * error, and this turns that error into the original success.
 */
export async function captureOrder(orderId: string): Promise<PayPalOrder> {
  return await paypalFetch<PayPalOrder>(
    `/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`,
    { method: "POST", body: {}, requestId: `capture-${orderId}` }
  );
}

/** What PayPal currently holds against an order id. Used by the webhook. */
export async function getOrder(orderId: string): Promise<PayPalOrder> {
  return await paypalFetch<PayPalOrder>(
    `/v2/checkout/orders/${encodeURIComponent(orderId)}`,
    { method: "GET" }
  );
}

/**
 * The completed capture on an order, or null.
 *
 * Reads through the nesting PayPal wraps a capture in, and refuses anything
 * that is not COMPLETED — an order can be approved, or captured and declined,
 * and neither is money received.
 */
export function completedCapture(order: PayPalOrder): PayPalCapture | null {
  const unit = order.purchase_units?.[0];
  const capture = unit?.payments?.captures?.find(
    (entry) => entry.status?.toUpperCase() === "COMPLETED"
  );
  if (!capture) return null;

  return {
    ...capture,
    // custom_id lives on the capture for some flows and on the purchase unit
    // for others. Reading both is what keeps the buyer resolvable either way.
    custom_id: capture.custom_id ?? unit?.custom_id,
  };
}

// ====================================================================
// Webhook signature verification
// ====================================================================

/**
 * Asks PayPal whether a notification really came from PayPal.
 *
 * Unlike Paymob's HMAC — which we compute ourselves from a shared secret —
 * PayPal signs with a rotating certificate and expects the *verification* to be
 * an API call. Doing it locally would mean fetching and caching their signing
 * certs and re-implementing the chain, which is more code and more ways to be
 * subtly wrong than the round trip costs.
 *
 * Returns false on any failure, including a network one. That is the safe
 * direction: an unverifiable notification is treated as unverified, the handler
 * answers non-2xx, and PayPal retries — so a transient outage delays activation
 * rather than granting it on an unchecked payload.
 */
export async function verifyWebhookSignature(params: {
  headers: Headers;
  /** The raw body, exactly as received. Re-serialising changes the signature. */
  rawBody: string;
}): Promise<boolean> {
  const webhookId = process.env.PAYPAL_WEBHOOK_ID?.trim();
  if (!webhookId) {
    console.error("[paypal] PAYPAL_WEBHOOK_ID is not configured");
    return false;
  }

  const transmissionId = params.headers.get("paypal-transmission-id");
  const transmissionTime = params.headers.get("paypal-transmission-time");
  const transmissionSig = params.headers.get("paypal-transmission-sig");
  const certUrl = params.headers.get("paypal-cert-url");
  const authAlgo = params.headers.get("paypal-auth-algo");

  if (!transmissionId || !transmissionTime || !transmissionSig || !certUrl || !authAlgo) {
    console.warn("[paypal] notification missing signature headers");
    return false;
  }

  // The cert must come from PayPal. Without this check the API call below
  // would be handed an attacker-chosen URL from an attacker-controlled header.
  try {
    const host = new URL(certUrl).hostname;
    if (!/(^|\.)paypal\.com$/i.test(host)) {
      console.warn("[paypal] rejected notification with a foreign cert url");
      return false;
    }
  } catch {
    return false;
  }

  try {
    // The body is sent as parsed JSON because that is what this endpoint
    // expects — but it is parsed from the *raw* string we received, never
    // re-serialised from an object we built.
    const result = await paypalFetch<{ verification_status?: string }>(
      "/v1/notifications/verify-webhook-signature",
      {
        method: "POST",
        body: {
          auth_algo: authAlgo,
          cert_url: certUrl,
          transmission_id: transmissionId,
          transmission_sig: transmissionSig,
          transmission_time: transmissionTime,
          webhook_id: webhookId,
          webhook_event: JSON.parse(params.rawBody),
        },
      }
    );

    return result.verification_status === "SUCCESS";
  } catch (error) {
    console.error("[paypal] signature verification call failed", error);
    return false;
  }
}
