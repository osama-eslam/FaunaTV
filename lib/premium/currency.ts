/**
 * Currency metadata and country → currency resolution.
 *
 * Two things here are easy to get wrong and expensive when you do.
 *
 * **Minor-unit exponents are not always 2.** JPY and KRW have none; KWD, BHD
 * and OMR have three. Assuming 100 everywhere charges a Kuwaiti customer a
 * tenth of the intended amount and a Japanese customer a hundred times it.
 * `minorUnits()` is the only place that decision is made.
 *
 * **Paymob support is per merchant account, not per currency.** An Egyptian
 * account is provisioned for EGP; it will reject an intention denominated in
 * anything else. `PAYMOB_SUPPORTED_CURRENCIES` is therefore a statement about
 * *this* account, and is checked before every intention is created.
 */

/** ISO 4217 codes whose minor unit is not 1/100. */
const EXPONENT_OVERRIDES: Record<string, number> = {
  // Zero-decimal
  BIF: 0, CLP: 0, DJF: 0, GNF: 0, ISK: 0, JPY: 0, KMF: 0, KRW: 0,
  PYG: 0, RWF: 0, UGX: 0, UYI: 0, VND: 0, VUV: 0, XAF: 0, XOF: 0, XPF: 0,
  // Three-decimal
  BHD: 3, IQD: 3, JOD: 3, KWD: 3, LYD: 3, OMR: 3, TND: 3,
};

/** Number of minor units in one major unit of `currency`. */
export function minorUnits(currency: string): number {
  return 10 ** (EXPONENT_OVERRIDES[currency.toUpperCase()] ?? 2);
}

/**
 * Currencies this Paymob merchant account can actually be charged in.
 *
 * The configured keys are `egy_*`, an Egyptian account, which settles in EGP.
 * Kept as a list rather than a single constant because Paymob accounts in
 * other markets support other currencies, and switching to production should
 * be a change here plus new keys — not a redesign.
 *
 * Overridable by env so a differently-provisioned account does not require a
 * code change: PAYMOB_SUPPORTED_CURRENCIES="EGP,USD,AED".
 */
export function paymobSupportedCurrencies(): string[] {
  const configured = process.env.PAYMOB_SUPPORTED_CURRENCIES;
  if (configured) {
    return configured
      .split(",")
      .map((c) => c.trim().toUpperCase())
      .filter(Boolean);
  }
  return ["EGP"];
}

export function isPaymobSupportedCurrency(currency: string): boolean {
  return paymobSupportedCurrencies().includes(currency.toUpperCase());
}

/**
 * The currency Paymob checkout falls back to when the visitor's local currency
 * cannot be charged. Read from premium_settings in the database; this is only
 * the last-resort default if that read fails.
 */
export const DEFAULT_FALLBACK_CURRENCY = "EGP";

/**
 * ISO 3166-1 alpha-2 → ISO 4217. Covers the markets this archive actually
 * draws traffic from (the Arab world, plus the major English-speaking and
 * European markets) rather than attempting every country on earth — an
 * unmapped country simply falls back, which is a correct outcome, not a bug.
 */
const COUNTRY_CURRENCY: Record<string, string> = {
  // Arab world
  EG: "EGP", SA: "SAR", AE: "AED", KW: "KWD", QA: "QAR", BH: "BHD",
  OM: "OMR", JO: "JOD", LB: "LBP", IQ: "IQD", MA: "MAD", DZ: "DZD",
  TN: "TND", LY: "LYD", SD: "SDG", YE: "YER", SY: "SYP", PS: "ILS",
  // Europe (euro area)
  DE: "EUR", FR: "EUR", IT: "EUR", ES: "EUR", NL: "EUR", BE: "EUR",
  AT: "EUR", IE: "EUR", PT: "EUR", FI: "EUR", GR: "EUR", SK: "EUR",
  // Europe (other)
  GB: "GBP", CH: "CHF", SE: "SEK", NO: "NOK", DK: "DKK", PL: "PLN",
  CZ: "CZK", HU: "HUF", RO: "RON", TR: "TRY", RU: "RUB", UA: "UAH",
  // Americas
  US: "USD", CA: "CAD", MX: "MXN", BR: "BRL", AR: "ARS", CL: "CLP", CO: "COP",
  // Asia-Pacific
  AU: "AUD", NZ: "NZD", JP: "JPY", KR: "KRW", CN: "CNY", HK: "HKD",
  SG: "SGD", MY: "MYR", ID: "IDR", TH: "THB", PH: "PHP", VN: "VND",
  IN: "INR", PK: "PKR", BD: "BDT",
  // Africa
  ZA: "ZAR", NG: "NGN", KE: "KES", GH: "GHS", TZ: "TZS", UG: "UGX", ET: "ETB",
};

/** The local currency for an ISO country code, or null when unmapped. */
export function currencyForCountry(country: string | null | undefined): string | null {
  if (!country) return null;
  return COUNTRY_CURRENCY[country.trim().toUpperCase()] ?? null;
}

/**
 * Formats a minor-unit amount for display.
 *
 * `Intl.NumberFormat` with `style: "currency"` places the symbol, the grouping
 * and the decimal count correctly for the locale — including putting the
 * symbol on the right and using Arabic-Indic digits under `ar-EG`, which is
 * what an Arabic reader expects and what hand-built string concatenation gets
 * wrong.
 */
export function formatMoney(minor: number, currency: string, lang: "ar" | "en"): string {
  const major = minor / minorUnits(currency);
  try {
    return new Intl.NumberFormat(lang === "ar" ? "ar-EG" : "en-US", {
      style: "currency",
      currency: currency.toUpperCase(),
      // Whole amounts read better without trailing zeros on large local
      // figures (4,999 EGP, not 4,999.00 EGP), but sub-unit precision still
      // matters for USD 3.99.
      minimumFractionDigits: Number.isInteger(major) ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(major);
  } catch {
    // Unknown ISO code — Intl throws rather than degrading. Better a plain
    // "1234.00 XYZ" than a crashed pricing page.
    return `${major.toFixed(2)} ${currency.toUpperCase()}`;
  }
}
