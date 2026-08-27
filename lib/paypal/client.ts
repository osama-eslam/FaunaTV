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
// Subscriptions
// ====================================================================

export type PayPalSubscription = {
  id: string;
  plan_id: string;
  status: string;
  /** Present once PayPal has a payer on file. */
  subscriber?: { email_address?: string; payer_id?: string };
  billing_info?: {
    next_billing_time?: string;
    last_payment?: { amount?: { value?: string; currency_code?: string }; time?: string };
  };
  /** Our own user id, passed through at creation. See custom_id below. */
  custom_id?: string;
};

/**
 * What PayPal holds against a subscription id.
 *
 * This is the call that makes the browser's word unnecessary. `onApprove` hands
 * us a subscription id, which is a claim; this turns it into a fact, including
 * *which of our users* it belongs to — `custom_id` is set at creation time and
 * is echoed back here.
 */
export async function getSubscription(subscriptionId: string): Promise<PayPalSubscription> {
  return await paypalFetch<PayPalSubscription>(
    `/v1/billing/subscriptions/${encodeURIComponent(subscriptionId)}`,
    { method: "GET" }
  );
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
