import "server-only";

import {
  currencyForCountry,
  formatMoney,
  isPaymobSupportedCurrency,
  minorUnits,
} from "./currency";
import { getRate, visitorCountry } from "./pricing";

/**
 * Region-tiered pricing, and which payment methods each region may be offered.
 *
 * ------------------------------------------------------------------
 * How this differs from `pricing.ts`, and why both exist
 * ------------------------------------------------------------------
 * `resolvePrice()` takes one canonical USD figure and *converts* it into the
 * visitor's currency at a live rate. That is the right model for a single
 * worldwide price list, and it is what the hosted `/api/premium/checkout` flow
 * uses.
 *
 * This module answers a different question, because the price list is not one
 * list. It resolves in three steps:
 *
 *   1. **Egypt is a published tier.** 20 / 80 EGP, written down here, and never
 *      converted from anything — 20 EGP is roughly $0.40, not $1, so deriving
 *      it from the international price at any exchange rate would be wrong by
 *      more than a factor of two. No FX touches this path.
 *
 *   2. **Everywhere else is converted into the visitor's own currency**, from
 *      the international list price ($1 / $3), at a cached live rate and
 *      rounded to a recognisable price point. A Saudi reader is quoted SAR and
 *      a German reader EUR; only a country with no mapped currency stays in
 *      USD, which is the list currency and therefore no conversion at all.
 *
 *   3. **A currency the merchant account cannot settle is substituted**, and
 *      the substitution is reported so the interface can say so. Showing one
 *      currency and charging another is the one outcome forbidden outright.
 *
 * ------------------------------------------------------------------
 * The browser never picks a region
 * ------------------------------------------------------------------
 * The region comes from the hosting edge's geo header and nothing else. This
 * is not incidental: the Egyptian tier is the cheaper of the two, so a
 * `country` field read out of a request body would be a published discount
 * code for anyone who opened devtools. `PAYMENT_TEST_COUNTRY` exists for local
 * work and is ignored outright in production.
 */

export type PlanId = "weekly" | "monthly";
export type PaymentMethod = "card" | "wallet";
export type Region = "EG" | "INTL";

export const PLAN_IDS: readonly PlanId[] = ["weekly", "monthly"] as const;

export function isPlanId(value: unknown): value is PlanId {
  return typeof value === "string" && (PLAN_IDS as readonly string[]).includes(value);
}

// ====================================================================
// The published price list
// ====================================================================

/**
 * Amounts are in **minor units** — piastres for EGP, cents for USD — because
 * that is what Paymob's `amount_cents` field takes and because it is the only
 * representation with no rounding in it. There is no number in this file that
 * means "pounds" or "dollars".
 *
 *   Egypt          20 EGP / week      80 EGP / month
 *   International  $1     / week      $3     / month
 */
const TIERS: Record<Region, { currency: string; prices: Record<PlanId, number> }> = {
  EG: {
    currency: "EGP",
    prices: { weekly: 2000, monthly: 8000 },
  },
  INTL: {
    currency: "USD",
    prices: { weekly: 100, monthly: 300 },
  },
};

/**
 * The canonical USD price of each plan, for the ledger.
 *
 * `payment_transactions.amount_usd_minor` is the column that lets two charges
 * in two currencies be compared later, so it must mean the same thing for both
 * tiers: the international list price of what was sold. The Egyptian customer's
 * *charge* is 2000 EGP; the thing they bought still lists at $1, and the row's
 * `fx_rate` is what connects the two. Writing the converted EGP figure here
 * instead would make every Egyptian sale look like a $20 one.
 */
const USD_LIST_PRICE: Record<PlanId, number> = TIERS.INTL.prices;

/**
 * Which methods a region may be offered.
 *
 * The strict rule this whole module exists to enforce: **mobile wallets are
 * Egypt-only**. Vodafone Cash, Etisalat Cash, Orange Money and the rest settle
 * against Egyptian mobile numbers through an Egyptian wallet integration; there
 * is nothing a US customer could enter into that field that would work, so
 * offering it to them is at best a dead end and at worst an invitation to type
 * a phone number into a payment form that will decline it.
 *
 * Enforced in three places on purpose, because the UI is the weakest of them:
 *   1. here, so `/api/pay/pricing` never *lists* wallet outside Egypt;
 *   2. in `/api/pay/wallet`, which refuses a non-Egyptian caller with 403;
 *   3. by Paymob itself, which will not accept the wallet integration for a
 *      non-EGP order.
 *
 * Apple Pay and Google Pay are the intended international additions. When their
 * integrations exist they go here, gated the same way.
 */
const METHODS: Record<Region, readonly PaymentMethod[]> = {
  EG: ["card", "wallet"],
  INTL: ["card"],
};

// ====================================================================
// Region detection
// ====================================================================

/**
 * The visitor's country, from the hosting edge.
 *
 * `PAYMENT_TEST_COUNTRY` overrides it outside production only. The
 * `NODE_ENV === "production"` guard is the important half: without it, setting
 * that variable on the live deployment would silently move every customer onto
 * one tier.
 */
export async function detectCountry(): Promise<string | null> {
  // A real geo header always wins, even in development. That ordering is what
  // makes both regions testable locally: `PAYMENT_TEST_COUNTRY=EG` sets the
  // default a browser on localhost gets (it sends no geo header at all), while
  // `curl -H "x-vercel-ip-country: US"` still exercises the international tier
  // without touching the environment file.
  const header = await visitorCountry();
  if (header) return header;

  if (process.env.NODE_ENV !== "production") {
    const override = process.env.PAYMENT_TEST_COUNTRY?.trim().toUpperCase();
    if (override && override.length === 2) return override;
  }
  return null;
}

/**
 * Region for a country code.
 *
 * Everything that is not Egypt is international — including an *unknown*
 * country, which is the case worth being deliberate about. Off-platform, or
 * behind a proxy that strips the geo header, there is no country at all, and
 * the safe default is the international tier: quoting the higher price to
 * someone whose location we cannot establish is a recoverable annoyance,
 * whereas defaulting to the cheaper tier would hand it to every visitor whose
 * header happened to be missing.
 */
export function regionForCountry(country: string | null | undefined): Region {
  return country?.trim().toUpperCase() === "EG" ? "EG" : "INTL";
}

/** True when a mobile wallet may be offered to this region. */
export function allowsWallet(region: Region): boolean {
  return METHODS[region].includes("wallet");
}

// ====================================================================
// Price resolution
// ====================================================================

export type GeoPrice = {
  planId: PlanId;
  country: string | null;
  region: Region;
  /** ISO 4217 of the amount that will actually be charged. */
  currency: string;
  /** Minor units. This exact integer is what reaches Paymob's `amount_cents`. */
  amountMinor: number;
  /** The international list price in USD cents, for the ledger. */
  amountUsdMinor: number;
  /** `amountMinor / amountUsdMinor` — what ties the charge to the list price. */
  fxRate: number;
  fxSource: string;
  fxFetchedAt: string;
  /** Formatted for display. The figure shown is the figure charged. */
  display: string;
  /** Methods this region may use, already filtered. */
  methods: readonly PaymentMethod[];
  /**
   * True when the tier's own currency could not be settled by this Paymob
   * account and the charge was re-denominated. The UI must say so — the rule
   * against showing one currency and charging another applies here too.
   */
  isFallback: boolean;
  /** The tier currency we would have used. Null unless `isFallback`. */
  requestedCurrency: string | null;
};

/**
 * The price for one plan, in one region, ready to charge.
 *
 * `lang` affects the formatted string only. Nothing else in this function reads
 * anything a caller could have taken from a request body.
 */
export async function resolveGeoPrice(
  planId: PlanId,
  lang: "ar" | "en",
  options: { country?: string | null } = {}
): Promise<GeoPrice> {
  const country = options.country !== undefined ? options.country : await detectCountry();
  const region = regionForCountry(country);
  const tier = TIERS[region];

  const amountUsdMinor = USD_LIST_PRICE[planId];
  const listMinor = tier.prices[planId];

  // ---- The visitor's own currency -------------------------------------
  //
  // Egypt is a published tier and is never converted — 20 EGP is not $1 at
  // any rate. Everywhere else the international list price is converted into
  // whatever the visitor's country actually spends, so a Saudi reader sees
  // SAR and a German reader sees EUR rather than both being quoted dollars.
  //
  // An unmapped country falls through to USD, which is correct rather than
  // degraded: the international tier is denominated in USD, so that is the
  // price with no conversion applied at all.
  const localCurrency =
    region === "EG" ? tier.currency : currencyForCountry(country) ?? tier.currency;

  // ---- Can this merchant account settle the tier's currency? ----------
  //
  // An `egy_*` Paymob account is provisioned for EGP and will reject a USD
  // order outright. Rather than let that surface as an opaque provider error
  // at step 2, the substitution is made here, before a figure is quoted — so
  // the amount on screen is always the amount on the statement.
  /** The tier's own published figure, unconverted. */
  const asListed = (): GeoPrice => ({
    planId,
    country,
    region,
    currency: tier.currency,
    amountMinor: listMinor,
    amountUsdMinor,
    // Both tiers are published figures, so the "rate" is simply the ratio
    // between the charge and the list price. Exact, and auditable later.
    fxRate: listMinor / amountUsdMinor,
    fxSource: "tier",
    fxFetchedAt: new Date().toISOString(),
    display: formatMoney(listMinor, tier.currency, lang),
    methods: METHODS[region],
    isFallback: false,
    requestedCurrency: null,
  });

  // A published tier in a currency this account can settle: charge it verbatim.
  if (localCurrency === tier.currency && isPaymobSupportedCurrency(tier.currency)) {
    return asListed();
  }

  // ---- Convert into the currency that will actually be charged ---------
  //
  // Two different situations land here, and they are kept distinct because
  // only one of them is a degradation:
  //
  //   * the visitor's own currency, which is the *intended* outcome for every
  //     country outside Egypt that does not spend dollars;
  //   * a substitute currency, when Paymob cannot settle theirs — a genuine
  //     fallback, and the UI is told to say so.
  //
  // The order matters: their own currency is tried first, and only a merchant
  // account that cannot take it pushes the charge onto the fallback.
  const fallbackCurrency = (process.env.PAYMOB_FALLBACK_CURRENCY ?? "EGP").toUpperCase();

  const chargeCurrency = isPaymobSupportedCurrency(localCurrency)
    ? localCurrency
    : fallbackCurrency;
  const isFallback = chargeCurrency !== localCurrency;

  // Egypt never reaches this branch, so the base is always the USD list price.
  const rate = await getRate(chargeCurrency);

  // No rate for the charge currency at all. Quoting the tier's own figure is
  // the only honest option left: it needs no conversion and so cannot be
  // wrong, and if Paymob rejects the currency the route surfaces a clear
  // provider error rather than taking an amount nobody computed correctly.
  if (!rate) return asListed();

  const chargedMinor = Math.max(
    1,
    Math.round(roundToPricePoint((amountUsdMinor / 100) * rate.rate, chargeCurrency) *
      minorUnits(chargeCurrency))
  );

  return {
    planId,
    country,
    region,
    currency: chargeCurrency,
    amountMinor: chargedMinor,
    amountUsdMinor,
    fxRate: rate.rate,
    fxSource: rate.source,
    fxFetchedAt: rate.fetchedAt,
    display: formatMoney(chargedMinor, chargeCurrency, lang),
    methods: METHODS[region],
    isFallback,
    // Only meaningful as "what we would have charged you in" — null whenever
    // the visitor is getting their own currency, which is the normal case.
    requestedCurrency: isFallback ? localCurrency : null,
  };
}

/**
 * Rounds a converted amount to a price point a human would recognise.
 *
 * A raw conversion of $3 produces something like 147.8331 EGP, and showing
 * that reads as a bug. Rounding is always *up* to the next sensible step so
 * the merchant is never short-changed by the rounding itself, and the step
 * scales with magnitude so 150 EGP and 4,850 JPY both land somewhere clean.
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

/** Both plans for the visitor's region, in the order they should be shown. */
export async function resolveGeoPriceList(lang: "ar" | "en"): Promise<GeoPrice[]> {
  const country = await detectCountry();
  // `country` is resolved once and passed down, so two cards can never
  // disagree about where the visitor is.
  return await Promise.all(
    PLAN_IDS.map((planId) => resolveGeoPrice(planId, lang, { country }))
  );
}
