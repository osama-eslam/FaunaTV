import "server-only";

import { formatMoney, isPaymobSupportedCurrency, minorUnits } from "./currency";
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
 * This module answers a different question. Egypt is not priced by converting
 * the international price — 20 EGP is roughly $0.40, not $1 — it is a
 * deliberately separate, market-rate tier. So the amounts here are **published
 * figures per region, not conversions**, and no exchange rate touches them.
 * FX appears in exactly one place below, as a fallback, and is flagged as such.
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

  if (isPaymobSupportedCurrency(tier.currency)) return asListed();

  // ---- Fallback: convert the list price into a settleable currency -----
  //
  // Only reachable for the international tier on an EGP-only account. This is
  // the one place a live exchange rate enters this module, and it is a
  // degraded path, not the design: the correct fix is enabling USD on the
  // Paymob account, or setting PAYMOB_SUPPORTED_CURRENCIES to match what it
  // really supports.
  const fallbackCurrency = (
    process.env.PAYMOB_FALLBACK_CURRENCY ?? "EGP"
  ).toUpperCase();

  const rate = await getRate(fallbackCurrency);
  const units = minorUnits(fallbackCurrency);

  // No rate available at all. Charging the Egyptian tier figure would be
  // wrong (it is a different, cheaper product tier), so the honest fallback is
  // the international tier's own currency — and if Paymob rejects it, the
  // route surfaces a clear provider error rather than taking the wrong money.
  if (!rate) return asListed();

  // Rounded *up* to a whole major unit: a converted price is a quoted price,
  // and "EGP 48.73" reads as a bug where "EGP 49" reads as the charge it is.
  // Up rather than nearest so the rounding itself never undercuts the tier.
  const convertedMajor = Math.ceil((amountUsdMinor / 100) * rate.rate);
  const chargedMinor = Math.max(1, convertedMajor * units);

  return {
    planId,
    country,
    region,
    currency: fallbackCurrency,
    amountMinor: chargedMinor,
    amountUsdMinor,
    fxRate: rate.rate,
    fxSource: rate.source,
    fxFetchedAt: rate.fetchedAt,
    display: formatMoney(chargedMinor, fallbackCurrency, lang),
    methods: METHODS[region],
    isFallback: true,
    requestedCurrency: tier.currency,
  };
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
