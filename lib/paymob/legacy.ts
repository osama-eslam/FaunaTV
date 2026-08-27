import "server-only";

/**
 * Paymob's **legacy (three-step) Accept API**.
 *
 * This is deliberately a second client, sitting beside `lib/paymob/client.ts`
 * (the Unified Intention API) rather than replacing it. The two exist for
 * different reasons and neither subsumes the other:
 *
 *   * `client.ts` builds a *hosted* checkout — one call, Paymob renders the
 *     method picker, and the customer never sees our UI again until they come
 *     back. It is what `/api/premium/checkout` uses.
 *
 *   * this module drives the **iframe** card flow and the **mobile wallet**
 *     flow, which the unified checkout does not expose separately. Offering a
 *     wallet to an Egyptian customer and *only* a card to everyone else — the
 *     rule this integration exists to enforce — requires addressing the two
 *     integration ids individually, and that is a legacy-API capability.
 *
 * The three steps, in order, are not optional and not reorderable:
 *
 *   1. `POST /api/auth/tokens`             -> an account auth token
 *   2. `POST /api/ecommerce/orders`        -> an order id
 *   3. `POST /api/acceptance/payment_keys` -> a payment token, scoped to one
 *                                             integration id and one amount
 *
 * Card payments then load the iframe with that payment token. Wallet payments
 * add a fourth step, `POST /api/acceptance/payments/pay`, which returns the
 * URL the customer completes their PIN on.
 *
 * `import "server-only"` is load-bearing. `PAYMOB_API_KEY` is an account
 * credential — it mints tokens that can create orders and read transactions —
 * so a build error is the correct outcome if any of this is ever pulled into a
 * Client Component.
 */

const PAYMOB_BASE = "https://accept.paymob.com";

/** Thrown for every failure below. `userMessage` is the only part a customer sees. */
export class PaymobLegacyError extends Error {
  constructor(
    message: string,
    readonly userMessage: string,
    readonly status?: number
  ) {
    super(message);
    this.name = "PaymobLegacyError";
  }
}

// ====================================================================
// Configuration
// ====================================================================

/**
 * Integration ids are read per-call rather than at module load.
 *
 * Not a style choice: route modules are evaluated once per lambda cold start,
 * and reading `process.env` at that point bakes in whatever was present then.
 * Reading at call time means rotating an integration id is a redeploy of
 * configuration, not of code.
 *
 * ------------------------------------------------------------------
 * Integrations are bound to a currency, not just to a method
 * ------------------------------------------------------------------
 * This is the part that is easy to get wrong, and it fails with a message that
 * does not explain itself. A Paymob payment integration is provisioned for one
 * currency; presenting an EGP card integration with a USD `amount_cents` is
 * rejected at `payment_keys` with the flat string `{"message": "Invalid
 * currency sent"}` — no mention of the integration, which sends you looking at
 * the currency code instead of at the id beside it.
 *
 * So a currency-suffixed variable wins when it is set:
 *
 *   PAYMOB_CARD_INTEGRATION_ID_USD=...   used for a USD charge
 *   PAYMOB_CARD_INTEGRATION_ID=...       used otherwise
 *
 * Nothing needs to change to *keep* an EGP-only account working — the suffixed
 * variable simply does not exist, and the base one is used exactly as before.
 * Adding USD later is one new integration from Paymob and one new environment
 * variable, with no code change.
 */
function requireIntegration(kind: "card" | "wallet", currency: string): number {
  const base = kind === "card" ? "PAYMOB_CARD_INTEGRATION_ID" : "PAYMOB_WALLET_INTEGRATION_ID";
  const scoped = `${base}_${currency.toUpperCase()}`;

  const raw = process.env[scoped] ?? process.env[base];

  const id = Number((raw ?? "").trim());
  if (!Number.isInteger(id) || id <= 0) {
    throw new PaymobLegacyError(
      `${base} is missing or not numeric — copy it from Paymob Dashboard -> ` +
        "Developers -> Payment Integrations",
      "Payments are not available right now. Please try again later."
    );
  }
  return id;
}

/** The iframe id the card flow renders. Numeric, from Dashboard -> Developers -> iframes. */
function requireIframeId(): number {
  const id = Number((process.env.PAYMOB_IFRAME_ID ?? "").trim());
  if (!Number.isInteger(id) || id <= 0) {
    throw new PaymobLegacyError(
      "PAYMOB_IFRAME_ID is missing or not numeric",
      "Payments are not available right now. Please try again later."
    );
  }
  return id;
}

// ====================================================================
// Step 1 — account auth token
// ====================================================================

/**
 * Paymob's legacy auth tokens last an hour. Cached in module scope with a
 * 15-minute safety margin: a checkout that fails because a token expired
 * between minting and use is a paying customer who was told "try again".
 *
 * Module scope means the cache is per-instance, which is exactly right — it is
 * a performance cache for a cheap idempotent call, not shared state anything
 * depends on. A cold start simply mints a new one.
 */
let cachedToken: { token: string; expiresAt: number } | null = null;
const TOKEN_TTL_MS = 45 * 60 * 1000;

/**
 * An account auth token, minted or reused.
 *
 * Throws rather than returning null: every caller here is mid-checkout and
 * cannot meaningfully continue without one. (`lib/paymob/inquiry.ts` wants the
 * opposite answer — "we do not know" — so it catches.)
 */
export async function paymobAuthToken(): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now()) return cachedToken.token;

  const apiKey = process.env.PAYMOB_API_KEY;
  if (!apiKey) {
    throw new PaymobLegacyError(
      "PAYMOB_API_KEY is not configured",
      "Payments are not available right now. Please try again later."
    );
  }

  const body = await paymobPost<{ token?: string }>(
    `${PAYMOB_BASE}/api/auth/tokens`,
    { api_key: apiKey },
    "auth/tokens"
  );

  if (!body.token) {
    throw new PaymobLegacyError(
      "Paymob auth/tokens returned no token",
      "Payments are not available right now. Please try again later."
    );
  }

  cachedToken = { token: body.token, expiresAt: Date.now() + TOKEN_TTL_MS };
  return body.token;
}

/**
 * Discards the cached token.
 *
 * Called when Paymob answers 401 mid-flow, which is the one situation where a
 * cached token is actively harmful: without this, every request for the next
 * 45 minutes would reuse the same dead credential.
 */
function invalidateToken(): void {
  cachedToken = null;
}

// ====================================================================
// Shared transport
// ====================================================================

/**
 * One POST, with the failure handling every Paymob call needs.
 *
 * Response bodies are read into our logs and never into the user-facing
 * message — Paymob's errors routinely echo integration ids and account
 * identifiers back, and those belong in a log, not in a browser.
 */
async function paymobPost<T>(
  url: string,
  payload: Record<string, unknown>,
  label: string
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new PaymobLegacyError(
      `Network failure reaching Paymob (${label})`,
      "We could not reach the payment provider. Please check your connection and try again."
    );
  }

  if (!response.ok) {
    if (response.status === 401) invalidateToken();
    const detail = await response.text().catch(() => "");
    throw new PaymobLegacyError(
      `Paymob ${label} failed (${response.status}): ${detail.slice(0, 500)}`,
      response.status === 401
        ? "Payments are not correctly configured. Please contact support."
        : "We could not start this payment. Please try again.",
      response.status
    );
  }

  return (await response.json()) as T;
}

// ====================================================================
// Billing data
// ====================================================================

export type LegacyBilling = {
  email?: string;
  /** The customer's own name, as one string. Split below. */
  fullName?: string;
  phone?: string;
};

/**
 * The name shown on Paymob's checkout when we do not know the customer's.
 *
 * A caveat worth stating plainly, because it is easy to expect more of this
 * than it delivers: `billing_data` describes the **payer**, not the merchant.
 * The "who am I paying" name on Paymob's screen comes from the Paymob account
 * profile, not from anything sent here. Setting this stops a blank or
 * placeholder payer name; it does not rename the merchant.
 */
const BRAND_FIRST_NAME = "FaunaTV";
const BRAND_LAST_NAME = "Premium";

/**
 * Splits a display name into the two fields Paymob demands.
 *
 * Either a real name of at least two parts, or the brand — deliberately no
 * hybrid. A single-token name would otherwise produce "Ahmed Premium", which
 * is a person who does not exist, printed on a payment record.
 */
function splitName(fullName: string | undefined): { first: string; last: string } {
  const parts = fullName?.trim().split(/\s+/).filter(Boolean) ?? [];
  if (parts.length < 2) return { first: BRAND_FIRST_NAME, last: BRAND_LAST_NAME };
  return { first: parts[0], last: parts.slice(1).join(" ") };
}

/**
 * Paymob rejects `payment_keys` outright if any billing field is blank — every
 * one of the thirteen, including the shipping fields a digital subscription has
 * no use for. `"NA"` is Paymob's own documented filler for exactly that, and
 * the object is spelled out rather than generated so a future reader can see at
 * a glance that nothing is being invented about the customer.
 */
function billingData(billing: LegacyBilling, country: string): Record<string, string> {
  const fill = (value: string | undefined) => {
    const trimmed = value?.trim();
    return trimmed && trimmed.length > 0 ? trimmed : "NA";
  };

  const { first, last } = splitName(billing.fullName);

  return {
    email: fill(billing.email),
    // Never "NA": a blank payer name renders as a placeholder on the checkout
    // screen, which reads to a customer as a half-built payment page.
    first_name: first,
    last_name: last,
    phone_number: fill(billing.phone),
    // Genuinely unknown, and genuinely not needed for a digital subscription.
    apartment: "NA",
    floor: "NA",
    street: "NA",
    building: "NA",
    shipping_method: "NA",
    postal_code: "NA",
    city: "NA",
    state: "NA",
    // The one filler with real content: Paymob uses it for risk scoring, and it
    // is server-derived (edge geo), never taken from the request body.
    country: country.length === 2 ? country.toUpperCase() : "NA",
  };
}

// ====================================================================
// Step 2 — order
// ====================================================================

/**
 * Registers an order and returns Paymob's order id.
 *
 * `merchantOrderId` is our own `payment_transactions.id`. It is the single
 * thread tying a Paymob notification back to a buyer: the webhook looks the row
 * up by it and reads the user from *that row*, never from the payload. Paymob
 * enforces its uniqueness, which is also what stops a retried checkout from
 * quietly creating a second chargeable order against one transaction.
 */
export async function createLegacyOrder(params: {
  authToken: string;
  amountMinor: number;
  currency: string;
  merchantOrderId: string;
  itemName: string;
}): Promise<string> {
  const body = await paymobPost<{ id?: number | string }>(
    `${PAYMOB_BASE}/api/ecommerce/orders`,
    {
      auth_token: params.authToken,
      // A subscription ships nothing. Saying so keeps Paymob from expecting
      // shipping data and from putting the order into a delivery workflow.
      delivery_needed: false,
      amount_cents: String(params.amountMinor),
      currency: params.currency,
      merchant_order_id: params.merchantOrderId,
      items: [
        {
          name: params.itemName.slice(0, 50),
          amount_cents: String(params.amountMinor),
          description: "FaunaTV Premium",
          quantity: 1,
        },
      ],
    },
    "ecommerce/orders"
  );

  if (body.id == null) {
    throw new PaymobLegacyError(
      "Paymob ecommerce/orders returned no id",
      "We could not start this payment. Please try again."
    );
  }

  return String(body.id);
}

// ====================================================================
// Step 3 — payment key
// ====================================================================

/**
 * A payment token, bound to one order, one amount and one integration.
 *
 * The binding is what makes the amount unforgeable end to end: the token the
 * browser receives can only ever be presented for the figure that was signed
 * into it here, on the server, from the tier table — so a customer who edits
 * the request body, the iframe URL or the page gets a token for the same price
 * as everyone else in their region, or no token at all.
 */
export async function createLegacyPaymentKey(params: {
  authToken: string;
  amountMinor: number;
  currency: string;
  orderId: string;
  integrationId: number;
  billing: LegacyBilling;
  country: string;
}): Promise<string> {
  const body = await paymobPost<{ token?: string }>(
    `${PAYMOB_BASE}/api/acceptance/payment_keys`,
    {
      auth_token: params.authToken,
      amount_cents: String(params.amountMinor),
      // Seconds. One hour is Paymob's own default and comfortably outlives a
      // customer who opens the iframe and goes to find their card.
      expiration: 3600,
      order_id: params.orderId,
      billing_data: billingData(params.billing, params.country),
      currency: params.currency,
      integration_id: params.integrationId,
      // Refuses a second payment against an order that is already paid. This is
      // the provider-side half of the double-charge protection; the other half
      // is `activate_payment` treating a replay as a no-op.
      lock_order_when_paid: true,
    },
    "acceptance/payment_keys"
  );

  if (!body.token) {
    throw new PaymobLegacyError(
      "Paymob payment_keys returned no token",
      "We could not start this payment. Please try again."
    );
  }

  return body.token;
}

// ====================================================================
// Card — the iframe URL
// ====================================================================

/**
 * The hosted card form for a payment token.
 *
 * `lang` renders Paymob's own form in the reader's language. Without it the
 * form defaults to English, so an Arabic reader who has been on an Arabic site
 * throughout reaches the one screen that takes their money in another
 * language — which is exactly where confidence is most expensive to lose.
 */
export function cardIframeUrl(paymentToken: string, lang: "ar" | "en" = "ar"): string {
  return (
    `${PAYMOB_BASE}/api/acceptance/iframes/${requireIframeId()}` +
    `?payment_token=${encodeURIComponent(paymentToken)}` +
    `&lang=${lang}`
  );
}

// ====================================================================
// Wallet — step 4
// ====================================================================

/**
 * Hands the payment token to a mobile wallet and returns where to send the
 * customer to approve it.
 *
 * Paymob has answered this call with the redirect under three different names
 * across account configurations, so all three are read. Throwing when none is
 * present is deliberate: a wallet payment with nowhere to send the customer has
 * not started, and the caller must fail it rather than show a success screen for
 * a charge that will never be approved.
 */
export async function payWithWallet(params: {
  paymentToken: string;
  walletNumber: string;
}): Promise<{ redirectUrl: string; transactionId: string | null }> {
  const body = await paymobPost<{
    redirect_url?: string;
    iframe_redirection_url?: string;
    redirection_url?: string;
    id?: number | string;
  }>(
    `${PAYMOB_BASE}/api/acceptance/payments/pay`,
    {
      source: {
        identifier: params.walletNumber,
        subtype: "WALLET",
      },
      payment_token: params.paymentToken,
    },
    "acceptance/payments/pay"
  );

  const redirectUrl =
    body.redirect_url ?? body.iframe_redirection_url ?? body.redirection_url ?? null;

  if (!redirectUrl) {
    throw new PaymobLegacyError(
      "Paymob payments/pay returned no redirect URL",
      "This wallet could not be reached. Please check the number, or pay by card."
    );
  }

  return { redirectUrl, transactionId: body.id != null ? String(body.id) : null };
}

// ====================================================================
// Composition
// ====================================================================

export type StartedPayment = {
  paymobOrderId: string;
  paymentToken: string;
};

/**
 * Steps 1-3, which are identical for both methods.
 *
 * Kept as one function so the card and wallet routes cannot drift apart on the
 * part that decides what is charged — the only thing they pass differently is
 * which integration id signs the token.
 */
export async function startLegacyPayment(params: {
  method: "card" | "wallet";
  amountMinor: number;
  currency: string;
  merchantOrderId: string;
  itemName: string;
  billing: LegacyBilling;
  country: string;
}): Promise<StartedPayment> {
  const integrationId = requireIntegration(params.method, params.currency);

  if (!Number.isInteger(params.amountMinor) || params.amountMinor <= 0) {
    throw new PaymobLegacyError(
      `Refusing to start a payment for amount ${params.amountMinor}`,
      "We could not start this payment. Please try again."
    );
  }

  const authToken = await paymobAuthToken();

  const paymobOrderId = await createLegacyOrder({
    authToken,
    amountMinor: params.amountMinor,
    currency: params.currency,
    merchantOrderId: params.merchantOrderId,
    itemName: params.itemName,
  });

  const paymentToken = await createLegacyPaymentKey({
    authToken,
    amountMinor: params.amountMinor,
    currency: params.currency,
    orderId: paymobOrderId,
    integrationId,
    billing: params.billing,
    country: params.country,
  });

  return { paymobOrderId, paymentToken };
}
