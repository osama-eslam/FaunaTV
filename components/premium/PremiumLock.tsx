"use client";

import { useState } from "react";
import Image from "next/image";
import { needsUnoptimized } from "@/lib/imageSource";
import { Button, LinkButton } from "@/components/ui/Button";
import { CrownIcon, LockIcon, CheckIcon } from "@/components/ui/Icon";
import { useT } from "@/lib/i18n/useT";
import { useLanguage } from "@/lib/i18n/language";
import { withLang } from "@/lib/i18n/href";
import { useAuth } from "@/lib/auth/useAuth";
import { useRouter } from "next/navigation";
import type { LegendRow } from "@/lib/supabase";
import type { LegendPriceDisplay } from "@/lib/premium/types";

/**
 * Replaces the story, timeline and video sections on a premium legend the
 * reader has not unlocked.
 *
 * This is presentation, not enforcement. By the time it renders, RLS has
 * already refused to return the chapters, videos and timeline — the arrays it
 * stands in for are empty because the database said so, not because this
 * component chose to hide them. Deleting this file would leave a bare page,
 * not a leaked one.
 *
 * ------------------------------------------------------------------
 * What the "obscured preview" actually shows
 * ------------------------------------------------------------------
 * The blurred plate behind the panel is the legend's own backdrop image, which
 * is already public — it is the same file the card and the hero use. No
 * premium payload is blurred here, because none of it ever reached the
 * browser: a CSS blur is a visual effect, and anything hidden by one is a
 * devtools inspection away from being read. The ghosted bars are decorative
 * geometry, not redacted text. So the preview conveys *that there is something
 * substantial behind this* without the page having to hold the thing it is
 * protecting.
 *
 * Two routes out, because the brief requires both to be reachable: subscribe
 * to everything, or buy this one legend outright.
 */
export default function PremiumLock({
  legend,
  legendPrice,
}: {
  legend: LegendRow;
  /** Server-resolved price of buying this legend alone, plus any live offer. */
  legendPrice: LegendPriceDisplay | null;
}) {
  const t = useT();
  const { lang } = useLanguage();
  const router = useRouter();
  const { user } = useAuth();

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const backdrop = legend.backdrop_image_url || legend.card_image_url;

  async function buyLegend() {
    setError(null);

    if (!user) {
      const back = withLang(`/premium?legend=${legend.id}`, lang);
      router.push(withLang(`/login?redirect=${encodeURIComponent(back)}`, lang));
      return;
    }

    setBusy(true);
    try {
      const response = await fetch("/api/premium/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Only the legend id travels. The price is read server-side from
        // premium_settings — a body claiming an amount is never consulted.
        body: JSON.stringify({ kind: "legend", legendId: legend.id, lang }),
      });
      const body = (await response.json()) as { checkoutUrl?: string; message?: string };

      if (!response.ok || !body.checkoutUrl) {
        setError(body.message ?? t.premium.errorGeneric);
        setBusy(false);
        return;
      }
      window.location.href = body.checkoutUrl;
    } catch {
      setError(t.premium.errorGeneric);
      setBusy(false);
    }
  }

  return (
    <section
      aria-labelledby="premium-lock-title"
      className="relative overflow-hidden px-5 py-16 sm:px-6 md:px-10 md:py-24"
    >
      {/* ---- The obscured plate -------------------------------------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {backdrop && (
          <Image
            src={backdrop}
            unoptimized={needsUnoptimized(backdrop)}
            alt=""
            fill
            sizes="100vw"
            quality={30}
            aria-hidden="true"
            className="scale-110 object-cover opacity-[0.22] blur-2xl"
          />
        )}
        {/* Two stacked washes rather than one: the vertical gradient seats the
            section into the page above and below it, and the flat tint keeps
            contrast on the panel constant regardless of how bright the
            underlying artwork happens to be. */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--background)_0%,rgba(13,13,13,0.72)_28%,rgba(13,13,13,0.72)_72%,var(--background)_100%)]" />
        <div className="absolute inset-0 bg-background/45" />
        <div
          className="absolute inset-x-0 top-0 h-[420px] opacity-[0.14]"
          style={{
            background:
              "radial-gradient(ellipse 60% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-3xl">
        {/* ---- Ghosted "there is more here" bars ---------------------- */}
        {/* Decorative only. Sits behind the panel and is masked out toward the
            bottom so it reads as content receding, not as a broken skeleton
            that never finished loading. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 -top-2 space-y-3 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]"
        >
          {[100, 92, 97, 84].map((width, i) => (
            <div
              key={i}
              style={{ width: `${width}%` }}
              className="h-2.5 rounded-full bg-gradient-to-r from-white/[0.09] to-white/[0.03]"
            />
          ))}
        </div>

        {/* ---- The panel --------------------------------------------- */}
        <div className="relative overflow-hidden rounded-[28px] border border-accent-gold/25 bg-black/55 px-6 py-10 text-center shadow-[0_40px_100px_-40px_rgba(0,0,0,0.95),inset_0_1px_0_0_rgba(221,192,138,0.14)] backdrop-blur-xl sm:px-8 md:px-12 md:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-gold/50 to-transparent"
          />

          {/* Crown seal */}
          <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-accent-gold/35 bg-gradient-to-b from-accent-gold/[0.16] to-transparent shadow-[0_0_40px_-12px_rgba(201,169,106,0.55)]">
            <CrownIcon className="h-7 w-7 text-accent-gold" />
          </span>

          <span className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-accent-gold/40 bg-black/50 px-3 py-1">
            <LockIcon className="h-3 w-3 text-accent-gold" />
            <span className="text-[10px] font-bold tracking-[0.18em] text-accent-gold">
              {t.premium.badge}
            </span>
          </span>

          <h2
            id="premium-lock-title"
            className="mt-5 font-heading text-[26px] leading-[1.2] font-black text-white md:text-[38px]"
          >
            {t.premium.lockedTitle}
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-[14.5px] leading-[1.95] text-neutral-300 md:text-base">
            {t.premium.lockedBodyFor(legend.name)}
          </p>

          {/* ---- What unlocking gives them ---------------------------- */}
          <ul className="mx-auto mt-8 grid max-w-xl gap-x-6 gap-y-3 text-start sm:grid-cols-2">
            {t.premium.lockedBenefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5">
                <CheckIcon className="mt-[3px] h-3.5 w-3.5 shrink-0 text-accent-gold" />
                <span className="text-[13.5px] leading-[1.7] text-neutral-300">{benefit}</span>
              </li>
            ))}
          </ul>

          {error && (
            <p
              role="alert"
              className="mx-auto mt-7 max-w-md rounded-xl border border-accent-gold/30 bg-accent-gold/[0.06] px-4 py-3 text-[13.5px] text-accent-gold-bright"
            >
              {error}
            </p>
          )}

          {/* ---- The two ways out -------------------------------------- */}
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <LinkButton
              href={`/premium?legend=${legend.id}`}
              variant="accent"
              className="w-full sm:w-auto"
            >
              {t.premium.unlockCta}
            </LinkButton>

            <Button
              variant="secondary"
              onClick={buyLegend}
              disabled={busy}
              className="w-full sm:w-auto"
            >
              {busy ? t.premium.checkoutLoading : t.premium.buyLegendCta}
            </Button>
          </div>

          {/* The single-legend price, stated under the button it belongs to
              rather than inside the label — a struck-through figure inside a
              pill button wraps badly at 320px and reads as noise. */}
          {legendPrice && (
            <p className="mt-4 text-[13px] text-neutral-400">
              {legendPrice.compareAtDisplay && (
                <>
                  <span className="text-neutral-500 line-through">
                    {legendPrice.compareAtDisplay}
                  </span>{" "}
                </>
              )}
              <span className="font-bold text-accent-gold">{legendPrice.display}</span>{" "}
              {t.premium.oneTimeNote}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
