"use client";

import { useEffect, useState } from "react";
import { LinkButton } from "@/components/ui/Button";
import { CrownIcon, CheckIcon } from "@/components/ui/Icon";
import { useT } from "@/lib/i18n/useT";
import { useLanguage } from "@/lib/i18n/language";
import { usePremiumStatus } from "@/lib/premium/usePremiumStatus";
import type { PaymentStatus } from "@/lib/premium/types";

/**
 * The post-checkout outcome screen.
 *
 * Status is never taken from the query string Paymob appends to the redirect,
 * which the user controls. Someone who types `?success=true` sees whatever
 * their payment actually did.
 *
 * ------------------------------------------------------------------
 * What the polling now does
 * ------------------------------------------------------------------
 * It used to read `payment_transactions.status` directly, which only becomes
 * `paid` once the webhook lands. When the webhook never landed — the failure
 * actually observed on the live account — this screen told a customer whose
 * money had been captured that their payment was still being confirmed, for
 * as long as they were willing to sit there.
 *
 * So each tick calls `/api/premium/reconcile`, which asks *Paymob* about this
 * transaction, verifies the amount and currency, and activates through the
 * same atomic RPC the webhook uses. The answer therefore no longer depends on
 * a notification arriving at all. The server already reconciled once before
 * this component rendered, so in the normal case the first paint is final and
 * no polling happens.
 *
 * Bounded deliberately: an unbounded poll on a payment that genuinely failed
 * would spin forever, and each tick is a call to Paymob. After the attempts
 * are exhausted the page settles on the pending message, which tells the
 * truth — the payment is with the provider and is not yet decided.
 *
 * Every outcome is a real, styled state on a real route. There is no path
 * through checkout that lands on a 404, and none that leaves the reader
 * guessing whether they were charged.
 */

const POLL_INTERVAL_MS = 3000;
const MAX_POLLS = 8; // ~24 seconds

type Outcome = "paid" | "pending" | "failed" | "cancelled";

function toOutcome(status: PaymentStatus | null): Outcome {
  switch (status) {
    case "paid":
      return "paid";
    case "cancelled":
      return "cancelled";
    case "failed":
    case "expired":
      return "failed";
    default:
      // pending, processing, refunded, or unknown — all still "in progress"
      // from the customer's point of view at this moment.
      return "pending";
  }
}

export default function PremiumResult({
  transactionId,
  initialStatus,
}: {
  transactionId: string | null;
  initialStatus: PaymentStatus | null;
}) {
  const t = useT();
  const { lang } = useLanguage();
  const [status, setStatus] = useState<PaymentStatus | null>(initialStatus);
  const [polls, setPolls] = useState(0);

  const { status: premium, refresh } = usePremiumStatus();

  const outcome = toOutcome(status);
  const settled = outcome === "paid" || outcome === "failed" || outcome === "cancelled";

  useEffect(() => {
    if (!transactionId || settled || polls >= MAX_POLLS) return;

    const timer = setTimeout(async () => {
      try {
        const response = await fetch("/api/premium/reconcile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          cache: "no-store",
          // The id is a lookup key, not a claim. The server takes the user
          // from the session and refuses any transaction that is not theirs.
          body: JSON.stringify({ transactionId }),
        });
        if (response.ok) {
          const body = (await response.json()) as { status?: PaymentStatus | null };
          if (body.status) setStatus(body.status);
        }
      } catch {
        // Transient failure — the next tick tries again.
      }
      setPolls((n) => n + 1);
    }, POLL_INTERVAL_MS);

    return () => clearTimeout(timer);
  }, [transactionId, settled, polls]);

  // The status endpoint was very likely queried before the webhook activated
  // the subscription, so its cached answer is stale exactly once: at the
  // moment the transaction flips to paid. Re-ask, so the panel below can name
  // the plan and its renewal date instead of showing a bare confirmation.
  useEffect(() => {
    if (outcome === "paid") refresh();
  }, [outcome, refresh]);

  const expiryLabel = premium.subscription
    ? new Intl.DateTimeFormat(lang === "ar" ? "ar" : "en", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(new Date(premium.subscription.expiresAt))
    : null;

  const planName = premium.subscription
    ? (lang === "en" ? premium.subscription.planNameEn : premium.subscription.planNameAr) ?? null
    : null;

  return (
    <main className="relative z-10 flex flex-1 items-center justify-center px-5 py-28 sm:px-6 md:py-36">
      {/* Warm wash behind the panel, matched to the other premium surfaces. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-[0.16]"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
        }}
      />

      <div className="relative w-full max-w-xl">
        {!transactionId ? (
          <div className="rounded-[28px] border border-white/12 bg-white/[0.02] p-8 text-center md:p-10">
            <p className="text-[15px] text-neutral-300">{t.premium.resultNotFound}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <LinkButton href="/premium" variant="accent" size="sm">
                {t.premium.pageEyebrow}
              </LinkButton>
              <LinkButton href="/" variant="secondary" size="sm">
                {t.premium.backToArchive}
              </LinkButton>
            </div>
          </div>
        ) : (
          <div
            className={`relative overflow-hidden rounded-[28px] border p-8 text-center backdrop-blur-xl md:p-12 ${
              outcome === "paid"
                ? "border-accent-gold/35 bg-gradient-to-b from-accent-gold/[0.09] to-black/40 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.95),inset_0_1px_0_0_rgba(221,192,138,0.16)]"
                : "border-white/12 bg-white/[0.02]"
            }`}
          >
            {outcome === "paid" && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-gold/60 to-transparent"
              />
            )}

            {/* ---- The seal ---------------------------------------------- */}
            {outcome === "paid" && (
              <div className="relative mx-auto mb-7 flex h-20 w-20 items-center justify-center">
                <span
                  aria-hidden="true"
                  className="animate-glow-breathe absolute inset-0 rounded-full bg-accent-gold/25 blur-2xl"
                />
                <span className="animate-premium-seal relative flex h-20 w-20 items-center justify-center rounded-full border border-accent-gold/45 bg-gradient-to-b from-accent-gold/20 to-transparent shadow-[0_0_50px_-12px_rgba(201,169,106,0.6)]">
                  <CrownIcon className="h-9 w-9 text-accent-gold" />
                </span>
              </div>
            )}

            {/* aria-live so the state change from pending to paid is announced
                rather than silently swapped under a screen reader. */}
            <div aria-live="polite">
              {outcome === "paid" && (
                <p className="text-[11px] font-bold tracking-[0.26em] text-accent-gold uppercase">
                  {t.premium.successEyebrow}
                </p>
              )}

              <h1
                className={`font-heading font-black text-white ${
                  outcome === "paid"
                    ? "mt-4 text-[28px] leading-tight md:text-[38px]"
                    : "text-2xl md:text-3xl"
                }`}
              >
                {outcome === "paid" ? t.premium.successHeadline : t.premium.resultTitle[outcome]}
              </h1>

              {/* No longer branches on what was bought. A subscription is the
                  only thing this screen can be confirming, and the membership
                  summary below states the plan and the date from the server's
                  own answer rather than from the transaction row. */}
              <p className="mx-auto mt-4 max-w-md text-[14.5px] leading-[1.9] text-neutral-300">
                {outcome === "paid" ? t.premium.successBody : t.premium.resultBody[outcome]}
              </p>
            </div>

            {/* ---- Membership summary ------------------------------------ */}
            {/* Rendered only once the status endpoint confirms an active
                subscription — a receipt for something the server agrees is
                real, not an echo of the redirect. */}
            {outcome === "paid" && premium.isPremium && (
              <dl className="mx-auto mt-8 grid max-w-sm gap-px overflow-hidden rounded-2xl border border-accent-gold/20 bg-accent-gold/[0.04] text-start">
                <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <dt className="text-[12.5px] text-neutral-400">{t.premium.planLabel}</dt>
                  <dd className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-white">
                    <CheckIcon className="h-3.5 w-3.5 text-accent-gold" />
                    {planName ?? t.premium.statusActive}
                  </dd>
                </div>
                {expiryLabel && (
                  <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] px-5 py-3.5">
                    <dt className="text-[12.5px] text-neutral-400">{t.premium.renewsOn}</dt>
                    <dd className="text-[13.5px] font-bold text-white">{expiryLabel}</dd>
                  </div>
                )}
              </dl>
            )}

            {outcome === "pending" && polls < MAX_POLLS && (
              <div
                aria-hidden="true"
                className="mx-auto mt-7 h-1 w-28 overflow-hidden rounded-full bg-white/10"
              >
                <div className="h-full w-1/3 animate-pulse rounded-full bg-accent-gold/70" />
              </div>
            )}

            {/* ---- Where to go next -------------------------------------- */}
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              {outcome === "paid" && (
                <>
                  <LinkButton
                    href="/premium/collection"
                    variant="accent"
                    size="sm"
                    className="w-full sm:w-auto"
                  >
                    {t.premium.exploreCollection}
                  </LinkButton>
                  <LinkButton
                    href="/profile"
                    variant="secondary"
                    size="sm"
                    className="w-full sm:w-auto"
                  >
                    {t.premium.viewProfile}
                  </LinkButton>
                </>
              )}

              {(outcome === "failed" || outcome === "cancelled") && (
                <>
                  {/* Failure offers a retry; a cancellation does not, because
                      the reader chose to stop and being pushed to "try again"
                      reads as not having listened. Both return to the plans. */}
                  {outcome === "failed" && (
                    <LinkButton
                      href="/premium"
                      variant="accent"
                      size="sm"
                      className="w-full sm:w-auto"
                    >
                      {t.premium.retry}
                    </LinkButton>
                  )}
                  <LinkButton
                    href="/premium"
                    variant={outcome === "cancelled" ? "accent" : "secondary"}
                    size="sm"
                    className="w-full sm:w-auto"
                  >
                    {t.premium.pageEyebrow}
                  </LinkButton>
                </>
              )}

              {outcome !== "paid" && (
                <LinkButton href="/" variant="ghost" size="sm" className="w-full sm:w-auto">
                  {t.premium.backToArchive}
                </LinkButton>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
