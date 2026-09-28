"use client";

import { useEffect, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import Link from "@/components/ui/Link";
import Header from "@/components/layout/Header";
import HeroStats from "./HeroStats";
import Logo from "@/components/ui/Logo";
import Wordmark from "@/components/layout/Wordmark";
import { ArrowIcon, PlayIcon, SearchIcon } from "@/components/ui/Icon";
import type { HomeFeed, LegendCardRow } from "@/lib/useHomeFeed";
import { useT } from "@/lib/i18n/useT";
import { useLanguage } from "@/lib/i18n/language";
import { useMagnetic, useSpotlight } from "@/lib/fx";
import { useChromeNav } from "@/lib/useChromeNav";

/**
 * The search overlay renders only after the hero's search pill is pressed, so
 * its Supabase + fuzzy-search code should not sit in the home page's first
 * batch of JavaScript. Split; the chunk arrives on first open (see the same
 * declaration in Header).
 */
const SearchOverlay = dynamic(() => import("@/components/layout/SearchOverlay"), {
  ssr: false,
  loading: () => null,
});

export default function Hero({
  legends,
  stats,
  feed,
}: {
  legends: LegendCardRow[];
  stats: { legendsCount: number; documentariesCount: number; worldsCount: number };
  feed: HomeFeed;
}) {
  const [heroSearchOpen, setHeroSearchOpen] = useState(false);
  const t = useT();
  const { lang } = useLanguage();
  const chrome = useChromeNav(feed, legends);
  const spotlightRef = useSpotlight<HTMLElement>();
  const primaryRef = useMagnetic<HTMLSpanElement>(0.25);
  const secondaryRef = useMagnetic<HTMLSpanElement>(0.2);

  // ⌘K / Ctrl+K opens the archive search from anywhere on the home page.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setHeroSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const words = t.hero.title.split(" ");
  const forward = lang === "ar" ? "left" : "right";

  return (
    <section
      ref={spotlightRef}
      // `hero-opening` is the hook for the mobile override at the end of
      // luxe.css. The opening choreography staggers every element in here
      // behind a delay — the headline's first word does not begin to fade in
      // until 1.2s, the subtitle until 1.6s, the buttons until 1.8s — and on a
      // phone one of those elements is the LCP element. A delay before the
      // first non-zero opacity is a hard floor under LCP that no amount of
      // network work can get below, so on small screens the whole sequence
      // collapses to one short, delay-free fade. Desktop keeps the full
      // choreography.
      className="hero-opening relative flex min-h-[clamp(680px,100vh,1200px)] w-full flex-col overflow-hidden"
    >
      
      <div className="hero-spotlight pointer-events-none absolute inset-0 z-10" aria-hidden="true" />

      {/* Orbital ornament — two slow counter-rotating hairline rings behind
          the headline, each carrying a single travelling light. */}
      <div aria-hidden="true" className="hero-parallax-2 pointer-events-none absolute inset-0 z-10">
        <div className="luxe-orbit absolute top-[34%] left-1/2 aspect-square w-[min(94vw,900px)] rounded-full border border-accent-gold/[0.16]">
          <span className="absolute top-0 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-gold-bright shadow-[0_0_18px_4px_rgb(var(--accent-gold-rgb)/0.7)]" />
          <span className="absolute top-1/2 right-0 h-1 w-1 translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-gold/80" />
        </div>
        <div className="luxe-orbit-rev absolute top-[34%] left-1/2 aspect-square w-[min(72vw,660px)] rounded-full border border-dashed border-white/[0.08]">
          <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_3px_rgba(255,255,255,0.6)]" />
        </div>
        <div className="absolute top-[34%] left-1/2 h-[min(50vw,460px)] w-[min(50vw,460px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-gold/[0.08] blur-[100px]" />
      </div>

      {/* Viewfinder corners — the frame of a camera that is always rolling. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-8 z-10 hidden md:block">
        <span className="absolute top-20 left-0 h-10 w-10 border-t border-l border-accent-gold/40" />
        <span className="absolute top-20 right-0 h-10 w-10 border-t border-r border-accent-gold/40" />
        <span className="absolute bottom-0 left-0 h-10 w-10 border-b border-l border-accent-gold/40" />
        <span className="absolute right-0 bottom-0 h-10 w-10 border-r border-b border-accent-gold/40" />
        <span
          dir="ltr"
          className="absolute top-24 left-4 flex items-center gap-2 font-wordmark text-[10px] tracking-[0.3em] text-white/45"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
          REC · 4K
        </span>
        <span
          dir="ltr"
          className="absolute top-24 right-4 font-wordmark text-[10px] tracking-[0.3em] text-white/35"
        >
          EST. ARCHIVE
        </span>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[20rem]" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/20 via-45% to-transparent" />
      </div>

      <Header chrome={chrome} />

      <div className="relative z-20 flex w-full flex-1 items-center justify-center px-6 pt-36 pb-10 md:pt-40">
        <div className="hero-parallax-1 relative flex w-full max-w-6xl flex-col items-center text-center">
          {/* The opening statement: emblem, monumental wordmark, tagline. */}
          <div className="relative flex flex-col items-center">
            <div aria-hidden="true" className="emblem-rays pointer-events-none absolute top-[-144px] left-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full" />
            <div className="emblem-in">
              <div className="emblem-float">
                <Logo size={132} bezel preload className="drop-shadow-[0_24px_40px_rgba(0,0,0,0.7)]" />
              </div>
            </div>

            <Wordmark
              variant="monument"
              label={t.brand}
              className="mt-12 text-[clamp(2.3rem,0.3rem+9.2vw,8.5rem)]"
            />

            <div className="mt-5 flex items-center gap-4">
              <span aria-hidden="true" className="brand-rule brand-rule-in w-10 origin-right sm:w-20" />
              <span className="animate-fade-up text-micro font-semibold tracking-[0.3em] text-accent-gold-bright [animation-delay:1100ms] sm:text-caption">
                {t.hero.eyebrow}
              </span>
              <span aria-hidden="true" className="brand-rule brand-rule-end brand-rule-in w-10 origin-left sm:w-20" />
            </div>
          </div>

          <h1 className="mt-10 font-heading text-[clamp(1.9rem,1.1rem+2.8vw,3.6rem)] leading-[1.15] font-black tracking-[-0.015em]">
            {words.map((word, i) => (
              <span key={`${word}-${i}`}>
                <span
                  className={`luxe-word ${i >= words.length - 2 ? "text-luxe" : "text-silk"}`}
                  style={{ "--i": i + 12 } as CSSProperties}
                >
                  {word}
                </span>
                {i < words.length - 1 ? " " : null}
              </span>
            ))}
          </h1>

          <div aria-hidden="true" className="animate-fade-up mt-7 flex items-center gap-4 [animation-delay:1500ms]">
            <span className="luxe-divider w-16 sm:w-24" />
            <span className="h-1.5 w-1.5 rotate-45 bg-accent-gold shadow-[0_0_10px_rgb(var(--accent-gold-rgb)/0.8)]" />
            <span className="luxe-divider w-16 sm:w-24" />
          </div>

          <p className="animate-fade-up mx-auto mt-6 max-w-xl text-lede leading-body text-neutral-300/85 [animation-delay:1600ms]">
            {t.hero.subtitle}
          </p>

          <div className="animate-fade-up mt-9 w-full max-w-2xl [animation-delay:1700ms]">
            <button
              type="button"
              onClick={() => setHeroSearchOpen(true)}
              aria-haspopup="dialog"
              aria-label={t.header.searchAria}
              aria-keyshortcuts="Control+K Meta+K"
              className="group glass-luxe border-luxe relative flex w-full items-center gap-4 rounded-full py-2 ps-6 pe-2 text-start transition-colors duration-500 ease-[var(--ease-cine)] hover:bg-white/[0.08] focus-visible:outline-none"
            >
              <SearchIcon className="h-5 w-5 shrink-0 text-accent-gold transition-transform duration-500 group-hover:scale-110" />
              <span className="flex-1 truncate py-2.5 text-body text-neutral-400 transition-colors duration-300 group-hover:text-neutral-200">
                {t.hero.searchPlaceholder}
              </span>
              <span
                aria-hidden="true"
                dir="ltr"
                className="hidden shrink-0 items-center rounded-full border border-white/10 bg-black/30 px-3.5 py-2 font-wordmark text-[10px] tracking-widest text-neutral-400 sm:flex"
              >
                CTRL K
              </span>
            </button>
          </div>

          <div className="animate-fade-up mt-9 flex flex-col items-center gap-4 [animation-delay:1800ms] sm:flex-row">
            <span ref={primaryRef} className="inline-flex">
              <Link
                href="#legends"
                className="btn-luxe group inline-flex items-center justify-center gap-3 rounded-full py-3 ps-9 pe-3 text-sm font-extrabold tracking-wide transition-[box-shadow] duration-500"
              >
                {t.hero.exploreCta}
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/85 text-accent-gold-bright transition-transform duration-500 ease-[var(--ease-cine)] group-hover:scale-110">
                  <ArrowIcon direction={forward} className="h-3.5 w-3.5" />
                </span>
              </Link>
            </span>
            <span ref={secondaryRef} className="inline-flex">
              <Link
                href="#documentaries"
                className="btn-ghost-luxe group inline-flex items-center justify-center gap-3 rounded-full py-3 ps-3 pe-9 text-sm font-bold transition-colors duration-500"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 transition-colors duration-500 group-hover:border-accent-gold/60">
                  <PlayIcon className="h-3 w-3" />
                </span>
                {t.hero.documentariesCta}
              </Link>
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-20 flex shrink-0 flex-col items-center gap-7 pb-8 sm:pb-10">
        <div className="glass-luxe rounded-2xl px-8 py-5 sm:px-12">
          <HeroStats stats={stats} />
        </div>

        <div className="luxe-marquee-mask w-full overflow-hidden" aria-hidden="true">
          <div className="luxe-marquee-track flex w-max items-center" dir="ltr">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center">
                {[...t.hero.marquee, ...t.hero.marquee].map((label, i) => (
                  <span key={`${copy}-${i}`} className="flex items-center">
                    <span className="px-8 font-heading text-lg font-extrabold tracking-wide text-white/[0.18] sm:text-xl">
                      {label}
                    </span>
                    <span className="text-[10px] text-accent-gold/60">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <span className="flex flex-col items-center gap-2.5 text-nano tracking-[0.25em] text-neutral-500">
          {t.hero.scrollHint}
          <span className="flex h-9 w-[22px] justify-center rounded-full border border-edge-strong" aria-hidden="true">
            <span className="mt-[8px] block h-1.5 w-1 animate-scroll-bob rounded-full bg-accent-gold" />
          </span>
        </span>
      </div>

      {heroSearchOpen && (
        <SearchOverlay onClose={() => setHeroSearchOpen(false)} />
      )}
    </section>
  );
}
