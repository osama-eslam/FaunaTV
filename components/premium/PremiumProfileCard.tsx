"use client";

import { LinkButton } from "@/components/ui/Button";
import { CrownIcon, CheckIcon } from "@/components/ui/Icon";
import { useT } from "@/lib/i18n/useT";
import { useLanguage } from "@/lib/i18n/language";
import { usePremiumStatus } from "@/lib/premium/usePremiumStatus";
import { useRecoverPayments } from "@/lib/premium/useRecoverPayments";

/**
 * The reader's Premium standing, on their profile.
 *
 * Two states, both real: a member sees their membership as an identity — crown,
 * plan, renewal date — and a free reader sees a plain, unpushy route to one.
 * Neither is an error state and neither is a banner ad.
 *
 * The status comes from app/api/premium/status/route.ts, which reads the
 * session cookie server-side. Nothing here decides who is premium.
 *
 * While the answer is in flight the component renders a skeleton rather than
 * the free-tier card. Showing "Free account" to a subscriber for half a second
 * on every profile visit would be a small, repeated insult to someone who is
 * paying.
 */
export default function PremiumProfileCard() {
  const t = useT();
  const { lang } = useLanguage();
  const { ready, status, refresh } = usePremiumStatus();

  // If this reader paid and was never upgraded — a webhook that never arrived,
  // a tab closed before the redirect — put it right now, while they are
  // looking at the very card that would otherwise say "Free account".
  useRecoverPayments(ready && !status.isPremium, refresh);

  if (!ready) {
    return <div className="skeleton mt-6 h-[132px] w-full rounded-2xl" />;
  }

  /**
   * `purchasedLegends` counts the entitlements this reader holds.
   *
   * Kept, and still shown, although buying a single legend is no longer
   * offered. The count is non-zero for exactly two people: someone who bought
   * one before the product was withdrawn, and someone an administrator granted
   * access to. Hiding it would make a reader's real, paid-for access invisible
   * on the one page that is supposed to account for it. The label says
   * "unlocked on your account", which is true of both and advertises nothing.
   */
  const { isPremium, subscription, purchasedLegends: unlockedLegends } = status;

  const expiryLabel = subscription
    ? new Intl.DateTimeFormat(lang === "ar" ? "ar" : "en", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(new Date(subscription.expiresAt))
    : null;

  const planName = subscription
    ? (lang === "en" ? subscription.planNameEn : subscription.planNameAr) ?? null
    : null;

  // ---- Premium member -------------------------------------------------
  if (isPremium) {
    return (
      <section
        aria-labelledby="premium-status-heading"
        className="relative mt-6 overflow-hidden rounded-2xl border border-accent-gold/30 bg-gradient-to-b from-accent-gold/[0.09] to-accent-gold/[0.02] p-6 shadow-[0_24px_60px_-34px_rgba(0,0,0,0.9),inset_0_1px_0_0_rgba(221,192,138,0.14)] md:p-7"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-gold/50 to-transparent"
        />

        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="flex min-w-0 items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent-gold/40 bg-accent-gold/10 shadow-[0_0_30px_-10px_rgba(201,169,106,0.55)]">
              <CrownIcon className="h-5 w-5 text-accent-gold" />
            </span>

            <div className="min-w-0">
              <h2
                id="premium-status-heading"
                className="font-heading text-lg font-black text-white"
              >
                {t.premium.profilePremium}
              </h2>
              <p className="mt-1 text-[13.5px] leading-relaxed text-neutral-300">
                {t.premium.profilePremiumBody}
              </p>

              {/* Status chips. Each carries an icon or a word as well as a
                  colour, so none of this depends on colour alone. */}
              <ul className="mt-4 flex flex-wrap gap-2">
                <li className="inline-flex items-center gap-1.5 rounded-full border border-accent-gold/30 bg-black/30 px-2.5 py-1 text-[11px] font-semibold text-accent-gold">
                  <CheckIcon className="h-3 w-3" />
                  {t.premium.statusActive}
                </li>
                <li className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-neutral-300">
                  {t.premium.adFreeLabel}
                </li>
                {unlockedLegends > 0 && (
                  <li className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-neutral-300">
                    {t.premium.profileUnlockedLegends(unlockedLegends)}
                  </li>
                )}
              </ul>
            </div>
          </div>

          <LinkButton href="/premium/collection" variant="secondary" size="sm">
            {t.premium.exploreCollection}
          </LinkButton>
        </div>

        {(planName || expiryLabel) && (
          <dl className="mt-6 grid gap-3 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
            {planName && (
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[12.5px] text-neutral-400">{t.premium.planLabel}</dt>
                <dd className="text-[13px] font-bold text-white">{planName}</dd>
              </div>
            )}
            {expiryLabel && (
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[12.5px] text-neutral-400">{t.premium.renewsOn}</dt>
                <dd className="text-[13px] font-bold text-white">{expiryLabel}</dd>
              </div>
            )}
          </dl>
        )}
      </section>
    );
  }

  // ---- Free reader ----------------------------------------------------
  return (
    <section
      aria-labelledby="premium-status-heading"
      className="relative mt-6 overflow-hidden rounded-2xl border border-white/10 p-6 md:p-7"
    >
      <div className="card-glass absolute inset-0" aria-hidden="true" />

      <div className="relative flex flex-wrap items-start justify-between gap-5">
        <div className="flex min-w-0 items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]">
            <CrownIcon className="h-5 w-5 text-neutral-500" />
          </span>

          <div className="min-w-0">
            <h2 id="premium-status-heading" className="font-heading text-lg font-black text-white">
              {t.premium.profileFree}
            </h2>
            <p className="mt-1 max-w-md text-[13.5px] leading-relaxed text-neutral-400">
              {t.premium.profileFreeBody}
            </p>

            {/* Someone holding an entitlement is not a subscriber, but they are
                not empty-handed either — saying so avoids a card that reads as
                though the access they hold never happened. */}
            {unlockedLegends > 0 && (
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-accent-gold/25 bg-accent-gold/[0.06] px-2.5 py-1 text-[11px] font-semibold text-accent-gold">
                <CheckIcon className="h-3 w-3" />
                {t.premium.profileUnlockedLegends(unlockedLegends)}
              </p>
            )}
          </div>
        </div>

        <LinkButton href="/premium" variant="accent" size="sm">
          {t.premium.subscribeCta}
        </LinkButton>
      </div>
    </section>
  );
}
