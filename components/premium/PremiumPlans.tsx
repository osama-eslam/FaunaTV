"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, LinkButton } from "@/components/ui/Button";
import LegalConsent from "@/components/legal/LegalConsent";
import { CrownIcon, CheckIcon, ShieldIcon } from "@/components/ui/Icon";
import { useT } from "@/lib/i18n/useT";
import { useLanguage } from "@/lib/i18n/language";
import { withLang } from "@/lib/i18n/href";
import { useAuth } from "@/lib/auth/useAuth";
import { usePremiumStatus } from "@/lib/premium/usePremiumStatus";
import { useRecoverPayments } from "@/lib/premium/useRecoverPayments";
import type { BillingInterval } from "@/lib/premium/types";

/**
 * Plan selection and checkout.
 *
 * Everything price-related arrives already resolved from the server — the
 * display string, the currency, the reference price, the per-month
 * equivalence, and whether it is a fallback. This component never calculates
 * an amount and never sends one: the request body carries a plan id and
 * nothing else that matters. That is the same guarantee the checkout route
 * enforces from the other side.
 *
 * ------------------------------------------------------------------
 * The three figures on a card are three different claims
 * ------------------------------------------------------------------
 * They are kept visually and structurally distinct because they carry
 * different weight, and conflating them is how a pricing page becomes
 * misleading:
 *
 *   `compareAtDisplay` — a struck-through former price. A regulated factual
 *      claim, so it renders *only* when an administrator configured one in the
 *      database. There is no code path here that can invent it.
 *
 *   `savingsVsBaseline` — "cheaper than the weekly plan". Arithmetic over two
 *      prices the merchant charges right now, so it is always true by
 *      construction, and it is deliberately worded as a comparison rather than
 *      as a discount.
 *
 *   `perMonthDisplay` — the same price normalised to a month. Not a saving at
 *      all, just the figure in a unit that can be compared across plans.
 *
 * ------------------------------------------------------------------
 * Why real radio inputs
 * ------------------------------------------------------------------
 * An earlier pass used `<button role="radio">`. That announces correctly but
 * silently drops the behaviour the role promises: ARIA radios require the
 * author to implement arrow-key navigation and a roving tabindex, and without
 * it a keyboard user tabs through every plan instead of arrowing between them.
 * A visually-hidden native input in a `<label>` gets grouping, arrow keys,
 * focus and announcement from the platform, for free and correctly.
 *
 * The per-card "Choose this plan" affordance is therefore rendered as a
 * `<span>`, not a nested `<button>` — a button inside a label is both invalid
 * and a second tab stop for an action the label already performs.
 */

export type PlanCardData = {
  id: string;
  name: string;
  description: string | null;
  interval: BillingInterval;
  /** Localised, formatted, resolved server-side. */
  priceDisplay: string;
  /** Struck-through reference price, in the same currency. Null = no offer. */
  compareAtDisplay: string | null;
  /** Whole-percent saving against the reference price. Null = no offer. */
  savingsPercent: number | null;
  /** Lowest normalised cost per day among the active plans. */
  isBestValue: boolean;
  /** This plan's cost expressed per month. Null when it would restate the price. */
  perMonthDisplay: string | null;
  /** Truthful comparison against the costliest plan. Null when there is none. */
  savingsVsBaseline: { percent: number; baselineName: string } | null;
  /** The canonical USD price, shown as context beneath the local one. */
  usdDisplay: string;
  isFallback: boolean;
  requestedCurrency: string | null;
  /**
   * What this plan contains, listed inside its own card.
   *
   * Chosen on the server from the plan's billing interval, so a card can never
   * render without a feature list and a plan added in the admin panel gets the
   * right one without a deploy. Marketing copy rather than database content:
   * it describes access the code already grants, so it lives in the string
   * table beside the rest of the page.
   */
  features: string[];
};

/**
 * The feature list printed inside one plan card.
 *
 * Built from `<span role="list">` rather than a real `<ul>` on purpose. A paid
 * card's whole body sits inside the `<label>` that acts as its radio, and a
 * `<label>`'s content model is phrasing content — a `<ul>` there is invalid
 * markup, which browsers recover from by moving it out of the label and
 * silently breaking the click target for the plan. The ARIA roles give a
 * screen reader the same list semantics without that risk, and the free card
 * (which is not a label) uses the identical component so all three cards
 * announce alike.
 */
function PlanFeatures({
  heading,
  features,
  tone,
}: {
  heading: string;
  features: readonly string[];
  tone: "gold" | "neutral";
}) {
  return (
    <span className="mt-6 block flex-1 border-t border-white/[0.07] pt-5">
      <span className="block text-[10px] font-bold tracking-[0.2em] text-neutral-500 uppercase">
        {heading}
      </span>
      <span role="list" className="mt-3.5 flex flex-col gap-2.5">
        {features.map((feature) => (
          <span key={feature} role="listitem" className="flex items-start gap-2.5">
            <CheckIcon
              className={`mt-[3px] h-3.5 w-3.5 shrink-0 ${
                tone === "gold" ? "text-accent-gold" : "text-neutral-500"
              }`}
            />
            <span className="text-[13px] leading-[1.65] text-neutral-300">{feature}</span>
          </span>
        ))}
      </span>
    </span>
  );
}

export default function PremiumPlans({
  plans,
  /** Present when the visitor arrived from a specific locked legend. */
  legendId,
}: {
  plans: PlanCardData[];
  legendId?: string;
}) {
  const t = useT();
  const { lang } = useLanguage();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  // Membership state, decided by the server. This page is where someone whose
  // payment stranded would come to pay a second time, so the repair runs here
  // as well as on the profile — charging a customer twice for the same access
  // is the worst outcome this whole system could produce.
  const { ready: premiumReady, status: premium, refresh } = usePremiumStatus();
  useRecoverPayments(premiumReady && !premium.isPremium, refresh);

  const activePlanId = premium.subscription?.planId ?? null;
  const activePlanName = premium.subscription
    ? (lang === "en" ? premium.subscription.planNameEn : premium.subscription.planNameAr) ?? null
    : null;
  const activeUntil = premium.subscription
    ? new Intl.DateTimeFormat(lang === "ar" ? "ar" : "en", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(new Date(premium.subscription.expiresAt))
    : null;

  const [selected, setSelected] = useState<string>(
    // Prefer the best-value plan as the default selection — it is the one a
    // reader is most likely to want, and it is chosen from real price data
    // rather than by hard-coding an index into the list.
    plans.find((p) => p.isBestValue)?.id ?? plans[0]?.id ?? ""
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Acceptance of the Terms, Privacy Policy and Premium subscription scope,
  // taken again here rather than relied on from registration. The scope
  // document is the one that says what the money buys, so the moment it has
  // to be agreed is the moment money changes hands — and an account created
  // before that document existed carries no acceptance of it at all.
  const [consented, setConsented] = useState(false);
  const [consentTouched, setConsentTouched] = useState(false);

  const intervalLabel: Record<BillingInterval, string> = {
    week: t.premium.perWeek,
    month: t.premium.perMonth,
    year: t.premium.perYear,
  };

  const active = plans.find((p) => p.id === selected) ?? null;

  async function startCheckout() {
    setError(null);

    // Before anything else, including the sign-in detour: consent is a
    // precondition of the whole transaction, not a step inside it.
    if (!consented) {
      setConsentTouched(true);
      return;
    }

    // Not signed in: send them through the existing auth flow and bring them
    // back here afterwards, rather than failing the request at the server.
    // The parameter is `redirect` because that is what LoginScreen already
    // reads (and what lib/auth/safeRedirect.ts validates) — inventing a second
    // convention here would silently drop the return journey.
    if (!user) {
      const back = withLang(legendId ? `/premium?legend=${legendId}` : "/premium", lang);
      router.push(withLang(`/login?redirect=${encodeURIComponent(back)}`, lang));
      return;
    }

    setBusy(true);
    try {
      const response = await fetch("/api/premium/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "subscription", planId: selected, lang }),
      });

      const body = (await response.json()) as {
        checkoutUrl?: string;
        message?: string;
      };

      if (!response.ok || !body.checkoutUrl) {
        setError(body.message ?? t.premium.errorGeneric);
        setBusy(false);
        return;
      }

      // Paymob's hosted checkout is a full navigation, not an embed — leaving
      // `busy` set keeps the button disabled while the browser unloads.
      window.location.href = body.checkoutUrl;
    } catch {
      setError(t.premium.errorGeneric);
      setBusy(false);
    }
  }

  if (plans.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-white/12 bg-white/[0.02] px-6 py-10 text-center text-sm text-neutral-400">
        {t.premium.plansUnavailable}
      </p>
    );
  }

  return (
    <div>
      {/* ---- Current membership ------------------------------------- */}
      {/* Rendered only once the server has answered, and only from its
          answer. Someone who is already a member should not be sold to as
          though they were not — and should be told plainly that paying again
          extends their access rather than replacing it, which is exactly what
          activate_payment does. */}
      {premiumReady && premium.isPremium && (
        <div className="mb-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-[20px] border border-accent-gold/35 bg-gradient-to-b from-accent-gold/[0.1] to-transparent px-6 py-5">
          <p className="flex items-center gap-3 text-[14px] font-bold text-white">
            <CrownIcon className="h-4 w-4 shrink-0 text-accent-gold" />
            {activePlanName
              ? t.premium.currentPlanIs(activePlanName)
              : t.premium.profilePremium}
          </p>
          {activeUntil && (
            <p className="text-[13px] text-neutral-300">
              {t.premium.renewsOn}{" "}
              <span className="font-bold text-accent-gold">{activeUntil}</span>
            </p>
          )}
        </div>
      )}

      <fieldset className="border-0 p-0">
        <legend className="sr-only">{t.premium.pageEyebrow}</legend>

        <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {/* ---- The free tier -----------------------------------------
              A card, not a choice. There is no `subscription_plans` row
              behind it and no amount to charge, so making it a fourth radio
              would put an option in the group that checkout would reject —
              and would imply the reader has to select something before they
              can read anything, which is the opposite of what it says.

              It is listed first because it is where every reader already is:
              the two paid cards only mean something next to what is free. */}
          <div className="relative flex h-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.02] p-6 md:p-7">
            <span className="flex min-h-[24px] flex-wrap items-center gap-2">
              {/* Shown only once the server has answered, and only to someone
                  it says is not a member — a subscriber must not be told the
                  free tier is their current plan. */}
              {premiumReady && !premium.isPremium && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-2.5 py-[3px] text-[9.5px] font-bold tracking-[0.14em] text-neutral-300">
                  <CheckIcon className="h-3 w-3" />
                  {t.premium.freePlanCurrent}
                </span>
              )}
            </span>

            <span className="mt-5 font-heading text-[19px] font-black text-white">
              {t.premium.freePlanName}
            </span>
            <span className="mt-1.5 text-[12px] font-semibold tracking-wide text-neutral-500">
              {t.premium.freePlanBilled}
            </span>

            <span className="mt-5 flex flex-wrap items-baseline gap-x-2">
              <span className="font-heading text-[38px] leading-none font-black text-white">
                {t.premium.freePlanPrice}
              </span>
              <span className="text-[12.5px] text-neutral-400">
                {t.premium.freePlanInterval}
              </span>
            </span>

            {/* Occupies the same slot as the paid cards' per-month/USD block,
                so all three price blocks sit on one line across the row. */}
            <span className="mt-3 block text-[11.5px] text-neutral-500">
              {t.premium.freePlanNote}
            </span>

            <PlanFeatures
              heading={t.premium.planFeaturesHeading}
              features={t.premium.freePlanFeatures}
              tone="neutral"
            />

            <LinkButton
              href="/"
              variant="ghost"
              size="sm"
              className="mt-7 w-full rounded-full py-2.5 text-[12.5px]"
            >
              {t.premium.freePlanCta}
            </LinkButton>
          </div>

          {plans.map((plan) => {
            const isSelected = plan.id === selected;
            // Server-decided: this is the plan the reader actually paid for.
            const isActivePlan = premiumReady && plan.id === activePlanId;

            return (
              <label
                key={plan.id}
                className={`group relative block cursor-pointer focus-within:outline-none ${
                  // The recommended plan is lifted out of the row on wide
                  // screens — the one place hierarchy is expressed by position
                  // rather than by colour, so it survives being read in
                  // greyscale.
                  plan.isBestValue ? "lg:-mt-4 lg:mb-4" : ""
                }`}
              >
                <input
                  type="radio"
                  name="premium-plan"
                  value={plan.id}
                  checked={isSelected}
                  onChange={() => setSelected(plan.id)}
                  className="peer sr-only"
                />

                {/* The gilded halo behind a selected card. Separate from the
                    card so it can bleed outside the border without the
                    card's own overflow clipping it. */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-2 rounded-[30px] bg-accent-gold/[0.14] blur-2xl transition-opacity duration-700 ease-[var(--ease-cine)] ${
                    isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                  }`}
                />

                <span
                  className={`relative flex h-full flex-col overflow-hidden rounded-[24px] border p-6 transition-all duration-500 ease-[var(--ease-cine)] peer-focus-visible:ring-2 peer-focus-visible:ring-accent-gold/70 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background md:p-7 ${
                    isSelected
                      ? "border-accent-gold/60 bg-gradient-to-b from-accent-gold/[0.11] via-accent-gold/[0.03] to-transparent shadow-[0_30px_70px_-34px_rgba(0,0,0,0.95)]"
                      : "border-white/10 bg-white/[0.02] hover:border-accent-gold/35 hover:bg-white/[0.04]"
                  }`}
                >
                  {/* Hairline along the top edge, the same mount the premium
                      poster frame uses, so a plan card and a premium legend
                      card are recognisably the same material. */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-gold to-transparent transition-opacity duration-500 ${
                      isSelected ? "opacity-60" : "opacity-0 group-hover:opacity-35"
                    }`}
                  />

                  {/* ---- Ribbons ---- */}
                  <span className="flex min-h-[24px] flex-wrap items-center gap-2">
                    {/* First in the row: for a member, which plan they hold
                        outranks which one we would like to sell them. */}
                    {isActivePlan && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/45 bg-emerald-300/12 px-2.5 py-[3px] text-[9.5px] font-bold tracking-[0.14em] text-emerald-200">
                        <CheckIcon className="h-3 w-3" />
                        {t.premium.planActive}
                      </span>
                    )}
                    {plan.isBestValue && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-gold/45 bg-accent-gold/12 px-2.5 py-[3px] text-[9.5px] font-bold tracking-[0.14em] text-accent-gold">
                        <CrownIcon className="h-3 w-3" />
                        {t.premium.bestValue}
                      </span>
                    )}
                    {/* Rendered only when the server sent a real, configured
                        offer — never derived in the browser. */}
                    {plan.savingsPercent !== null && (
                      <span className="inline-flex items-center rounded-full border border-emerald-300/35 bg-emerald-300/[0.08] px-2.5 py-[3px] text-[9.5px] font-bold tracking-[0.12em] text-emerald-200">
                        {t.premium.savePercent(plan.savingsPercent)}
                      </span>
                    )}
                  </span>

                  <span className="mt-5 font-heading text-[19px] font-black text-white">
                    {plan.name}
                  </span>
                  <span className="mt-1.5 text-[12px] font-semibold tracking-wide text-neutral-500">
                    {t.premium.billedOnce[plan.interval]}
                  </span>

                  {/* ---- Price block ---- */}
                  {plan.compareAtDisplay && (
                    <span className="mt-5 text-[12.5px] text-neutral-500 line-through">
                      {plan.compareAtDisplay}
                    </span>
                  )}

                  <span
                    className={`flex flex-wrap items-baseline gap-x-2 ${
                      plan.compareAtDisplay ? "mt-1" : "mt-5"
                    }`}
                  >
                    <span className="font-heading text-[38px] leading-none font-black text-accent-gold">
                      {plan.priceDisplay}
                    </span>
                    <span className="text-[12.5px] text-neutral-400">
                      {intervalLabel[plan.interval]}
                    </span>
                  </span>

                  {/* The canonical USD figure used to sit under this, so a
                      converted local price was never the only number shown.
                      TEMPORARILY HIDDEN at the owner's request — display only,
                      and nothing behind it changed: `usdDisplay` is still
                      resolved on the server and still travels on every card,
                      `t.premium.usdNote` is still in both string tables, and
                      the charge is unaffected. Restoring it is uncommenting
                      the line below, not rebuilding anything.

                        <span className="block text-[11.5px] text-neutral-500">
                          {t.premium.usdNote(plan.usdDisplay)}
                        </span>

                      The price the reader sees is now the charge currency
                      alone, which is the figure their statement will show. */}
                  {plan.perMonthDisplay && (
                    <span className="mt-3 block text-[12.5px] font-semibold text-neutral-300">
                      {t.premium.perMonthEquivalent(plan.perMonthDisplay)}
                    </span>
                  )}

                  {/* A comparison between two live prices, worded as one. Not
                      a discount, and never presented as a former price. */}
                  {plan.savingsVsBaseline && (
                    <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg border border-emerald-300/25 bg-emerald-300/[0.06] px-2.5 py-1.5 text-[11.5px] font-semibold text-emerald-200">
                      <CheckIcon className="h-3 w-3 shrink-0" />
                      {t.premium.saveVsPlan(
                        plan.savingsVsBaseline.percent,
                        plan.savingsVsBaseline.baselineName
                      )}
                    </span>
                  )}

                  {plan.description && (
                    <span className="mt-5 block text-[13.5px] leading-relaxed text-neutral-400">
                      {plan.description}
                    </span>
                  )}

                  {/* What this plan buys, on the card that sells it. `flex-1`
                      lives on the list so the CTA is pinned to the bottom of
                      every card regardless of how many lines each list runs
                      to — the three buttons stay on one line across the row. */}
                  <PlanFeatures
                    heading={t.premium.planFeaturesHeading}
                    features={plan.features}
                    tone="gold"
                  />

                  {/* Selection state, carried by a shape and a word as well as
                      by colour — the tick and the label change together. The
                      whole label is the control, so this is presentational. */}
                  <span
                    className={`mt-7 flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-[12.5px] font-bold transition-all duration-300 ${
                      isSelected
                        ? "border-transparent bg-accent-gold text-background"
                        : "border-white/15 text-neutral-300 group-hover:border-accent-gold/50 group-hover:text-accent-gold"
                    }`}
                  >
                    {isSelected && <CheckIcon className="h-3.5 w-3.5 shrink-0" />}
                    {isSelected ? t.premium.selectedPlan : t.premium.planCta}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* The shared "every plan includes" panel that used to sit here is gone:
          each card now states its own contents, and a second list repeating
          them below reads as though the cards were incomplete. */}

      {/* The exact charge, stated before the button. Required by the rule that
          we never display one currency and charge another — when the local
          currency cannot be processed, the substitution is spelled out rather
          than applied silently. */}
      {active && (
        <p className="mt-10 text-[14.5px] leading-relaxed text-neutral-200">
          {active.isFallback
            ? t.premium.fallbackNotice(active.priceDisplay)
            : t.premium.chargedNotice(active.priceDisplay)}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-accent-gold/30 bg-accent-gold/[0.06] px-4 py-3 text-[13.5px] text-accent-gold-bright"
        >
          {error}
        </p>
      )}

      {/* Sits directly above the pay button, after the exact charge has been
          stated — so the last two things read before paying are the amount
          and what the amount is for. */}
      <div className="mt-6 rounded-[18px] border border-white/[0.08] bg-white/[0.02] px-5 py-4">
        <LegalConsent
          context="checkout"
          checked={consented}
          onChange={(next) => {
            setConsented(next);
            if (next) setConsentTouched(false);
          }}
          showError={consentTouched && !consented}
          id="checkout-consent"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button
          variant="accent"
          onClick={startCheckout}
          disabled={busy || authLoading || !active}
          className="w-full sm:w-auto"
        >
          {busy
            ? t.premium.checkoutLoading
            : !user
              ? t.premium.signInFirst
              : premiumReady && premium.isPremium
                // Paying again extends the existing subscription — see
                // activate_payment, which adds the period to the current
                // expiry rather than starting over. The label says so.
                ? t.premium.extendCta
                : t.premium.checkoutCta}
        </Button>

        {busy && (
          <span aria-live="polite" className="text-[13px] text-neutral-400">
            {t.premium.processing}
          </span>
        )}
      </div>

      {/* Sets the expectation *before* the redirect, so arriving on Paymob's
          domain reads as the next step of a flow rather than as having been
          thrown off the site. */}
      <p className="mt-5 text-[12.5px] leading-relaxed text-neutral-500">
        {t.premium.leavingNote}
      </p>

      <p className="mt-3 flex items-start gap-2 text-[12.5px] leading-relaxed text-neutral-500">
        <ShieldIcon className="mt-[2px] h-3.5 w-3.5 shrink-0 text-neutral-600" />
        {t.premium.secureNote}
      </p>
    </div>
  );
}
