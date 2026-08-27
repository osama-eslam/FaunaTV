import "server-only";

import { detectCountry } from "./geoPricing";

/**
 * Which payment gateways a visitor may be offered.
 *
 * ------------------------------------------------------------------
 * The rule
 * ------------------------------------------------------------------
 *   Arab world  ->  Paymob **and** PayPal
 *   Everywhere  ->  PayPal only
 *
 * Paymob is an Egyptian acquirer: its integrations settle EGP, its wallets bind
 * to Egyptian mobile numbers, and — proven against the live account — it
 * rejects a non-EGP charge outright. Offering it to a customer in France is
 * offering a button that cannot work. PayPal is the reverse: it settles
 * worldwide in USD and takes cards directly, without the payer needing a PayPal
 * account.
 *
 * The Arab-world list gets both, because there the local rails are genuinely
 * better for the customer — a Vodafone Cash wallet or a Meeza card is not
 * something PayPal can serve.
 *
 * ------------------------------------------------------------------
 * The browser never chooses
 * ------------------------------------------------------------------
 * The country comes from `detectCountry()`, which reads the edge geo header —
 * `cf-ipcountry` first, because this site sits behind Cloudflare and Vercel's
 * own header reports the proxying datacentre rather than the visitor. Nothing
 * here reads the request body. That matters for the same reason it matters in
 * `geoPricing`: gateway choice and price tier are decided by the same signal,
 * and a browser that could name its own country could name its own price.
 */

export type Gateway = "paymob" | "paypal";

/**
 * ISO 3166-1 alpha-2 for the Arab League, plus the Gulf and Levant markets this
 * archive actually draws traffic from.
 *
 * Deliberately explicit rather than derived from the currency map in
 * `currency.ts`: that map answers "what does this country spend?", which is a
 * different question with a different right answer. Iran and Turkey are not on
 * this list despite being neighbours; Palestine is, and is easy to forget.
 */
const ARAB_COUNTRIES = new Set([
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

export function isArabCountry(country: string | null | undefined): boolean {
  const code = country?.trim().toUpperCase();
  return code ? ARAB_COUNTRIES.has(code) : false;
}

/**
 * The gateways available to a country.
 *
 * PayPal is first in the list for everyone, and always present. An **unknown**
 * country therefore gets PayPal alone — which is the right default rather than
 * a degraded one: PayPal works everywhere, so a visitor we cannot place is
 * offered the option that cannot fail for geographic reasons, instead of a
 * local rail that would.
 */
export function gatewaysForCountry(country: string | null | undefined): Gateway[] {
  return isArabCountry(country) ? ["paymob", "paypal"] : ["paypal"];
}

/** The gateways for the current request's visitor. */
export async function gatewaysForVisitor(): Promise<{
  country: string | null;
  gateways: Gateway[];
}> {
  const country = await detectCountry();
  return { country, gateways: gatewaysForCountry(country) };
}

/**
 * Whether a gateway may be used by this visitor.
 *
 * Called by the routes that take money, not just by the ones that render
 * buttons — hiding a gateway in the interface is a suggestion, refusing it on
 * the server is the thing that makes it true.
 */
export async function isGatewayAllowed(gateway: Gateway): Promise<boolean> {
  const { gateways } = await gatewaysForVisitor();
  return gateways.includes(gateway);
}
