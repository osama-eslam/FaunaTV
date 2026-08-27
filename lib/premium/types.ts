/**
 * Row types for the premium/payment schema, mirroring
 * supabase/migrations/20260808_premium_entitlements_and_payments.sql.
 *
 * Money is an integer of minor units everywhere — cents for USD, piastres for
 * EGP. There is no `number` in this file that means "dollars". Mixing the two
 * conventions is how a $10.00 plan becomes a $0.10 charge, so the field names
 * all carry the unit.
 */

export type BillingInterval = "week" | "month" | "year";

export type PaymentStatus =
  | "pending"
  | "processing"
  | "paid"
  | "failed"
  | "cancelled"
  | "refunded"
  | "expired";

export type EntitlementSource = "purchase" | "admin_grant" | "gift" | "promotional";

export type SubscriptionPlanRow = {
  id: string;
  name_ar: string;
  name_en: string;
  description_ar: string | null;
  description_en: string | null;
  billing_interval: BillingInterval;
  interval_count: number;
  /** Canonical price in USD cents. 399 = $3.99. */
  price_usd_minor: number;
  /**
   * Optional reference ("was") price in USD cents, display only. NULL when the
   * plan is not on offer, which is the default — see
   * supabase/migrations/20260809_premium_offer_pricing.sql. A database check
   * constraint keeps it strictly above `price_usd_minor`, so a struck-through
   * figure can never be lower than the one actually charged.
   */
  compare_at_usd_minor: number | null;
  /**
   * LEGACY. Billing plan ids from the withdrawn PayPal Subscriptions
   * integration. Nothing reads this any more — PayPal payments are one-off
   * Orders whose amount travels on the order itself. Kept because the plans it
   * names still exist on the PayPal account and cannot be deleted there.
   */
  paypal_plan_id: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type PremiumSettingsRow = {
  id: boolean;
  fallback_currency: string;
  updated_at: string;
};

export type PaymentTransactionRow = {
  id: string;
  user_id: string;
  /**
   * Only 'subscription' is ever written now — the single-legend purchase is
   * withdrawn and the checkout route refuses it. 'legend' stays in the union
   * because rows created before the withdrawal are still in this table and
   * still have to be read, reconciled and refunded. Narrowing it here would
   * make historical payments unrepresentable in the type system while they
   * remain perfectly real in the database.
   */
  kind: "subscription" | "legend";
  plan_id: string | null;
  legend_id: string | null;
  status: PaymentStatus;
  amount_usd_minor: number;
  charged_amount_minor: number;
  charged_currency: string;
  fx_rate: number;
  fx_source: string | null;
  fx_fetched_at: string | null;
  paymob_intention_id: string | null;
  paymob_order_id: string | null;
  paymob_transaction_id: string | null;
  failure_reason: string | null;
  created_at: string;
  updated_at: string;
  paid_at: string | null;
};

export type UserSubscriptionRow = {
  id: string;
  user_id: string;
  plan_id: string;
  transaction_id: string | null;
  status: "active" | "expired" | "cancelled";
  started_at: string;
  expires_at: string;
  cancelled_at: string | null;
  created_at: string;
  updated_at: string;
};

export type EntitlementRow = {
  id: string;
  user_id: string;
  legend_id: string;
  source: EntitlementSource;
  transaction_id: string | null;
  granted_by: string | null;
  status: "active" | "revoked";
  expires_at: string | null;
  created_at: string;
  revoked_at: string | null;
  note: string | null;
};

/**
 * The premium decision a legend page carries into the browser.
 *
 * Lives here rather than beside the component that consumes it so the server
 * modules that *produce* it do not have to import a Client Component to name
 * their own return type.
 *
 * One field, and no price. It used to carry the cost of buying this legend
 * alone, which is no longer sold — the paywall now links to the plans page and
 * the only question left for this type to answer is whether the reader may
 * read the content.
 */
export type PremiumAccess = {
  /** Decided on the server by lib/premium/access.ts — never in the browser. */
  hasAccess: boolean;
};

/**
 * A price as it will actually be presented and charged.
 *
 * Both halves travel together deliberately. The rule the brief sets — never
 * show one currency and charge another — is easiest to keep when the display
 * string and the charge amount are produced by one function and passed around
 * as one object, rather than being computed in two places that can disagree.
 */
export type ResolvedPrice = {
  /** Canonical price, always USD cents. */
  usdMinor: number;
  /** What the customer will be charged, in the charge currency's minor unit. */
  chargedMinor: number;
  /** ISO 4217 code of the charge currency. */
  currency: string;
  /** Units of `currency` per 1 USD at the moment this was resolved. */
  rate: number;
  rateSource: string;
  rateFetchedAt: string;
  /** Preformatted for display, localised to the reader's language. */
  display: string;
  /**
   * True when the visitor's own currency could not be charged and this is the
   * fallback. The UI must say so explicitly rather than quietly swapping it.
   */
  isFallback: boolean;
  /** The currency we would have used, when isFallback is true. */
  requestedCurrency: string | null;
};
