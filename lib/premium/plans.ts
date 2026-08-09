import "server-only";

import { cache } from "react";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { resolvePrice } from "./pricing";
import { formatMoney, minorUnits } from "./currency";
import type { PremiumSettingsRow, ResolvedPrice, SubscriptionPlanRow } from "./types";

/**
 * Loads the active plans and resolves each one's local price on the server.
 *
 * Prices are resolved here rather than in the pricing page's component tree so
 * the exchange rate is fetched once per request for the whole page instead of
 * once per card, and so the browser receives finished strings it cannot
 * influence. The client is told *what* it will be charged; it never computes
 * it.
 *
 * Reads through the anon/session client because `subscription_plans` and
 * `premium_settings` both have public select policies for active rows — no
 * service role is needed just to show prices, and not using it here keeps the
 * key's blast radius to the two files that genuinely require it.
 */

export type PricedPlan = {
  plan: SubscriptionPlanRow;
  price: ResolvedPrice;
  /**
   * The struck-through reference price, resolved into the same currency as
   * `price` so the two figures are always comparable on screen. Null unless an
   * offer is configured in the database — the UI shows no discount at all in
   * that case rather than inventing one.
   */
  compareAt: ResolvedPrice | null;
  /**
   * Whole-percent saving against `compareAt`, computed from the canonical USD
   * figures rather than the converted ones so the number does not drift with
   * the exchange rate. Null when there is no offer.
   */
  savingsPercent: number | null;
  /**
   * True for the plan with the lowest cost per day across all active plans.
   *
   * Derived arithmetic on real prices, not a marketing decision: "best value"
   * here is a statement that this plan's normalised daily cost is the lowest
   * on offer, which is either true of the current price list or it is not.
   * Only set when more than one plan exists — being the cheapest of one is not
   * a fact worth claiming.
   */
  isBestValue: boolean;
  /**
   * The plan's cost normalised to a month, in the same currency as `price`.
   *
   * Arithmetic on the figure actually being charged, not a second conversion:
   * dividing `chargedMinor` keeps the equivalence exactly consistent with the
   * headline price, where re-converting from USD would round twice and could
   * produce a "per month" figure that does not multiply back to the price
   * beside it. Null for a plain monthly plan, where it would only restate the
   * headline.
   */
  perMonthDisplay: string | null;
  /**
   * How much cheaper this plan is, per day, than the costliest plan on the
   * list — with that plan's row so the caller can name it.
   *
   * This is not a discount and is not stored anywhere: it is a comparison
   * between two prices the merchant currently charges, so it cannot be stale
   * and cannot be inflated. It is kept strictly separate from
   * `savingsPercent`, which is the configured offer and is the only figure
   * allowed to be presented as a reduction from a former price.
   *
   * Null on the baseline plan itself, and whenever there is nothing to
   * compare against.
   */
  savingsVsBaseline: { percent: number; baseline: SubscriptionPlanRow } | null;
};

/** Approximate days in each billing interval, for normalising cost per day. */
const DAYS_PER_INTERVAL: Record<SubscriptionPlanRow["billing_interval"], number> = {
  week: 7,
  month: 30,
  year: 365,
};

/**
 * Cost per day in USD cents. Used only to rank plans against each other, so
 * the approximation in DAYS_PER_INTERVAL is immaterial — it would take a
 * pricing structure where two plans are within a fraction of a percent for the
 * rounding to change the ordering.
 */
function costPerDay(plan: SubscriptionPlanRow): number {
  const days = DAYS_PER_INTERVAL[plan.billing_interval] * Math.max(1, plan.interval_count);
  return plan.price_usd_minor / days;
}

/**
 * Rounds a derived "per month" figure to whole units once it is large enough
 * for the fraction to be noise.
 *
 * "EGP 857.14 a month" reads as a quoted price and invites the reader to
 * check the arithmetic; "EGP 857" reads as the comparison it is. The
 * threshold is in *major* units so it behaves the same in EGP as in USD — at
 * $8.33 the cents carry real information and are kept.
 *
 * Only ever applied to this derived figure. The payable amount is never
 * rounded here; it is decided once in resolvePrice() and used verbatim.
 */
function roundEquivalent(minor: number, currency: string): number {
  const units = minorUnits(currency);
  if (minor / units < 100) return minor;
  return Math.round(minor / units) * units;
}

export const getPricedPlans = cache(
  async (lang: "ar" | "en"): Promise<{ plans: PricedPlan[]; settings: PremiumSettingsRow | null }> => {
    try {
      const supabase = await createSupabaseReadOnlyServerClient();

      const [{ data: planRows }, { data: settingsRow }] = await Promise.all([
        supabase
          .from("subscription_plans")
          .select("*")
          .eq("is_active", true)
          .order("sort_order", { ascending: true }),
        supabase.from("premium_settings").select("*").eq("id", true).maybeSingle(),
      ]);

      const settings = (settingsRow as PremiumSettingsRow | null) ?? null;
      const plans = (planRows ?? []) as SubscriptionPlanRow[];

      // The cheapest normalised plan, decided once over the whole list. Only
      // meaningful with something to compare against.
      const bestValueId =
        plans.length > 1
          ? plans.reduce((best, plan) => (costPerDay(plan) < costPerDay(best) ? plan : best))
              .id
          : null;

      // The costliest plan per day — the honest baseline for "cheaper than".
      // Comparing against the *dearest* option is the only comparison that is
      // true of every other plan simultaneously; comparing against an
      // arbitrary one would let the claim change meaning if the price list
      // were reordered.
      const baseline =
        plans.length > 1
          ? plans.reduce((worst, plan) => (costPerDay(plan) > costPerDay(worst) ? plan : worst))
          : null;

      // Sequential rather than Promise.all: after the first call the rate for
      // this currency is cached in-process, so the remaining plans resolve
      // without further I/O. Parallelising would fire three identical
      // upstream fetches for no gain.
      const priced: PricedPlan[] = [];
      for (const plan of plans) {
        const price = await resolvePrice(plan.price_usd_minor, lang, {
          fallbackCurrency: settings?.fallback_currency,
        });

        // Resolved through the identical path as the payable price, so the
        // pair is always quoted in one currency. A reference price shown in a
        // different currency to the charge would be worse than showing none.
        const compareAt =
          plan.compare_at_usd_minor && plan.compare_at_usd_minor > plan.price_usd_minor
            ? await resolvePrice(plan.compare_at_usd_minor, lang, {
                fallbackCurrency: settings?.fallback_currency,
              })
            : null;

        const days = DAYS_PER_INTERVAL[plan.billing_interval] * Math.max(1, plan.interval_count);
        const baselineSaving =
          baseline && baseline.id !== plan.id
            ? Math.round((1 - costPerDay(plan) / costPerDay(baseline)) * 100)
            : 0;

        priced.push({
          plan,
          price,
          compareAt,
          savingsPercent: compareAt
            ? Math.round(
                ((plan.compare_at_usd_minor! - plan.price_usd_minor) /
                  plan.compare_at_usd_minor!) *
                  100
              )
            : null,
          isBestValue: plan.id === bestValueId,
          // Suppressed on a monthly plan, where "≈ X a month" beside a price
          // of X a month is noise rather than information.
          perMonthDisplay:
            plan.billing_interval === "month" && plan.interval_count === 1
              ? null
              : formatMoney(
                  roundEquivalent(
                    Math.round((price.chargedMinor * 30) / days),
                    price.currency
                  ),
                  price.currency,
                  lang
                ),
          // Only claimed when it rounds to a whole percent worth stating. A
          // "save 0%" badge is worse than no badge.
          savingsVsBaseline:
            baseline && baselineSaving > 0 ? { percent: baselineSaving, baseline } : null,
        });
      }

      return { plans: priced, settings };
    } catch {
      // A pricing page that throws is worse than one that says it is
      // temporarily unavailable — the caller renders an empty state.
      return { plans: [], settings: null };
    }
  }
);

/** The single-legend purchase price, resolved for display on a locked legend. */
export type LegendPrice = {
  price: ResolvedPrice;
  /** Reference price, or null when this purchase is not on offer. */
  compareAt: ResolvedPrice | null;
};

export const getLegendPrice = cache(
  async (lang: "ar" | "en"): Promise<LegendPrice | null> => {
    try {
      const supabase = await createSupabaseReadOnlyServerClient();
      const { data } = await supabase
        .from("premium_settings")
        .select("*")
        .eq("id", true)
        .maybeSingle();

      const settings = data as PremiumSettingsRow | null;
      if (!settings) return null;

      const price = await resolvePrice(settings.legend_price_usd_minor, lang, {
        fallbackCurrency: settings.fallback_currency,
      });

      const compareAt =
        settings.legend_compare_at_usd_minor &&
        settings.legend_compare_at_usd_minor > settings.legend_price_usd_minor
          ? await resolvePrice(settings.legend_compare_at_usd_minor, lang, {
              fallbackCurrency: settings.fallback_currency,
            })
          : null;

      return { price, compareAt };
    } catch {
      return null;
    }
  }
);
