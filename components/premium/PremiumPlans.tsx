"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { Button, LinkButton } from "@/components/ui/Button";
import LegalConsent from "@/components/legal/LegalConsent";
import {
  CardIcon,
  CheckIcon,
  CrownIcon,
  ShieldIcon,
  WalletIcon,
} from "@/components/ui/Icon";
import { useT } from "@/lib/i18n/useT";
import { useLanguage } from "@/lib/i18n/language";
import { withLang } from "@/lib/i18n/href";
import { useAuth } from "@/lib/auth/useAuth";
import { usePremiumStatus } from "@/lib/premium/usePremiumStatus";
import { useRecoverPayments } from "@/lib/premium/useRecoverPayments";
import { normaliseEgyptianWalletNumber } from "@/lib/premium/walletNumber";
import PaymobCardModal from "./PaymobCardModal";
import PayPalPayButton from "./PayPalPayButton";
import type { BillingInterval } from "@/lib/premium/types";

/**
 * Plan selection, payment-method selection, and checkout.
 *
 * ------------------------------------------------------------------
 * Where the prices come from, and why that changed
 * ------------------------------------------------------------------
 * This component used to be handed finished price cards by the server, built
 * from `subscription_plans.price_usd_minor` converted at a live exchange rate.
 * It now reads **`GET /api/pay/pricing`**, which returns the *regional tier*
 * for this visitor — 20/80 EGP inside Egypt, $1/$3 everywhere else — as
 * published figures rather than conversions.
 *
 * What has *not* changed is the guarantee. Everything price-related still
 * arrives already resolved, formatted and decided by the server. This component
 * never calculates an amount and never sends one: the request body carries a
 * plan id, a method, and (in Egypt) a wallet number. `/api/pay/card` and
 * `/api/pay/wallet` re-derive the amount from the same tier table on their own
 * side, so a tampered body changes nothing about what is charged.
 *
 * ------------------------------------------------------------------
 * Why the payment methods are a server answer too
 * ------------------------------------------------------------------
 * `allowedMethods` comes from the same response. Mobile wallets are Egypt-only
 * — Vodafone Cash and its peers settle against Egyptian mobile numbers, and
 * there is nothing a US customer could type into that field that would work —
 * so the wallet option is rendered *only* when the server lists it.
 *
 * The list is not a hint this component may second-guess in either direction.
 * It cannot show a method the server withheld, and `/api/pay/wallet` answers
 * 403 to anyone who posts to it from outside Egypt regardless of what was
 * rendered. The interface is the weakest of the three enforcement points, which
 * is exactly why it is not the only one.
 *
 * ------------------------------------------------------------------
 * The figures on a card are distinct claims
 * ------------------------------------------------------------------
 *   `perMonthDisplay` — the same price normalised to a month. Not a saving,
 *      just the figure in a unit comparable across plans.
 *
 *   `savingsVsBaseline` — "cheaper than the weekly plan". Arithmetic over two
 *      prices charged right now, so true by construction, and worded as a
 *      comparison rather than as a discount.
 *
 * There is deliberately no struck-through "was" price any more. The regional
 * tiers have no former price to state, and a reference price is a regulated
 * factual claim — so rather than carry rendering for a figure nothing can
 * legitimately produce, it is gone. Reinstating it means giving the tier table
 * a real, administered reference price first.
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
 * The per-card "Choose this plan" affordance is therefore a `<span>`, not a
 * nested `<button>` — a button inside a label is both invalid and a second tab
 * stop for an action the label already performs.
 */

/**
 * Mirrors the names in lib/premium/countries.ts.
 *
 * `paymob_card` and `paypal` are both "a card", and keeping them distinct is
 * what lets the server say "cards, but only through PayPal" for a reader in
 * France without this component having to know why.
 */
type PaymentMethod = "paymob_card" | "paymob_wallet" | "paypal";
type Gateway = "paymob" | "paypal";

/** The Paymob-specific choice this component still presents: card or wallet. */
type PaymobMethod = "card" | "wallet";

/** One plan card, exactly as `/api/pay/pricing` returns it. */
export type PlanCardData = {
  id: string;
  name: string;
  description: string | null;
  interval: BillingInterval;
  /** Localised, formatted, resolved server-side. The figure that will be charged. */
  priceDisplay: string;
  currency: string;
  amountMinor: number;
  /** Lowest normalised cost per day among the plans on offer. */
  isBestValue: boolean;
  /** This plan's cost expressed per month. Null when it would restate the price. */
  perMonthDisplay: string | null;
  /** Truthful comparison against the costliest plan. Null when there is none. */
  savingsVsBaseline: { percent: number; baselineName: string } | null;
  /** True when the tier currency could not be settled and the charge was re-denominated. */
  isFallback: boolean;
  requestedCurrency: string | null;
  /** The USD figure PayPal bills, which is never the regional tier. */
  usdDisplay: string;
};

type PricingResponse = {
  region: "EG" | "INTL";
  country: string | null;
  currency: string;
  /** Every method this country may use, named per gateway. Server-decided. */
  paymentMethods: PaymentMethod[];
  /** The gateways behind them, de-duplicated. Server-decided. */
  gateways: Gateway[];
  plans: PlanCardData[];
};

/**
 * The feature list printed inside one plan card.
 *
 * Built from `<span role="list">` rather than a real `<ul>` on purpose. A paid
 * card's whole body sits inside the `<label>` that acts as its radio, and a
 * `<label>`'s content model is phrasing content — a `<ul>` there is invalid
 * markup, which browsers recover from by moving it out of the label and
 * silently breaking the click target for the plan. The ARIA roles give a screen
 * reader the same list semantics without that risk, and the free card (which is
 * not a label) uses the identical component so all three cards announce alike.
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

/** Placeholder cards while the region and its prices are being resolved. */
function PlanSkeleton({ label }: { label: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
    >
      <span className="sr-only">{label}</span>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          aria-hidden="true"
          className="h-[420px] animate-pulse rounded-[24px] border border-white/[0.07] bg-white/[0.02]"
        />
      ))}
    </div>
  );
}

export default function PremiumPlans({
  /** Present when the visitor arrived from a specific locked legend. */
  legendId,
}: {
  legendId?: string;
}) {
  const t = useT();
  const { lang } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loading: authLoading } = useAuth();

  // Membership state, decided by the server. This page is where someone whose
  // payment stranded would come to pay a second time, so the repair runs here
  // as well as on the profile — charging a customer twice for the same access
  // is the worst outcome this whole system could produce.
  const { ready: premiumReady, status: premium, refresh } = usePremiumStatus();
  useRecoverPayments(premiumReady && !premium.isPremium, refresh);

  // ---- Regional pricing -----------------------------------------------
  const [pricing, setPricing] = useState<PricingResponse | null>(null);
  const [pricingFailed, setPricingFailed] = useState(false);

  const [selected, setSelected] = useState<string>("");
  const [method, setMethod] = useState<PaymobMethod>("card");
  const [gateway, setGateway] = useState<Gateway>("paymob");
  const [walletNumber, setWalletNumber] = useState("");
  const [walletError, setWalletError] = useState<string | null>(null);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  /**
   * The open card dialog, or null.
   *
   * Held here rather than inside the dialog so closing it is a single state
   * change and the iframe is genuinely unmounted. A hidden iframe left in the
   * document keeps a live payment session alive behind a page the customer
   * believes they have left.
   */
  const [cardPayment, setCardPayment] = useState<{
    iframeUrl: string;
    transactionId: string;
    amountLabel: string;
  } | null>(null);

  // Acceptance of the Terms, Privacy Policy and Premium subscription scope,
  // taken again here rather than relied on from registration. The scope
  // document is the one that says what the money buys, so the moment it has to
  // be agreed is the moment money changes hands — and an account created before
  // that document existed carries no acceptance of it at all.
  const [consented, setConsented] = useState(false);
  const [consentTouched, setConsentTouched] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    // `no-store` on both sides. The response varies by the visitor's country,
    // and a cached Egyptian price list served to an international visitor would
    // be a discount handed out by infrastructure.
    fetch(`/api/pay/pricing?lang=${lang}`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
      .then((data: PricingResponse) => {
        setPricing(data);
        setPricingFailed(data.plans.length === 0);

        // Default to the best-value plan — chosen from real price data rather
        // than by hard-coding an index into the list.
        setSelected(
          (current) =>
            current || data.plans.find((p) => p.isBestValue)?.id || data.plans[0]?.id || ""
        );

        // Never leave a method selected that this region is not offered. An
        // Egyptian visitor who picks the wallet and then loads the page from
        // abroad would otherwise sit on a hidden selection and post to an
        // endpoint that answers 403.
        setMethod((current) =>
          data.paymentMethods.includes(current === "wallet" ? "paymob_wallet" : "paymob_card")
            ? current
            : "card"
        );

        // Same rule for the gateway. An Egyptian visitor who chose Paymob and
        // then loads the page from abroad would otherwise sit on a hidden
        // selection whose endpoints answer 403.
        setGateway((current) =>
          data.gateways.includes(current) ? current : (data.gateways[0] ?? "paypal")
        );
      })
      .catch((cause) => {
        if (controller.signal.aborted) return;
        console.error("[premium] could not load pricing", cause);
        setPricingFailed(true);
      });

    return () => controller.abort();
  }, [lang]);

  /**
   * Returning from a wallet payment.
   *
   * `/api/pay/callback` has already reconciled against Paymob by the time it
   * redirects here, so this only has to re-read membership and say so. It is
   * deliberately not the thing that decides the payment succeeded — the
   * parameter is on a URL the customer could have typed, and everything it
   * changes is what this page says about state the server already holds.
   */
  const paymentStatus = searchParams.get("status");
  const returnedPaid = paymentStatus === "success";

  // The effect re-reads membership and nothing else. Deriving the message from
  // the URL rather than copying it into state keeps this to one render: state
  // set synchronously inside an effect is a cascading render, and the value is
  // a pure function of a parameter that is already here.
  useEffect(() => {
    if (returnedPaid) void refresh();
  }, [returnedPaid, refresh]);

  const plans = pricing?.plans ?? [];
  const paymentMethods = pricing?.paymentMethods ?? [];
  const allowedGateways = pricing?.gateways ?? [];
  const usingPaypal = gateway === "paypal" && allowedGateways.includes("paypal");

  // The Paymob half, translated into the card/wallet choice this component
  // renders. Derived from the server list rather than from the country, so
  // this file contains no country test at all.
  const allowedMethods: PaymobMethod[] = [
    ...(paymentMethods.includes("paymob_card") ? (["card"] as const) : []),
    ...(paymentMethods.includes("paymob_wallet") ? (["wallet"] as const) : []),
  ];
  const walletAllowed = allowedMethods.includes("wallet");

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

  const intervalLabel: Record<BillingInterval, string> = {
    week: t.premium.perWeek,
    month: t.premium.perMonth,
    year: t.premium.perYear,
  };

  const active = plans.find((p) => p.id === selected) ?? null;

  const startCheckout = useCallback(async () => {
    setError(null);
    setWalletError(null);

    // Before anything else, including the sign-in detour: consent is a
    // precondition of the whole transaction, not a step inside it.
    if (!consented) {
      setConsentTouched(true);
      return;
    }

    // Not signed in: send them through the existing auth flow and bring them
    // back here afterwards, rather than failing the request at the server. The
    // parameter is `redirect` because that is what LoginScreen already reads
    // (and what lib/auth/safeRedirect.ts validates) — inventing a second
    // convention here would silently drop the return journey.
    if (!user) {
      const back = withLang(legendId ? `/premium?legend=${legendId}` : "/premium", lang);
      router.push(withLang(`/login?redirect=${encodeURIComponent(back)}`, lang));
      return;
    }

    if (!active) return;

    const wallet = method === "wallet";

    // Checked here so a typo costs no round trip and produces no abandoned
    // transaction row. The identical rule runs again in `/api/pay/wallet` —
    // this one is a convenience, that one is the check that counts.
    let normalisedWallet: string | null = null;
    if (wallet) {
      // Defence in depth against a stale selection: if the server did not offer
      // the wallet, do not post to it at all.
      if (!walletAllowed) {
        setMethod("card");
        return;
      }
      normalisedWallet = normaliseEgyptianWalletNumber(walletNumber);
      if (!normalisedWallet) {
        setWalletError(t.premium.walletNumberInvalid);
        return;
      }
    }

    setBusy(true);
    try {
      const response = await fetch(wallet ? "/api/pay/wallet" : "/api/pay/card", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // A plan id, a language, and (for a wallet) a phone number. No amount,
        // no currency, no country — the server derives all three, and would
        // ignore them here if they were sent.
        body: JSON.stringify({
          plan: active.id,
          lang,
          ...(wallet ? { walletNumber: normalisedWallet } : {}),
        }),
      });

      const body = (await response.json()) as {
        iframeUrl?: string;
        redirectUrl?: string;
        transactionId?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        // A wallet number the server rejected belongs beside the field, not in
        // the page-level error line.
        if (body.error === "invalid_wallet_number") {
          setWalletError(body.message ?? t.premium.walletNumberInvalid);
        } else {
          setError(body.message ?? t.premium.errorGeneric);
        }
        setBusy(false);
        return;
      }

      // A wallet payment has to leave: the PIN is approved on Paymob's own
      // page (or in the wallet app), and there is nothing to embed. Leaving
      // `busy` set keeps the button disabled while the browser unloads.
      if (wallet) {
        if (!body.redirectUrl) {
          setError(t.premium.errorGeneric);
          setBusy(false);
          return;
        }
        window.location.href = body.redirectUrl;
        return;
      }

      // A card payment stays here. The customer never leaves the site: the
      // form opens in a dialog over this page, and settlement is established
      // by polling the server rather than by watching the frame.
      if (!body.iframeUrl || !body.transactionId) {
        setError(t.premium.errorGeneric);
        setBusy(false);
        return;
      }

      setCardPayment({
        iframeUrl: body.iframeUrl,
        transactionId: body.transactionId,
        amountLabel: active.priceDisplay,
      });
      setBusy(false);
    } catch {
      setError(t.premium.errorGeneric);
      setBusy(false);
    }
  }, [
    active,
    consented,
    lang,
    legendId,
    method,
    router,
    t,
    user,
    walletAllowed,
    walletNumber,
  ]);

  /**
   * Settlement confirmed by the server. Close the dialog, re-read membership
   * so the page reflects it, and put ?status=success on the URL — which is
   * both what the brief asks for and what makes a reload land on a confirmed
   * state rather than back on the price list.
   */
  const handlePaid = useCallback(() => {
    setCardPayment(null);
    setNotice(t.premium.paySuccessNote);
    void refresh();
    router.replace(withLang("/premium?status=success", lang), { scroll: false });
  }, [lang, refresh, router, t]);

  /**
   * Closing abandons the attempt; it does not cancel the payment. A card
   * authorised a moment before the customer clicked away is still authorised,
   * and the webhook will still activate it — so the note says so instead of
   * implying a close button can undo a charge. One last check catches the
   * customer who paid and closed the dialog before the poll came round.
   */
  const handleCloseCard = useCallback(() => {
    setCardPayment(null);
    setNotice(t.premium.payClosedNote);
    void refresh();
  }, [refresh, t]);

  if (pricingFailed) {
    return (
      <p className="rounded-2xl border border-dashed border-white/12 bg-white/[0.02] px-6 py-10 text-center text-sm text-neutral-400">
        {t.premium.plansUnavailable}
      </p>
    );
  }

  if (!pricing) {
    return <PlanSkeleton label={t.premium.pricesLoading} />;
  }

  return (
    <div>
      {/* ---- Current membership ------------------------------------- */}
      {/* Rendered only once the server has answered, and only from its answer.
          Someone who is already a member should not be sold to as though they
          were not — and should be told plainly that paying again extends their
          access rather than replacing it, which is exactly what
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
              A card, not a choice. There is no plan behind it and no amount to
              charge, so making it a fourth radio would put an option in the
              group that checkout would reject — and would imply the reader has
              to select something before they can read anything, which is the
              opposite of what it says.

              It is listed first because it is where every reader already is:
              the two paid cards only mean something next to what is free. */}
          <div className="relative flex h-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.02] p-6 md:p-7">
            <span className="flex min-h-[24px] flex-wrap items-center gap-2">
              {/* Shown only once the server has answered, and only to someone it
                  says is not a member — a subscriber must not be told the free
                  tier is their current plan. */}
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

            {/* Occupies the same slot as the paid cards' per-month block, so all
                three price blocks sit on one line across the row. */}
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
                    card so it can bleed outside the border without the card's
                    own overflow clipping it. */}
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
                      poster frame uses, so a plan card and a premium legend card
                      are recognisably the same material. */}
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
                  </span>

                  <span className="mt-5 font-heading text-[19px] font-black text-white">
                    {plan.name}
                  </span>
                  <span className="mt-1.5 text-[12px] font-semibold tracking-wide text-neutral-500">
                    {t.premium.billedOnce[plan.interval]}
                  </span>

                  {/* ---- Price block ---- */}
                  <span className="mt-5 flex flex-wrap items-baseline gap-x-2">
                    <span className="font-heading text-[38px] leading-none font-black text-accent-gold">
                      {/* The headline is whatever this reader will actually be
                          charged, which the chosen gateway decides. */}
                      {usingPaypal ? plan.usdDisplay : plan.priceDisplay}
                    </span>
                    <span className="text-[12.5px] text-neutral-400">
                      {intervalLabel[plan.interval]}
                    </span>
                  </span>

                  {!usingPaypal && plan.perMonthDisplay && (
                    <span className="mt-3 block text-[12.5px] font-semibold text-neutral-300">
                      {t.premium.perMonthEquivalent(plan.perMonthDisplay)}
                    </span>
                  )}

                  {/* A comparison between two live prices, worded as one. Not a
                      discount, and never presented as a former price. */}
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
                      every card regardless of how many lines each list runs to
                      — the three buttons stay on one line across the row. */}
                  <PlanFeatures
                    heading={t.premium.planFeaturesHeading}
                    features={t.premium.planFeatures[plan.interval]}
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

      {/* ---- Gateway ---------------------------------------------------
          Rendered only where there is a genuine choice. Outside the Arab
          world the server offers PayPal alone, and drawing a one-option
          chooser would tell that reader they have a decision to make about
          something that was never on offer. */}
      {allowedGateways.length > 1 && (
        <fieldset className="mt-10 border-0 p-0">
          <legend className="text-[10px] font-bold tracking-[0.2em] text-neutral-500 uppercase">
            {t.premium.gatewayHeading}
          </legend>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {allowedGateways.map((option) => {
              const isSelected = option === gateway;
              return (
                <label key={option} className="group relative block cursor-pointer focus-within:outline-none">
                  <input
                    type="radio"
                    name="payment-gateway"
                    value={option}
                    checked={isSelected}
                    onChange={() => {
                      setGateway(option);
                      setError(null);
                    }}
                    className="peer sr-only"
                  />
                  <span
                    className={`flex items-start gap-3 rounded-[18px] border p-4 transition-all duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-accent-gold/70 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background ${
                      isSelected
                        ? "border-accent-gold/55 bg-accent-gold/[0.07]"
                        : "border-white/10 bg-white/[0.02] hover:border-accent-gold/30"
                    }`}
                  >
                    <span className="block">
                      <span className={`block text-[13.5px] font-bold ${isSelected ? "text-white" : "text-neutral-300"}`}>
                        {option === "paypal" ? t.premium.gatewayPaypal : t.premium.gatewayPaymob}
                      </span>
                      <span className="mt-1 block text-[11.5px] leading-relaxed text-neutral-500">
                        {option === "paypal"
                          ? t.premium.gatewayPaypalHint
                          : t.premium.gatewayPaymobHint}
                      </span>
                    </span>
                    {isSelected && (
                      <CheckIcon className="ms-auto mt-[2px] h-3.5 w-3.5 shrink-0 text-accent-gold" />
                    )}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* ---- Payment method ------------------------------------------
          Rendered only when there is more than one to choose between. A single
          radio in a group of one is not a choice, and drawing it as though it
          were tells an international reader they have a decision to make about
          something that was never on offer. When only cards are available the
          method is simply stated below, beside the charge. */}
      {!usingPaypal && allowedMethods.length > 1 && (
        <fieldset className="mt-10 border-0 p-0">
          <legend className="text-[10px] font-bold tracking-[0.2em] text-neutral-500 uppercase">
            {t.premium.paymentMethodHeading}
          </legend>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {allowedMethods.map((option) => {
              const isSelected = option === method;
              const Icon = option === "wallet" ? WalletIcon : CardIcon;

              return (
                <label
                  key={option}
                  className="group relative block cursor-pointer focus-within:outline-none"
                >
                  <input
                    type="radio"
                    name="payment-method"
                    value={option}
                    checked={isSelected}
                    onChange={() => {
                      setMethod(option);
                      setWalletError(null);
                    }}
                    className="peer sr-only"
                  />
                  <span
                    className={`flex items-start gap-3 rounded-[18px] border p-4 transition-all duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-accent-gold/70 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background ${
                      isSelected
                        ? "border-accent-gold/55 bg-accent-gold/[0.07]"
                        : "border-white/10 bg-white/[0.02] hover:border-accent-gold/30"
                    }`}
                  >
                    <Icon
                      className={`mt-[2px] h-4 w-4 shrink-0 ${
                        isSelected ? "text-accent-gold" : "text-neutral-500"
                      }`}
                    />
                    <span className="block">
                      <span
                        className={`block text-[13.5px] font-bold ${
                          isSelected ? "text-white" : "text-neutral-300"
                        }`}
                      >
                        {option === "wallet" ? t.premium.methodWallet : t.premium.methodCard}
                      </span>
                      <span className="mt-1 block text-[11.5px] leading-relaxed text-neutral-500">
                        {option === "wallet"
                          ? t.premium.methodWalletHint
                          : t.premium.methodCardHint}
                      </span>
                    </span>
                    {isSelected && (
                      <CheckIcon className="ms-auto mt-[2px] h-3.5 w-3.5 shrink-0 text-accent-gold" />
                    )}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* ---- Wallet number -------------------------------------------
          Gated on `walletAllowed` as well as on the current selection. The
          second condition alone would be enough today, but the field is the one
          piece of this page that must never appear outside Egypt, so it does
          not depend on a single boolean staying correct. */}
      {!usingPaypal && walletAllowed && method === "wallet" && (
        <div className="mt-5 rounded-[18px] border border-white/[0.08] bg-white/[0.02] px-5 py-4">
          <label
            htmlFor="wallet-number"
            className="block text-[12.5px] font-bold text-neutral-200"
          >
            {t.premium.walletNumberLabel}
          </label>
          <input
            id="wallet-number"
            name="wallet-number"
            // `tel` rather than `number`: a leading zero is significant here and
            // a numeric input would happily strip it, and this brings up the
            // phone keypad on a handset.
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            dir="ltr"
            placeholder="01012345678"
            maxLength={16}
            value={walletNumber}
            onChange={(event) => {
              setWalletNumber(event.target.value);
              if (walletError) setWalletError(null);
            }}
            aria-invalid={walletError ? true : undefined}
            aria-describedby={walletError ? "wallet-number-error" : "wallet-number-hint"}
            className={`mt-2.5 w-full rounded-xl border bg-black/30 px-4 py-2.5 text-[14px] text-white transition-colors placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-accent-gold/60 ${
              walletError ? "border-red-400/60" : "border-white/12"
            }`}
          />
          {walletError ? (
            <p id="wallet-number-error" role="alert" className="mt-2 text-[12px] text-red-300">
              {walletError}
            </p>
          ) : (
            <p id="wallet-number-hint" className="mt-2 text-[12px] text-neutral-500">
              {t.premium.walletNumberHint}
            </p>
          )}
          <p className="mt-3 text-[12px] leading-relaxed text-neutral-500">
            {t.premium.walletRedirectNote}
          </p>
        </div>
      )}

      {/* The exact charge, stated before the button. Required by the rule that
          we never display one currency and charge another — when the tier
          currency cannot be processed, the substitution is spelled out rather
          than applied silently. */}
      {/* The exact charge, and it depends on the gateway.

          PayPal bills the plan’s USD list price — a PayPal plan’s currency
          is fixed when the plan is created and no regional tier applies to
          it. Paymob bills the regional figure. Showing the Paymob price
          above a PayPal button would be quoting one currency and charging
          another, which is the one thing this codebase refuses to do, so the
          line switches with the gateway rather than being written once. */}
      {active && (
        <p className="mt-8 text-[14.5px] leading-relaxed text-neutral-200">
          {usingPaypal
            ? t.premium.chargedNotice(active.usdDisplay)
            : active.isFallback
              ? t.premium.fallbackNotice(active.priceDisplay)
              : t.premium.chargedNotice(active.priceDisplay)}
        </p>
      )}

      {(notice ?? (returnedPaid ? t.premium.paySuccessNote : null)) && (
        <p
          role="status"
          className="mt-4 rounded-xl border border-emerald-300/30 bg-emerald-300/[0.06] px-4 py-3 text-[13.5px] text-emerald-200"
        >
          {notice ?? t.premium.paySuccessNote}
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
          stated — so the last two things read before paying are the amount and
          what the amount is for. */}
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

      {/* ---- PayPal ---------------------------------------------------
          The SDK renders its own button, so ours is replaced rather than
          sitting beside it — two pay buttons is two ways to be charged, and
          only one of them would work. Consent is still required first: the
          overlay keeps the SDK button unclickable until the box is ticked,
          because PayPal’s button cannot be intercepted by our own handler. */}
      {usingPaypal ? (
        <div className="mt-6">
          {!user ? (
            <Button
              variant="accent"
              onClick={startCheckout}
              disabled={authLoading}
              className="w-full sm:w-auto"
            >
              {t.premium.signInFirst}
            </Button>
          ) : (
            <>
              <PayPalPayButton
                planId={selected}
                disabled={!consented || !active}
                onPaid={handlePaid}
                onError={setError}
              />
              <p className="mt-3 text-[12px] leading-relaxed text-neutral-500">
                {t.premium.paypalRenewNote}
              </p>
            </>
          )}
        </div>
      ) : (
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
                ? // Paying again extends the existing subscription — see
                  // activate_payment, which adds the period to the current
                  // expiry rather than starting over. The label says so.
                  t.premium.extendCta
                : t.premium.checkoutCta}
        </Button>

        {busy && (
          <span aria-live="polite" className="text-[13px] text-neutral-400">
            {t.premium.processing}
          </span>
        )}
      </div>
      )}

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

      {/* The card form, over this page rather than instead of it. Mounted only
          while a payment is in progress so the iframe is torn down on close. */}
      {cardPayment && (
        <PaymobCardModal
          iframeUrl={cardPayment.iframeUrl}
          transactionId={cardPayment.transactionId}
          amountLabel={cardPayment.amountLabel}
          onClose={handleCloseCard}
          onPaid={handlePaid}
        />
      )}
    </div>
  );
}
