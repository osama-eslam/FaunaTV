"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { needsUnoptimized } from "@/lib/imageSource";
import Link from "@/components/ui/Link";
import Badge from "@/components/ui/Badge";
import { PlayIcon } from "@/components/ui/Icon";
import type { LegendPageData } from "@/lib/useLegendData";
import { useParallax } from "@/lib/motionPresets";
import { getLegendTheme, type WorldTheme } from "@/lib/worldTheme";
import { useT } from "@/lib/i18n/useT";

const CONTAINER = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

/** Badge, name, title, quote and the two adaptive CTAs — the one block of copy every hero variant shares. */
function HeroCopy({
  legend,
  hasVideos,
  hasChapters,
}: {
  legend: LegendPageData["legend"];
  hasVideos: boolean;
  hasChapters: boolean;
}) {
  const t = useT();
  return (
    <div>
      {legend.badge && (
        <div className="animate-fade-up">
          <Badge className="font-heading">{legend.badge}</Badge>
        </div>
      )}

      <h1 className="animate-fade-up text-glow mt-5 font-heading text-4xl leading-[1.15] font-black tracking-[-0.01em] text-white [animation-delay:70ms] md:text-6xl lg:text-7xl">
        {legend.name}
      </h1>

      {legend.title && (
        <p className="animate-fade-up mt-3 max-w-xl text-lg leading-relaxed font-bold text-white/70 [animation-delay:150ms] md:text-2xl">
          {legend.title}
        </p>
      )}

      {legend.quote && (
        <div className="animate-fade-up mt-8 flex items-start gap-4 [animation-delay:230ms]">
          <span
            aria-hidden="true"
            className="mt-1 h-16 w-px shrink-0 bg-gradient-to-b from-accent-gold via-accent-gold/35 to-transparent"
          />
          <blockquote className="relative max-w-xl">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-7 -start-1 font-heading text-7xl leading-none text-accent-gold/20"
            >
              &rdquo;
            </span>
            <p className="relative text-lg leading-relaxed font-semibold text-accent-gold italic md:text-xl">
              {legend.quote}
            </p>
          </blockquote>
        </div>
      )}

      {(hasVideos || hasChapters) && (
        <div className="animate-fade-up mt-9 flex flex-wrap gap-3.5 [animation-delay:310ms]">
          {hasVideos && (
            <Link
              href="#theatre"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-background shadow-[0_10px_28px_-10px_rgba(255,255,255,0.2)] transition-all duration-500 ease-[var(--ease-cine)] hover:scale-[1.025] hover:bg-accent-gold-bright hover:shadow-[0_14px_38px_-10px_rgba(221,192,138,0.42)] active:scale-[0.985]"
            >
              <PlayIcon className="h-3.5 w-3.5" />
              {t.legendPage.watchDocumentary}
            </Link>
          )}
          {hasChapters && (
            <Link
              href="#story"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] px-8 py-[13px] text-sm font-bold text-white/90 backdrop-blur-md transition-all duration-500 ease-[var(--ease-cine)] hover:border-accent-gold/50 hover:bg-accent-gold/[0.07] hover:text-accent-gold active:scale-[0.985]"
            >
              {t.legendPage.readFullStory}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

/** The soft, per-legend atmosphere wash + idle glow shared by both hero shapes. */
function Atmosphere({ theme }: { theme: WorldTheme }) {
  const tintStyle = { "--world-tint": theme.tint } as CSSProperties;
  return (
    <>
      <div className="world-atmosphere absolute inset-0" style={tintStyle} aria-hidden="true" />
      {/* Painted after (on top of) the atmosphere/image in normal DOM order
          rather than via -z-10 — the backdrop image here is fully opaque
          (unlike the ambient portrait background), so a negative z-index
          would hide the glow behind it entirely. */}
      <div
        aria-hidden="true"
        style={tintStyle}
        className="world-glow pointer-events-none absolute top-1/4 left-1/2 h-[380px] w-[560px] -translate-x-1/2 rounded-full blur-[110px] animate-float-drift"
      />
    </>
  );
}

/**
 * The premium path: a full-bleed backdrop with the portrait overlapping its
 * bottom edge like a film poster.
 *
 * `image` is either the legend's real backdrop, or — when none exists but a
 * documentary does — that documentary's poster frame, so the hero is never
 * left with an empty background. In the poster case `onPosterClick` is set
 * and the frame becomes a button that scrolls to the existing theatre
 * section below; it never plays inline and never opens a second player.
 */
function BackdropHero({
  legend,
  image,
  theme,
  hasVideos,
  hasChapters,
  onPosterClick,
}: {
  legend: LegendPageData["legend"];
  image: string;
  theme: WorldTheme;
  hasVideos: boolean;
  hasChapters: boolean;
  onPosterClick?: () => void;
}) {
  const parallaxRef = useParallax<HTMLDivElement>(0.1);
  const t = useT();

  return (
    <section className="relative overflow-hidden">
      <div className="relative h-[80vh] min-h-[580px] w-full overflow-hidden md:h-[88vh]">
        <div ref={parallaxRef} className="absolute inset-0" aria-hidden="true">
          <Image
            src={image}
            unoptimized={needsUnoptimized(image)}
            alt=""
            fill
            priority
            sizes="100vw"
            className={`scale-[1.06] object-cover ${onPosterClick ? "transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-[1.09]" : ""}`}
          />
        </div>
        <Atmosphere theme={theme} />

        {onPosterClick && (
          <button
            type="button"
            onClick={onPosterClick}
            aria-label={t.legendPage.watchDocumentary}
            className="group absolute inset-0 z-10 h-full w-full cursor-pointer"
          >
            <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/70 bg-white/10 text-white shadow-[0_8px_30px_-6px_rgba(0,0,0,0.5)] backdrop-blur-md transition-all duration-500 ease-[var(--ease-cine)] group-hover:scale-110 group-hover:border-accent-gold/70 group-hover:bg-accent-gold/10">
                <PlayIcon className="h-5 w-5 translate-x-[2px]" />
              </span>
              <span className="rounded-full border border-white/15 bg-black/40 px-4 py-1.5 text-[11px] font-bold tracking-[0.1em] text-white/90 opacity-0 backdrop-blur-md transition-opacity duration-500 ease-[var(--ease-cine)] group-hover:opacity-100">
                {t.legendPage.watchDocumentary}
              </span>
            </span>
          </button>
        )}
      </div>

      <div className={`${CONTAINER} relative z-20 -mt-32 pb-14 md:-mt-40 md:pb-20`}>
        <div className="grid gap-8 md:grid-cols-[260px_1fr] md:items-end lg:grid-cols-[300px_1fr]">
          <div className="relative mx-auto w-52 md:mx-0 md:w-full">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-accent-gold/15 opacity-70 blur-2xl"
            />
            <div className="animate-poster-float relative aspect-[2/3] overflow-hidden rounded-[1.5rem] border-4 border-background shadow-[0_35px_80px_-18px_rgba(0,0,0,0.9)]">
              <Image
                src={legend.card_image_url}
                unoptimized={needsUnoptimized(legend.card_image_url)}
                alt={legend.name}
                fill
                priority
                sizes="(min-width: 768px) 300px, 208px"
                className="object-cover"
              />
            </div>
          </div>
          <HeroCopy legend={legend} hasVideos={hasVideos} hasChapters={hasChapters} />
        </div>
      </div>
    </section>
  );
}

/**
 * The adaptive path — used automatically whenever a legend has no backdrop
 * image (today, that's all 53 rows). The portrait itself becomes the entire
 * atmosphere: a heavily blurred, darkened copy fills the frame as an ambient
 * wash, while a sharp, correctly-proportioned copy stands as the centerpiece.
 * This is the opposite of stretching the portrait full-bleed as a fake
 * backdrop — the crisp image never leaves its natural aspect ratio.
 */
function PortraitHero({
  legend,
  theme,
  hasVideos,
  hasChapters,
}: {
  legend: LegendPageData["legend"];
  theme: WorldTheme;
  hasVideos: boolean;
  hasChapters: boolean;
}) {
  const parallaxRef = useParallax<HTMLDivElement>(0.08);

  return (
    <section className="relative overflow-hidden">
      <div ref={parallaxRef} className="absolute inset-0" aria-hidden="true">
        <Image
          src={legend.card_image_url}
          unoptimized={needsUnoptimized(legend.card_image_url)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover opacity-45 blur-[2px]"
        />
      </div>
      <Atmosphere theme={theme} />

      <div
        className={`${CONTAINER} relative z-20 grid min-h-[92vh] items-center gap-10 py-24 md:grid-cols-[minmax(0,340px)_1fr] md:gap-16 lg:grid-cols-[380px_1fr]`}
      >
        <div className="relative mx-auto w-56 sm:w-64 md:mx-0 md:w-full">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-5 -z-10 rounded-[2.5rem] bg-accent-gold/15 opacity-70 blur-2xl"
          />
          <div className="animate-poster-float relative aspect-[2/3] overflow-hidden rounded-[1.75rem] border border-white/10 shadow-[0_45px_100px_-22px_rgba(0,0,0,0.9)]">
            <Image
              src={legend.card_image_url}
              unoptimized={needsUnoptimized(legend.card_image_url)}
              alt={legend.name}
              fill
              priority
              sizes="(min-width: 768px) 380px, 256px"
              className="object-cover"
            />
          </div>
        </div>
        <HeroCopy legend={legend} hasVideos={hasVideos} hasChapters={hasChapters} />
      </div>
    </section>
  );
}

export default function LegendHero({
  legend,
  hasVideos,
  hasChapters,
  videoPosterUrl,
}: {
  legend: LegendPageData["legend"];
  hasVideos: boolean;
  hasChapters: boolean;
  /** The lead documentary's thumbnail — the fallback background when there's no real backdrop. */
  videoPosterUrl: string | null;
}) {
  // A stable, deterministic atmosphere per legend (keyed off its world/
  // category, like WorldScreen's own theming) — not stored anywhere new,
  // not randomized per visit. Ocean legends always get the deep-water tint.
  const theme = getLegendTheme(legend.category, legend.sub_category);

  if (legend.backdrop_image_url) {
    return (
      <BackdropHero
        legend={legend}
        image={legend.backdrop_image_url}
        theme={theme}
        hasVideos={hasVideos}
        hasChapters={hasChapters}
      />
    );
  }

  if (videoPosterUrl) {
    return (
      <BackdropHero
        legend={legend}
        image={videoPosterUrl}
        theme={theme}
        hasVideos={hasVideos}
        hasChapters={hasChapters}
        onPosterClick={() =>
          document.getElementById("theatre")?.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      />
    );
  }

  return (
    <PortraitHero legend={legend} theme={theme} hasVideos={hasVideos} hasChapters={hasChapters} />
  );
}
