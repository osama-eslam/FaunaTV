/**
 * The single place that knows anything about countries.
 *
 * ------------------------------------------------------------------
 * Why this file exists
 * ------------------------------------------------------------------
 * Country rules had accumulated in three modules that did not know about each
 * other: `gateways.ts` kept an Arab-world list to decide which gateways to
 * offer, `geoPricing.ts` tested `=== "EG"` in two places to decide both price
 * and payment method, and `currency.ts` kept its own country→currency map.
 * Adding a country meant remembering all three, and moving one between tiers
 * meant reading all three to find out what would move with it.
 *
 * Everything about *what a country gets* now resolves here, and the modules
 * above consume it. There is exactly one list per question, and each list is a
 * plain `Set` at the top of the file so that changing a country's tier is a
 * one-line edit with no code to read.
 *
 * ------------------------------------------------------------------
 * Deliberately NOT here
 * ------------------------------------------------------------------
 * **Detection.** Reading the geo header is `visitorCountry()` in `pricing.ts`,
 * because that is a request concern and this file is a lookup table — it takes
 * a country code and answers questions about it, with no I/O and no `headers()`
 * call, which is what makes it trivially testable.
 *
 * **Conversion.** Turning a USD tier price into a local amount needs a live
 * exchange rate, so it stays in `geoPricing.ts` next to the rate cache. This
 * file decides *which* currency and *which* USD figure; that one does the
 * arithmetic.
 *
 * **Provider limits.** Whether Paymob can settle SAR is a fact about the
 * merchant account, not about Saudi Arabia. It lives in `currency.ts` and is
 * applied in the payment layer — see the display/charge distinction below.
 *
 * This file has no `server-only` marker on purpose: it is pure data and pure
 * functions, holds no secret, and the client bundle is welcome to it if a
 * component ever needs to render a tier label.
 */

import { currencyForCountry } from "./currency";

// ====================================================================
// Vocabulary
// ====================================================================

export type PlanId = "weekly" | "monthly";

/** Purchasing-power band. Decides price, and nothing else. */
export type PricingTier = "tier_1" | "tier_2" | "tier_3";

/**
 * Payment-rule band. Decides which methods appear, and nothing else.
 *
 * Kept separate from `PricingTier` because the two genuinely disagree: Saudi
 * Arabia and France share a price band but not a payment band, and Egypt shares
 * a price band with Algeria but not a payment band. Collapsing them into one
 * enum is the mistake that made the old code need `=== "EG"` in four places.
 */
export type PaymentRegion = "egypt" | "middle_east" | "international";

/**
 * A concrete way to pay. `paymob_card` and `paymob_wallet` are separate because
 * a Middle Eastern customer outside Egypt gets the first and not the second.
 */
export type PaymentMethod = "paymob_card" | "paymob_wallet" | "paypal";

/** The gateway a method belongs to, for code that only cares about that. */
export type Gateway = "paymob" | "paypal";

export const PLAN_IDS: readonly PlanId[] = ["weekly", "monthly"] as const;

export function isPlanId(value: unknown): value is PlanId {
  return typeof value === "string" && (PLAN_IDS as readonly string[]).includes(value);
}

// ====================================================================
// 1 — The price list
// ====================================================================

/**
 * Base prices in **USD cents**, per tier.
 *
 * Cents rather than dollars because every downstream consumer — Paymob's
 * `amount_cents`, PayPal's `value`, `payment_transactions.amount_usd_minor` —
 * wants an integer of minor units, and a `number` that means "dollars" is how a
 * $3.00 plan becomes a $0.03 charge.
 *
 * These are *reference* prices. What a customer is quoted is this figure
 * converted into their own currency; what they are charged may be a third
 * currency again if the gateway cannot settle theirs. See `geoPricing.ts`.
 *
 * Changing what the world pays is changing these six numbers.
 */
export const PRICING_TIERS: Record<PricingTier, Record<PlanId, number>> = {
  tier_1: { weekly: 100, monthly: 300 }, //  $1 /  $3
  tier_2: { weekly: 300, monthly: 900 }, //  $3 /  $9
  tier_3: { weekly: 200, monthly: 900 }, //  $2 /  $9
};

// ====================================================================
// 2 — Which countries are in the Middle East
// ====================================================================

/**
 * The Middle East, for payment purposes.
 *
 * This is a **business** definition, not a geographic or political one: it is
 * the set of countries where offering Paymob makes sense. That is why Turkey
 * and Iran are absent and why the North African Arab states are present.
 *
 * Egypt is in this set. It is also handled separately for payment methods —
 * being in the Middle East is what makes Paymob available at all, and Egypt is
 * the one member that additionally has wallets.
 */
const MIDDLE_EAST = new Set([
  "EG", // Egypt
  "SA", // Saudi Arabia
  "AE", // United Arab Emirates
  "KW", // Kuwait
  "QA", // Qatar
  "BH", // Bahrain
  "OM", // Oman
  "YE", // Yemen
  "JO", // Jordan
  "LB", // Lebanon
  "SY", // Syria
  "IQ", // Iraq
  "PS", // Palestine
  "SD", // Sudan
  "LY", // Libya
  "TN", // Tunisia
  "DZ", // Algeria
  "MA", // Morocco
  "MR", // Mauritania
  "SO", // Somalia
  "DJ", // Djibouti
  "KM", // Comoros
]);

// ====================================================================
// 3 — Which tier each country falls in
// ====================================================================

/**
 * Tier 1 — lower purchasing power.
 *
 * Deliberately broad. Putting a country here that could have paid more costs
 * some revenue; leaving one out that could not costs every subscription from
 * that country. Those are not symmetric, so the list errs towards inclusion.
 */
const TIER_1_COUNTRIES = new Set([
  // Middle East and North Africa
  "EG", "DZ", "SY", "LB", "YE", "IQ", "JO", "PS", "SD", "LY", "TN", "MA",
  "MR", "SO", "DJ", "KM",
  // Sub-Saharan Africa
  "NG", "KE", "GH", "TZ", "UG", "ET", "ZA", "SN", "CM", "CI", "ZM", "ZW",
  "RW", "MZ", "AO", "BF", "ML", "NE", "TD", "MW", "BJ", "GN", "TG", "NA",
  "BW", "GA", "CG", "CD", "MG",
  // South and Central Asia
  "PK", "BD", "IN", "LK", "NP", "AF", "UZ", "KZ", "KG", "TJ", "TM", "AZ",
  "AM", "GE", "MN",
  // South-East Asia
  "ID", "PH", "VN", "TH", "MY", "MM", "KH", "LA",
  // Eastern Europe and the Balkans
  "TR", "UA", "MD", "AL", "MK", "BA", "RS", "ME", "XK", "BY", "RU", "BG", "RO",
  // Latin America and the Caribbean
  "BO", "PY", "PE", "EC", "CO", "VE", "GT", "HN", "SV", "NI", "DO", "CU",
  "HT", "JM", "BR", "MX", "AR",
]);

/**
 * Tier 3 — very high purchasing power.
 *
 * Kept short on purpose, and the boundary is drawn where the brief drew it:
 * France was named as tier 2 and the United States as tier 3, so the line sits
 * between them rather than around "wealthy countries" generally. Roughly, this
 * is income per head above about $60,000 — which is why the Netherlands and
 * Ireland are here and Germany, the UK and Japan are not.
 *
 * If that boundary is wrong for the business, this Set is the only thing to
 * edit.
 */
const TIER_3_COUNTRIES = new Set([
  "US", // United States
  "CH", // Switzerland
  "NO", // Norway
  "LU", // Luxembourg
  "IE", // Ireland
  "IS", // Iceland
  "DK", // Denmark
  "NL", // Netherlands
  "SG", // Singapore
  "AU", // Australia
  "CA", // Canada
  "LI", // Liechtenstein
  "MC", // Monaco
  // The Gulf states are deliberately absent. Qatar and the UAE have income per
  // head well inside this band, but the brief named the UAE alongside Saudi
  // Arabia as tier 2, and splitting the Gulf so that neighbours a customer
  // compares notes with pay different prices is worse than leaving money on
  // the table. Move them here together, or not at all.
]);

/**
 * The tier for a country.
 *
 * **Tier 2 is the default**, and that is the deliberate part. An unknown
 * country — no geo header, a proxy that strips it, a code not in any list —
 * lands in the middle band. It is neither the cheapest, which would be a
 * discount handed to anyone whose header happened to be missing, nor the
 * dearest, which would punish a real customer for our own inability to place
 * them.
 *
 * Tier 1 is checked before tier 3 so that a country appearing in both lists by
 * mistake resolves to the cheaper one. A duplicate is a bug either way, but
 * over-charging is the worse of the two failures.
 */
export function tierForCountry(country: string | null | undefined): PricingTier {
  const code = normalise(country);
  if (!code) return "tier_2";
  if (TIER_1_COUNTRIES.has(code)) return "tier_1";
  if (TIER_3_COUNTRIES.has(code)) return "tier_3";
  return "tier_2";
}

// ====================================================================
// 4 — Payment rules
// ====================================================================

export function isEgypt(country: string | null | undefined): boolean {
  return normalise(country) === "EG";
}

export function isMiddleEast(country: string | null | undefined): boolean {
  const code = normalise(country);
  return code ? MIDDLE_EAST.has(code) : false;
}

/** Which of the three payment bands a country belongs to. */
export function paymentRegionForCountry(country: string | null | undefined): PaymentRegion {
  if (isEgypt(country)) return "egypt";
  if (isMiddleEast(country)) return "middle_east";
  return "international";
}

/**
 * The methods a country may be offered, in the order they should be shown.
 *
 * The whole payment rule, in one place:
 *
 *   Egypt            Paymob cards and wallets, plus PayPal
 *   Middle East      Paymob cards, plus PayPal
 *   everywhere else  PayPal only
 *
 * Two things are worth stating because they were previously implicit.
 *
 * **Wallets are Egypt-only.** Vodafone Cash and its peers settle against
 * Egyptian mobile numbers through an Egyptian wallet integration; there is
 * nothing a Saudi customer could type into that field that would work.
 *
 * **Paymob is never offered outside the Middle East.** It is an Egyptian
 * acquirer that rejects a foreign card outright, so the button would not merely
 * be unhelpful in Paris — it would fail.
 */
/**
 * Paymob card acceptance, switched off.
 *
 * The Visa/Mastercard rail through Paymob is not clearing at the acquirer —
 * every card attempt is declined with "Invalid credentials" from MIGS, which
 * is a bank-side provisioning problem and not something this code can fix.
 * Offering a button that always fails is worse than offering none.
 *
 * So the method is withheld here, and **nowhere else changes**:
 * `/api/pay/card`, the iframe modal, the webhook and the whole legacy client
 * are untouched and still tested. Re-enabling is flipping this one constant
 * back to true once Paymob confirms the MIGS credentials are live.
 *
 * Wallets are unaffected — they run on a different rail (UIG) and work.
 */
const PAYMOB_CARD_ENABLED = false;

export function paymentMethodsForCountry(
  country: string | null | undefined
): readonly PaymentMethod[] {
  const card: readonly PaymentMethod[] = PAYMOB_CARD_ENABLED ? ["paymob_card"] : [];

  switch (paymentRegionForCountry(country)) {
    case "egypt":
      // The only market with a local rail that works: the Paymob wallets
      // (Vodafone Cash and its peers), plus PayPal.
      return [...card, "paymob_wallet", "paypal"];
    case "middle_east":
      // With Paymob cards down there is nothing local left to offer here,
      // so the Middle East outside Egypt gets what everyone else gets. The
      // branch is kept rather than merged: it is the line that comes back
      // to life the moment PAYMOB_CARD_ENABLED flips.
      return [...card, "paypal"];
    default:
      return ["paypal"];
  }
}

/** The gateways behind those methods, de-duplicated and order-preserving. */
export function gatewaysForCountry(country: string | null | undefined): Gateway[] {
  const gateways: Gateway[] = [];
  for (const method of paymentMethodsForCountry(country)) {
    const gateway: Gateway = method === "paypal" ? "paypal" : "paymob";
    if (!gateways.includes(gateway)) gateways.push(gateway);
  }
  return gateways;
}

// ====================================================================
// 5 — Everything about a country, in one object
// ====================================================================

export type CountryProfile = {
  /** ISO 3166-1 alpha-2, or null when the visitor could not be placed. */
  country: string | null;
  region: PaymentRegion;
  tier: PricingTier;
  /**
   * What the reader should see prices in.
   *
   * **Not necessarily what they are charged in.** A gateway that cannot settle
   * this currency is handled in the payment layer, which substitutes a
   * settleable one and reports that it did so — the interface then states the
   * substitution rather than quietly showing one currency and taking another.
   */
  displayCurrency: string;
  paymentMethods: readonly PaymentMethod[];
  gateways: Gateway[];
  /** Base USD prices for this country's tier, in cents. */
  usdPrices: Record<PlanId, number>;
};

/**
 * The one call the rest of the application makes.
 *
 * Everything a country determines, resolved together, so no caller has to
 * remember that tier and payment region are different questions or that the
 * display currency is not the charge currency.
 */
export function countryProfile(country: string | null | undefined): CountryProfile {
  const code = normalise(country);
  const tier = tierForCountry(code);

  return {
    country: code,
    region: paymentRegionForCountry(code),
    tier,
    // Falls back to USD rather than to a guess: an unmapped country has no
    // local currency we can name, and USD is the currency the tier prices are
    // already denominated in — so it is no conversion at all, not a default.
    displayCurrency: currencyForCountry(code) ?? "USD",
    paymentMethods: paymentMethodsForCountry(code),
    gateways: gatewaysForCountry(code),
    usdPrices: PRICING_TIERS[tier],
  };
}

/** Trims and upper-cases, and treats anything that is not a country code as absent. */
function normalise(country: string | null | undefined): string | null {
  const code = country?.trim().toUpperCase();
  return code && code.length === 2 ? code : null;
}
