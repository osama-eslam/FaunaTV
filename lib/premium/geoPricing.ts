import "server-only";

import { formatMoney, isPaymobSupportedCurrency, minorUnits } from "./currency";
import { getRate, visitorCountry } from "./pricing";
import {
  countryProfile,
  isPlanId,
  paymentMethodsForCountry,
  PLAN_IDS,
  PRICING_TIERS,
  tierForCountry,
  type CountryProfile,
  type PaymentMethod,
  type PlanId,
  type PricingTier,
} from "./countries";

/**
 * Turning a country into a price the customer can actually be charged.
 *
 * ------------------------------------------------------------------
 * The division of labour
 * ------------------------------------------------------------------
 * `countries.ts` is the configuration: which tier a country is in, which
 * currency to show it, which methods it may use. It is pure data and does no
 * I/O.
 *
 * This module is the arithmetic. It takes that configuration and resolves the
 * one thing the config cannot know without a network call — what the tier's USD
 * price is in the reader's currency this morning — and then answers the second
 * question the config deliberately stays out of: whether the gateway can settle
 * that currency at all.
 *
 * ------------------------------------------------------------------
 * Display currency and charge currency are two different things
 * ------------------------------------------------------------------
 * A Saudi reader is quoted SAR because that is what money means to them.
 * Paymob, an Egyptian acquirer, cannot settle SAR — so if they pay by card the
 * charge is re-denominated, `isFallback` says so, and the interface states the
 * substitution. What is never allowed is quoting one currency and silently
 * taking another.
 *
 * ------------------------------------------------------------------
 * The browser never picks a country
 * ------------------------------------------------------------------
 * The country comes from the hosting edge's geo header and nothing else. Tier 1
 * is a third of the price of tier 3, so a `country` field read out of a request
 * body would be a published discount code for anyone who opened devtools.
 * `PAYMENT_TEST_COUNTRY` exists for local work and is ignored in production.
 */

// Re-exported so existing callers keep one import, and so nothing is tempted to
// build a second country list beside this one.
export {
  isPlanId,
  PLAN_IDS,
  PRICING_TIERS,
  tierForCountry,
  countryProfile,
  paymentMethodsForCountry,
};
export type { PlanId, PricingTier, PaymentMethod, CountryProfile };

// ====================================================================
// Country detection
// ====================================================================

/**
 * The visitor's country, from the hosting edge.
 *
 * `PAYMENT_TEST_COUNTRY` fills in only when no header is present, and only
 * outside production. The `NODE_ENV` guard is the load-bearing half: without
 * it, setting that variable on the live deployment would move every customer
 * onto one tier at once.
 *
 * A real header always wins, even locally, which is what makes both cases
 * testable from one dev server — the browser gets the override, and
 * `curl -H "cf-ipcountry: US"` still exercises the international path.
 */
export async function detectCountry(): Promise<string | null> {
  const header = await visitorCountry();
  if (header) return header;

  if (process.env.NODE_ENV !== "production") {
    const override = process.env.PAYMENT_TEST_COUNTRY?.trim().toUpperCase();
    if (override && override.length === 2) return override;
  }
  return null;
}

// ====================================================================
// Price resolution
// ====================================================================

export type GeoPrice = {
  planId: PlanId;
  country: string | null;
  /** Purchasing-power band. Decides the base price and nothing else. */
  tier: PricingTier;
  /** ISO 4217 of the amount that will actually be charged. */
  currency: string;
  /** Minor units. This exact integer is what reaches Paymob's `amount_cents`. */
  amountMinor: number;
  /** The tier's base price in USD cents — the reference figure, for the ledger. */
  amountUsdMinor: number;
  /** `amountMinor / amountUsdMinor` — what ties the charge to the base price. */
  fxRate: number;
  fxSource: string;
  fxFetchedAt: string;
  /** Formatted for display, in `currency`. */
  display: string;
  /** The methods this country may use, already filtered. */
  methods: readonly PaymentMethod[];
  /**
   * True when the reader's own currency could not be settled and the charge was
   * re-denominated. The interface must say so.
   */
  isFallback: boolean;
  /** The currency we would have charged in. Null unless `isFallback`. */
  requestedCurrency: string | null;
};

/**
 * The price of one plan for one country, ready to charge.
 *
 * `lang` affects the formatted string only. Nothing else here reads anything a
 * caller could have taken from a request body.
 */
export async function resolveGeoPrice(
  planId: PlanId,
  lang: "ar" | "en",
  options: { country?: string | null } = {}
): Promise<GeoPrice> {
  const country = options.country !== undefined ? options.country : await detectCountry();
  const profile = countryProfile(country);
  const amountUsdMinor = profile.usdPrices[planId];

  /** The base price, unconverted. The honest last resort. */
  const inUsd = (): GeoPrice => ({
    planId,
    country: profile.country,
    tier: profile.tier,
    currency: "USD",
    amountMinor: amountUsdMinor,
    amountUsdMinor,
    fxRate: 1,
    fxSource: "base",
    fxFetchedAt: new Date().toISOString(),
    display: formatMoney(amountUsdMinor, "USD", lang),
    methods: profile.paymentMethods,
    isFallback: false,
    requestedCurrency: null,
  });

  // ---- Which currency can actually be charged? -------------------------
  //
  // The reader's own, when the gateway can settle it. Otherwise a substitute,
  // reported as one. Only Paymob constrains this — PayPal settles USD from
  // anywhere — but the quote has to be decided before the reader picks a
  // method, so the stricter of the two governs the headline figure.
  // Paymob is an Egyptian acquirer and settles EGP only, so a currency it
  // cannot take has to be substituted. That constraint applies **only where
  // Paymob is actually offered** — applying it everywhere was quoting EGP to
  // readers in Paris and New York who can never reach a Paymob button.
  const hasPaymob = profile.paymentMethods.some((method) => method.startsWith("paymob"));
  const fallbackCurrency = (process.env.PAYMOB_FALLBACK_CURRENCY ?? "EGP").toUpperCase();

  const chargeCurrency = hasPaymob
    ? isPaymobSupportedCurrency(profile.displayCurrency)
      ? profile.displayCurrency
      : fallbackCurrency
    : // PayPal-only: PayPal settles USD from anywhere, and USD is what the
      // tier price is already denominated in, so there is no conversion and
      // nothing to substitute.
      "USD";

  const isFallback = chargeCurrency !== profile.displayCurrency;

  if (chargeCurrency === "USD") return inUsd();

  const rate = await getRate(chargeCurrency);

  // No rate at all. The base USD figure needs no conversion and so cannot be
  // wrong; if the gateway then refuses USD the route surfaces a clear provider
  // error rather than taking a miscomputed amount.
  if (!rate) return inUsd();

  const chargedMinor = Math.max(
    1,
    Math.round(
      roundToPricePoint((amountUsdMinor / 100) * rate.rate, chargeCurrency) *
        minorUnits(chargeCurrency)
    )
  );

  return {
    planId,
    country: profile.country,
    tier: profile.tier,
    currency: chargeCurrency,
    amountMinor: chargedMinor,
    amountUsdMinor,
    fxRate: rate.rate,
    fxSource: rate.source,
    fxFetchedAt: rate.fetchedAt,
    display: formatMoney(chargedMinor, chargeCurrency, lang),
    methods: profile.paymentMethods,
    isFallback,
    requestedCurrency: isFallback ? profile.displayCurrency : null,
  };
}

/**
 * Rounds a converted amount to a price point a human would recognise.
 *
 * A raw conversion of $3 produces something like 147.8331 EGP, and showing that
 * reads as a bug. Rounding is always up to the next sensible step so the
 * merchant is never short-changed by the rounding itself, and the step scales
 * with magnitude so 150 EGP and 4,850 JPY both land somewhere clean.
 *
 * Zero-decimal currencies (JPY) round to whole units and three-decimal ones
 * (KWD) keep their precision, because `minorUnits()` — not a hard-coded 100 —
 * decides what a sub-unit is.
 */
function roundToPricePoint(amountMajor: number, currency: string): number {
  const units = minorUnits(currency);

  // Small amounts keep their sub-units: at $1.29 the cents carry real
  // information, and rounding up to $2 would be a 55% price rise.
  if (amountMajor < 10) return Math.ceil(amountMajor * units) / units;

  const step = amountMajor < 100 ? 1 : amountMajor < 1000 ? 5 : 50;
  return Math.ceil(amountMajor / step) * step;
}

/**
 * Every plan for the visitor's country, in the order they should be shown.
 *
 * The country is resolved once and passed down, so two cards can never disagree
 * about where the reader is.
 */
export async function resolveGeoPriceList(lang: "ar" | "en"): Promise<GeoPrice[]> {
  const country = await detectCountry();
  return await Promise.all(
    PLAN_IDS.map((planId) => resolveGeoPrice(planId, lang, { country }))
  );
}

/** The visitor's full country profile, for callers that need more than a price. */
export async function visitorProfile(): Promise<CountryProfile> {
  return countryProfile(await detectCountry());
}
