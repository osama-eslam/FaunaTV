import "server-only";

import { headers } from "next/headers";
import { createSupabaseServiceClient, hasServiceRole } from "@/lib/supabase/service";
import type { ResolvedPrice } from "./types";
import {
  DEFAULT_FALLBACK_CURRENCY,
  currencyForCountry,
  formatMoney,
  isPaymobSupportedCurrency,
  minorUnits,
} from "./currency";

/**
 * Server-side price resolution: canonical USD in, an amount and a currency the
 * customer will actually be charged out.
 *
 * `import "server-only"` is the guard that matters. Every function here reads
 * either a secret-bearing client or request headers, and the build fails loudly
 * if any of it is ever pulled into a Client Component — which is the failure
 * mode that would let the browser influence a price.
 *
 * The flow, in order:
 *
 *   USD price (database)
 *     -> visitor's country (edge header)
 *     -> their local currency
 *     -> is it chargeable on this Paymob account?  no -> fallback currency
 *     -> exchange rate (cached, server-fetched)
 *     -> charged amount, rounded to a sane price point
 *
 * Nothing in that chain accepts input from the request body.
 */

/** How long a cached rate stays usable before we try to refresh it. */
const RATE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

/**
 * How long a *stale* rate remains preferable to no rate at all. If the
 * provider is down we keep quoting yesterday's rate rather than failing
 * checkout; a slightly-off conversion is a far better outcome than a customer
 * who cannot buy.
 */
const RATE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

type CachedRate = { rate: number; source: string; fetchedAt: string };

/**
 * Reads the visitor's country from the hosting edge.
 *
 * Same source the analytics ingest already uses (see app/api/track/route.ts):
 * Vercel sets x-vercel-ip-country. No geo-IP service is called and no location
 * is inferred from a raw address. Off-platform the header is absent and every
 * caller falls back — which is correct, not degraded.
 */
export async function visitorCountry(): Promise<string | null> {
  try {
    const h = await headers();
    for (const header of GEO_HEADERS) {
      const value = h.get(header)?.trim().toUpperCase();
      // "XX" is Cloudflare for "unknown", "T1" for a Tor exit node. Both mean
      // "no country", and treating either as one would put a real visitor on
      // a price list for a country that does not exist.
      if (value && value.length === 2 && value !== "XX" && value !== "T1") {
        return value;
      }
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Geo headers, in the order they may be trusted.
 *
 * **`cf-ipcountry` comes first, and that ordering is load-bearing.** This site
 * is served through Cloudflare in front of Vercel, which means Vercel's edge
 * sees *Cloudflare's* address, not the visitor's — so
 * `x-vercel-ip-country` reports the country of whichever Cloudflare datacentre
 * proxied the request. A visitor in Cairo routed through Paris is reported as
 * FR, and is then quoted the wrong country's price list. Verified against
 * production: the response carries `Server: cloudflare` and
 * `x-vercel-id: cdg1::…` (Paris) for a request that did not originate there.
 *
 * `x-vercel-ip-country` is kept as the fallback rather than removed, because
 * it is correct whenever Cloudflare is not in front — a preview deployment on
 * a `.vercel.app` domain, for instance, where `cf-ipcountry` is absent
 * entirely.
 *
 * Note that neither header is client-controllable in this deployment: both are
 * set by the edge and overwrite anything a caller sends. That is what makes it
 * safe to price from them.
 */
const GEO_HEADERS = [
  "cf-ipcountry",
  "x-vercel-ip-country",
] as const;

/**
 * Fetches USD→currency from the provider.
 *
 * exchangerate.host's free endpoint needs no key; a key is used when
 * EXCHANGE_RATE_API_KEY is set. Returns null on any failure rather than
 * throwing — the caller has a cache to fall back to and a fallback beyond
 * that, and an FX outage must never take down the pricing page.
 */
async function fetchLiveRate(currency: string): Promise<CachedRate | null> {
  const key = process.env.EXCHANGE_RATE_API_KEY;
  const url = key
    ? `https://api.exchangerate.host/live?access_key=${key}&source=USD&currencies=${currency}`
    : `https://open.er-api.com/v6/latest/USD`;

  try {
    const response = await fetch(url, {
      // Cached by Next for the TTL so a burst of pricing-page renders makes
      // one upstream call, not one per request.
      next: { revalidate: RATE_TTL_MS / 1000 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;

    const body = (await response.json()) as {
      rates?: Record<string, number>;
      quotes?: Record<string, number>;
    };

    const rate =
      body.rates?.[currency] ?? body.quotes?.[`USD${currency}`] ?? null;

    if (typeof rate !== "number" || !Number.isFinite(rate) || rate <= 0) return null;

    return {
      rate,
      source: key ? "exchangerate.host" : "open.er-api.com",
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    // Network failure, timeout, malformed JSON — all the same to the caller.
    return null;
  }
}

/** Reads the cached rate for a currency, or null if none is stored. */
async function readCachedRate(currency: string): Promise<CachedRate | null> {
  if (!hasServiceRole()) return null;
  try {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase
      .from("exchange_rates")
      .select("rate, source, fetched_at")
      .eq("quote_currency", currency)
      .maybeSingle();

    if (error || !data) return null;
    return { rate: Number(data.rate), source: data.source, fetchedAt: data.fetched_at };
  } catch {
    return null;
  }
}

async function writeCachedRate(currency: string, rate: CachedRate): Promise<void> {
  if (!hasServiceRole()) return;
  try {
    const supabase = createSupabaseServiceClient();
    await supabase.from("exchange_rates").upsert(
      {
        quote_currency: currency,
        rate: rate.rate,
        source: rate.source,
        fetched_at: rate.fetchedAt,
      },
      { onConflict: "quote_currency" }
    );
  } catch {
    // A cache write failing is not worth failing a checkout over.
  }
}

/**
 * USD→currency, preferring a fresh cached rate, then a live fetch, then a
 * stale cached rate. Returns null only when all three are unavailable.
 */
export async function getRate(currency: string): Promise<CachedRate | null> {
  const code = currency.toUpperCase();
  if (code === "USD") {
    return { rate: 1, source: "identity", fetchedAt: new Date().toISOString() };
  }

  const cached = await readCachedRate(code);
  const age = cached ? Date.now() - new Date(cached.fetchedAt).getTime() : Infinity;
  if (cached && age < RATE_TTL_MS) return cached;

  const live = await fetchLiveRate(code);
  if (live) {
    await writeCachedRate(code, live);
    return live;
  }

  // Provider unreachable. A stale rate still beats no price at all, up to a
  // point — past a week we would rather fall back than quote a figure that
  // may be badly wrong.
  if (cached && age < RATE_MAX_AGE_MS) return cached;

  return null;
}

/**
 * Rounds a converted amount to a price point a human would recognise.
 *
 * A raw conversion of $3.99 produces something like 194.7183 EGP, and showing
 * that reads as a bug. The rounding is always *up* to the next sensible step
 * so the merchant is never short-changed by the rounding itself, and the step
 * scales with magnitude so 195 EGP and 4,850 EGP both land somewhere clean.
 *
 * Zero-decimal currencies (JPY) round to whole units; three-decimal ones
 * (KWD) keep their precision.
 */
function roundToPricePoint(amountMajor: number, currency: string): number {
  const units = minorUnits(currency);

  // Sub-unit currencies and small amounts keep two decimals.
  if (amountMajor < 10) return Math.ceil(amountMajor * units) / units;

  const step = amountMajor < 100 ? 1 : amountMajor < 1000 ? 5 : 50;
  return Math.ceil(amountMajor / step) * step;
}

/**
 * The whole point of this module: turn a canonical USD price into the exact
 * amount and currency that will be charged, plus everything needed to audit
 * that decision later.
 *
 * `preferredCurrency` is for the admin preview and tests. Real requests leave
 * it undefined so the currency is derived from the edge header — never from
 * anything the caller could set.
 */
export async function resolvePrice(
  usdMinor: number,
  lang: "ar" | "en",
  options: { preferredCurrency?: string; fallbackCurrency?: string } = {}
): Promise<ResolvedPrice> {
  const fallback = (options.fallbackCurrency ?? DEFAULT_FALLBACK_CURRENCY).toUpperCase();

  const local =
    options.preferredCurrency?.toUpperCase() ??
    currencyForCountry(await visitorCountry()) ??
    fallback;

  // Requirement 5 of the brief: never build an intention in a currency the
  // merchant account cannot settle. Decided here, before any rate is fetched,
  // so the price shown is already the price that can be charged.
  const chargeable = isPaymobSupportedCurrency(local) ? local : fallback;
  const isFallback = chargeable !== local;

  const rate = await getRate(chargeable);

  if (!rate) {
    // No rate for the charge currency at all. Charging USD is the only
    // honest remaining option: it needs no conversion and cannot be wrong.
    return {
      usdMinor,
      chargedMinor: usdMinor,
      currency: "USD",
      rate: 1,
      rateSource: "identity",
      rateFetchedAt: new Date().toISOString(),
      display: formatMoney(usdMinor, "USD", lang),
      isFallback: true,
      requestedCurrency: local,
    };
  }

  const units = minorUnits(chargeable);
  const converted = (usdMinor / 100) * rate.rate;
  const rounded = roundToPricePoint(converted, chargeable);
  const chargedMinor = Math.round(rounded * units);

  return {
    usdMinor,
    chargedMinor,
    currency: chargeable,
    rate: rate.rate,
    rateSource: rate.source,
    rateFetchedAt: rate.fetchedAt,
    display: formatMoney(chargedMinor, chargeable, lang),
    isFallback,
    requestedCurrency: isFallback ? local : null,
  };
}
