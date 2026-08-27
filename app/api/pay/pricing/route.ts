import { NextResponse } from "next/server";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { resolveGeoPriceList } from "@/lib/premium/geoPricing";
import { formatMoney, minorUnits } from "@/lib/premium/currency";
import { gatewaysForCountry } from "@/lib/premium/gateways";
import type { BillingInterval, SubscriptionPlanRow } from "@/lib/premium/types";

/**
 * What this visitor may buy, at what price, by which methods.
 *
 * ```
 * GET /api/pay/pricing?lang=en
 *
 * 200 {
 *   region: "EG" | "INTL",
 *   country: "EG" | null,
 *   currency: "EGP",
 *   methods: ["card", "wallet"],
 *   plans: [{ id, name, description, interval, priceDisplay, amountMinor, ... }]
 * }
 * ```
 *
 * ------------------------------------------------------------------
 * Why the payment methods come from here
 * ------------------------------------------------------------------
 * The rule is that a customer outside Egypt is never *offered* a mobile wallet.
 * A front end can only honour that if something tells it where the customer is,
 * and the one thing that must not decide that is the front end itself — the
 * Egyptian tier is the cheaper one, so a browser that could name its own region
 * could name its own price.
 *
 * So `methods` is a server answer, derived from the same edge geo header that
 * decides the tier, and `/api/pay/wallet` refuses anything the list here would
 * not have offered. The interface renders what this returns; it does not
 * conclude anything on its own.
 *
 * Prices are returned already formatted. The browser is told what it will be
 * charged; it never computes it.
 *
 * `no-store` is load-bearing. This response varies by the visitor's country,
 * and a shared or CDN cache serving an Egyptian price list to a US visitor
 * would be a discount handed out by infrastructure.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Approximate days in each billing interval, for normalising cost per day. */
const DAYS_PER_INTERVAL: Record<BillingInterval, number> = { week: 7, month: 30, year: 365 };

function intervalDays(plan: SubscriptionPlanRow): number {
  return DAYS_PER_INTERVAL[plan.billing_interval] * Math.max(1, plan.interval_count);
}

/**
 * Rounds a derived "per month" figure to whole units once the fraction is
 * noise. "EGP 85.71 a month" reads as a quoted price and invites the reader to
 * check the arithmetic; "EGP 86" reads as the comparison it is.
 *
 * The threshold is 20 major units rather than the 100 used by the old
 * USD-converted price list. 100 was calibrated for figures that had already
 * been multiplied through an exchange rate — under the regional tiers an
 * Egyptian month normalises to ~86 EGP and would have kept its centimes, while
 * an international week normalises to $4.29, where the cents genuinely carry
 * information. 20 separates those two cases; 100 did not.
 *
 * Only ever applied to this derived figure. The payable amount is decided once
 * in `resolveGeoPrice()` and used verbatim.
 */
function roundEquivalent(minor: number, currency: string): number {
  const units = minorUnits(currency);
  if (minor / units < 20) return minor;
  return Math.round(minor / units) * units;
}

export async function GET(request: Request) {
  const lang = new URL(request.url).searchParams.get("lang") === "en" ? "en" : "ar";

  try {
    // Read through the anon/session client: `subscription_plans` has a public
    // select policy for active rows, so showing prices needs no service role,
    // and not using one here keeps that key's blast radius to the files that
    // genuinely require it.
    const supabase = await createSupabaseReadOnlyServerClient();
    const { data: planRows } = await supabase
      .from("subscription_plans")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    const byId = new Map(
      ((planRows ?? []) as SubscriptionPlanRow[]).map((row) => [row.id, row])
    );

    const prices = await resolveGeoPriceList(lang);
    // Every plan in the tier table must also exist and be active in the
    // database: `activate_payment` reads the plan row to work out how long to
    // extend access for, so quoting one that is not there would sell something
    // that could never be activated.
    const priced = prices.filter((price) => byId.has(price.planId));

    const first = priced[0] ?? null;

    // ---- Comparisons between the prices on offer ---------------------
    //
    // All derived on the server, from the figures actually being charged, and
    // all within one region — so they are arithmetic over two live prices in a
    // single currency rather than claims about anything. Note what is *not*
    // here: there is no struck-through "was" price, because the regional tiers
    // have no former price to state. A reference price is a regulated factual
    // claim, and nothing in this codebase may invent one.
    const costPerDay = (price: (typeof priced)[number]) =>
      price.amountMinor / intervalDays(byId.get(price.planId)!);

    const cheapestId =
      priced.length > 1
        ? priced.reduce((best, p) => (costPerDay(p) < costPerDay(best) ? p : best)).planId
        : null;

    // The costliest plan per day — the only honest baseline for "cheaper
    // than", because it is the one comparison that holds for every other plan
    // at once.
    const baseline =
      priced.length > 1
        ? priced.reduce((worst, p) => (costPerDay(p) > costPerDay(worst) ? p : worst))
        : null;

    return NextResponse.json(
      {
        region: first?.region ?? "INTL",
        country: first?.country ?? null,
        currency: first?.currency ?? "USD",
        // Identical across plans within a region; hoisted so the UI does not
        // have to pick one plan's copy arbitrarily.
        methods: first?.methods ?? ["card"],
        /**
         * Which gateways this visitor may be offered. Arab world gets both;
         * everywhere else gets PayPal alone, because Paymob is an Egyptian
         * acquirer that cannot settle a foreign card. Server-decided from the
         * same edge geo header as the price tier.
         */
        gateways: gatewaysForCountry(first?.country ?? null),
        plans: priced.map((price) => {
          const plan = byId.get(price.planId)!;
          const days = intervalDays(plan);

          const baselineSaving =
            baseline && baseline.planId !== price.planId
              ? Math.round((1 - costPerDay(price) / costPerDay(baseline)) * 100)
              : 0;

          return {
            id: price.planId,
            name: lang === "en" ? plan.name_en : plan.name_ar,
            description: lang === "en" ? plan.description_en : plan.description_ar,
            interval: plan.billing_interval,
            priceDisplay: price.display,
            currency: price.currency,
            amountMinor: price.amountMinor,
            isFallback: price.isFallback,
            requestedCurrency: price.requestedCurrency,
            /** Null until the PayPal plan is created — see POST /api/paypal/plans. */
            paypalPlanId: plan.paypal_plan_id ?? null,
            /** The USD figure PayPal bills, which is never the regional tier. */
            usdDisplay: formatMoney(price.amountUsdMinor, "USD", lang),
            /** Lowest normalised cost per day among the plans on offer. */
            isBestValue: price.planId === cheapestId,
            /**
             * This plan's price normalised to a month. Suppressed on a plain
             * monthly plan, where "≈ X a month" beside a price of X a month is
             * noise rather than information.
             */
            perMonthDisplay:
              plan.billing_interval === "month" && plan.interval_count === 1
                ? null
                : formatMoney(
                    roundEquivalent(
                      Math.round((price.amountMinor * 30) / days),
                      price.currency
                    ),
                    price.currency,
                    lang
                  ),
            /** Only claimed when it rounds to a whole percent worth stating. */
            savingsVsBaseline:
              baseline && baselineSaving > 0
                ? {
                    percent: baselineSaving,
                    baselineName:
                      lang === "en"
                        ? byId.get(baseline.planId)!.name_en
                        : byId.get(baseline.planId)!.name_ar,
                  }
                : null,
          };
        }),
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("[pay/pricing] could not resolve prices", error);
    // An empty list, not a 500: the page renders its "temporarily unavailable"
    // state rather than an error boundary over the whole route.
    return NextResponse.json(
      { region: "INTL", country: null, currency: "USD", methods: ["card"], plans: [] },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  }
}
