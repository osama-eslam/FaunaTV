"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { needsUnoptimized } from "@/lib/imageSource";
import Link from "@/components/ui/Link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PosterCard from "@/components/ui/PosterCard";
import Eyebrow from "@/components/ui/Eyebrow";
import LuxeTitle from "@/components/ui/LuxeTitle";
import SectionHeading from "@/components/ui/SectionHeading";
import AdSlot from "@/components/ads/AdSlot";
import { LinkButton } from "@/components/ui/Button";
import { ChevronIcon } from "@/components/ui/Icon";
import { useHomeFeed, type RawFeed } from "@/lib/useHomeFeed";
import { useGridReveal, useParallax, useReveal } from "@/lib/motionPresets";
import { getWorldPresentationStats, getWorldTheme } from "@/lib/worldTheme";
import { useLanguage } from "@/lib/i18n/language";
import { useT } from "@/lib/i18n/useT";
import { useChromeNav } from "@/lib/useChromeNav";
import type { ChromeNav } from "@/lib/chrome";

type NavData = { chrome: ChromeNav };

/** Longest summary shown per story in the world guide, in characters. */
const SUMMARY_MAX = 320;

/**
 * A story's `desc_text` reduced to a plain-text summary: Markdown markers
 * stripped (it is authored in Markdown — see LegendStory), whitespace folded,
 * and cut at the last sentence or word boundary before SUMMARY_MAX.
 */
function summarize(text: string | null | undefined): string | null {
  if (!text) return null;
  const plain = text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, "")
    .replace(/[*_`~]|^-{3,}$/gm, "")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= SUMMARY_MAX) return plain || null;
  const cut = plain.slice(0, SUMMARY_MAX);
  const sentenceEnd = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("۔ "), cut.lastIndexOf("؟ "), cut.lastIndexOf("! "));
  if (sentenceEnd > SUMMARY_MAX / 2) return cut.slice(0, sentenceEnd + 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

function LoadingSkeleton({ nav }: { nav: NavData }) {
  return (
    <div className="min-h-screen bg-background" aria-busy="true">
      <Header chrome={nav.chrome} />
      <div className="relative h-[58vh] min-h-[420px] w-full overflow-hidden lg:h-[64vh]">
        <div className="skeleton h-full w-full" />
      </div>
      <div className="page-container mt-14 pb-24">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-12 sm:gap-x-8 sm:gap-y-16 lg:justify-start lg:gap-x-10">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="skeleton h-[390px] w-[260px] shrink-0 rounded-[18px] sm:h-[450px] sm:w-[300px] md:h-[510px] md:w-[340px] lg:h-[570px] lg:w-[380px] xl:h-[630px] xl:w-[420px] 2xl:h-[690px] 2xl:w-[460px]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function NotFoundScreen({ nav }: { nav: NavData }) {
  const t = useT();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Header chrome={nav.chrome} />
      <h1 className="font-heading text-3xl font-black text-foreground">{t.worldPage.notFoundTitle}</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-400">
        {t.worldPage.notFoundMessage}
      </p>
      <LinkButton href="/" variant="ghost" size="sm" className="mt-8">
        {t.common.backHome}
      </LinkButton>
    </div>
  );
}

/**
 * Every world's dedicated page — reached by clicking its card in the homepage
 * shelf. Opens straight onto that world's legends, with no intermediate step.
 * Each World gets its own stable atmosphere (see lib/worldTheme.ts) so it
 * reads as its own cinematic universe rather than an identical category
 * template — with zero admin/data changes, so it works for any future World.
 */
export default function WorldScreen({
  id,
  initialFeedData,
}: {
  id: string;
  /** Server-fetched feed — this whole page is derived from it, so without it the world page server-rendered nothing but a skeleton. */
  initialFeedData?: RawFeed;
}) {
  const { status, legends, feed } = useHomeFeed(initialFeedData);
  const chrome = useChromeNav(feed, legends);
  const nav: NavData = { chrome };
  const { lang } = useLanguage();
  const t = useT();

  // Hooks run unconditionally (rules of hooks) — their refs simply go
  // unattached on the loading/not-found branches below.
  const heroRef = useReveal<HTMLElement>();
  const introRef = useReveal<HTMLDivElement>();
  const gridSectionRef = useReveal<HTMLDivElement>();
  const parallaxRef = useParallax<HTMLDivElement>(0.12);
  const { ref: gridRef, revealed: gridRevealed } = useGridReveal<HTMLDivElement>();

  if (status === "loading") return <LoadingSkeleton nav={nav} />;

  // Next.js hands dynamic-segment params back `encodeURIComponent`-encoded
  // (see getDynamicParam in next/dist/shared/lib/router/utils/get-dynamic-param.js),
  // while `group.id` is the raw slug. Decode before comparing so non-ASCII
  // (Arabic) world ids actually match.
  const decodedId = decodeURIComponent(id);
  const world = feed.worldGroups.find((group) => group.id === decodedId);
  if (!world) return <NotFoundScreen nav={nav} />;

  const heroImage = world.items[0]?.backdrop ?? world.items[0]?.image ?? null;
  const theme = getWorldTheme(world.id);
  const tintStyle = { "--world-tint": theme.tint } as CSSProperties;
  const stats = getWorldPresentationStats(world.id, world.items.length, lang);

  const summaryById = new Map(legends.map((row) => [row.id, row.desc_text]));
  const guide = world.items.flatMap((item) => {
    const summary = summarize(summaryById.get(item.id));
    return summary
      ? [{ id: item.id, title: item.title, kicker: item.kicker, href: item.href, summary }]
      : [];
  });

  return (
    <div className="relative min-h-screen">
      <Header chrome={chrome} />

      {/*
        The page's main content region.

        WorldScreen, like the legend and ocean screens, had no `main` landmark
        at all — 103 of the site's 587 Arabic URLs were in that state. See the
        note in LegendScreen.tsx for why that matters to a crawler rather than
        only to a screen reader.

        Header stays a sibling above it and Footer a sibling below, so their
        implicit `banner` and `contentinfo` roles are not nested inside main.
      */}
      <main>
        <section ref={heroRef} className="reveal relative overflow-hidden">
        <div ref={parallaxRef} className="absolute inset-0" aria-hidden="true">
          {heroImage && (
            <Image
              src={heroImage}
              unoptimized={needsUnoptimized(heroImage)}
              alt=""
              fill
              priority
              sizes="100vw"
              className="scale-105 object-cover opacity-75 blur-[2px]"
            />
          )}
          <div className="world-atmosphere absolute inset-0" style={tintStyle} />
        </div>

        <div
          aria-hidden="true"
          style={tintStyle}
          className="world-glow pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[420px] w-[620px] -translate-x-1/2 rounded-full blur-[110px] animate-float-drift"
        />

        <div className="page-container relative z-10 flex min-h-[58vh] flex-col justify-end pt-32 pb-16 md:pb-20 lg:min-h-[64vh]">
          <nav
            aria-label={t.breadcrumbs.nav}
            className="glass-luxe mb-7 flex w-fit items-center gap-2 rounded-full px-4 py-2 text-caption font-medium"
          >
            <Link
              href="/"
              className="text-neutral-300/90 transition-colors duration-300 hover:text-accent-gold"
            >
              {t.common.home}
            </Link>
            <ChevronIcon direction="left" className="h-3 w-3 shrink-0 text-neutral-500" />
            <span className="font-bold text-white">{world.title}</span>
          </nav>

          <Eyebrow label={t.worldPage.eyebrow} className="mb-5" />

          <h1 className="text-[clamp(2.5rem,1.1rem+5vw,6.5rem)] leading-[1.05] font-heading font-black tracking-[-0.02em]">
            <LuxeTitle title={world.title} />
          </h1>

          <p className="mt-5 max-w-xl text-lede leading-body text-neutral-300/90">
            {t.worldPage.description}
          </p>

          <div className="glass-luxe mt-9 flex w-fit flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl px-7 py-4">
            {stats.map((stat, i) => (
              <div key={stat.id} className="flex items-center gap-8">
                {i > 0 && (
                  <span aria-hidden="true" className="hidden h-8 w-px bg-white/12 sm:block" />
                )}
                <div>
                  <div
                    dir="ltr"
                    className="text-luxe font-heading text-3xl leading-none font-black"
                  >
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-micro font-semibold tracking-[0.12em] text-neutral-400">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative pt-16 pb-2 md:pt-20">
        <div ref={introRef} className="reveal page-container">
          <SectionHeading
            eyebrow={t.worldPage.introEyebrow}
            title={t.worldPage.introTitle}
            subtitle={t.worldPage.introSubtitle}
          />
        </div>
      </section>

      <section ref={gridSectionRef} className="reveal relative py-10 md:py-14">
        <div className="page-container">
          <div
            ref={gridRef}
            className="flex flex-wrap justify-center gap-x-6 gap-y-12 sm:gap-x-8 sm:gap-y-16 lg:justify-start lg:gap-x-10"
          >
            {world.items.map((item, index) => (
              <div
                key={item.id}
                className={`reveal-stagger ${gridRevealed ? "reveal-in" : ""}`}
                style={{ "--stagger-index": Math.min(index, 12) } as CSSProperties}
              >
                <PosterCard item={item} variant="feature" />
              </div>
            ))}
          </div>
        </div>
      </section>

        {/* The world grid is the one place on the page with room to breathe
            between the intro and the posters. */}
        <AdSlot slot="inContent" />

        {/*
          The written guide to this world.

          Without it the page was a hero, one sentence of copy shared word for
          word by all twenty world pages, and a wall of posters whose only text
          is a name — ~2,500 characters in a 480KB document. That is the
          "template page with no content of its own" pattern AdSense's
          low-value-content review flags. Each story's own summary (its
          `desc_text`, already in the hydrated feed) makes every world page
          readable on its own and unique to that world, with no extra query.
        */}
        {guide.length > 0 && (
          <section className="relative pb-16 md:pb-24">
            <div className="page-container">
              <SectionHeading
                eyebrow={t.worldPage.storiesEyebrow}
                title={t.worldPage.storiesTitle}
                subtitle={t.worldPage.storiesSubtitle}
              />
              <ol className="mt-10 grid gap-6 md:grid-cols-2">
                {guide.map((entry) => (
                  <li key={entry.id}>
                    <article className="glass-luxe h-full rounded-2xl p-6 md:p-7">
                      <h3 className="font-heading text-h4 font-bold leading-heading text-white">
                        <Link href={entry.href} className="transition-colors duration-300 hover:text-accent-gold">
                          {entry.title}
                        </Link>
                      </h3>
                      {entry.kicker && (
                        <p className="mt-1.5 text-caption font-semibold text-accent-gold/80">{entry.kicker}</p>
                      )}
                      <p className="mt-3 text-body leading-body text-neutral-300">{entry.summary}</p>
                      <Link
                        href={entry.href}
                        className="mt-4 inline-block text-caption font-semibold text-accent-gold hover:underline"
                      >
                        {t.worldPage.readStory}
                        <span className="sr-only"> — {entry.title}</span>
                      </Link>
                    </article>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}
      </main>

      <Footer chrome={chrome} />
    </div>
  );
}
