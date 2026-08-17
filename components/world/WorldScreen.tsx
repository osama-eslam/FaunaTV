"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { needsUnoptimized } from "@/lib/imageSource";
import Link from "@/components/ui/Link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PosterCard from "@/components/ui/PosterCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { ChevronIcon } from "@/components/ui/Icon";
import { useHomeFeed, type HomeFeed, type LegendCardRow, type RawFeed } from "@/lib/useHomeFeed";
import { useGridReveal, useParallax, useReveal } from "@/lib/motionPresets";
import { getWorldPresentationStats, getWorldTheme } from "@/lib/worldTheme";
import { useLanguage } from "@/lib/i18n/language";
import { useT } from "@/lib/i18n/useT";

type NavData = { legends: LegendCardRow[]; feed: HomeFeed };

function LoadingSkeleton({ nav }: { nav: NavData }) {
  return (
    <div className="min-h-screen bg-background" aria-busy="true">
      <Header legends={nav.legends} feed={nav.feed} />
      <div className="relative h-[58vh] min-h-[420px] w-full overflow-hidden lg:h-[64vh]">
        <div className="skeleton h-full w-full" />
      </div>
      <div className="mx-auto mt-14 w-full max-w-[1500px] px-6 pb-24 md:px-10">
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
      <Header legends={nav.legends} feed={nav.feed} />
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
  const nav: NavData = { legends, feed };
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

  return (
    <div className="relative min-h-screen bg-background">
      <Header legends={legends} feed={feed} />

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

        <div className="relative z-10 mx-auto flex min-h-[58vh] w-full max-w-[1500px] flex-col justify-end px-6 pt-32 pb-16 md:px-10 md:pb-20 lg:min-h-[64vh]">
          <nav
            aria-label={t.breadcrumbs.nav}
            className="mb-7 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[12px] font-medium backdrop-blur-md"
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

          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-12 bg-gradient-to-l from-accent-gold to-transparent" />
            <span className="text-[11px] font-bold tracking-[0.28em] text-accent-gold">
              {t.worldPage.eyebrow}
            </span>
          </div>

          <h1 className="text-glow text-[clamp(2.25rem,1.1rem+4vw,5.5rem)] leading-[1.05] font-heading font-black tracking-[-0.02em] text-white">
            {world.title}
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-[1.85] text-neutral-300/90 md:text-[16px]">
            {t.worldPage.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            {stats.map((stat, i) => (
              <div key={stat.id} className="flex items-center gap-8">
                {i > 0 && (
                  <span aria-hidden="true" className="hidden h-8 w-px bg-white/12 sm:block" />
                )}
                <div>
                  <div
                    dir="ltr"
                    className="font-heading text-2xl leading-none font-black text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.9)]"
                  >
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-[11px] font-semibold tracking-[0.12em] text-neutral-400">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative pt-16 pb-2 md:pt-20">
        <div ref={introRef} className="reveal mx-auto w-full max-w-[1500px] px-6 md:px-10">
          <SectionHeading
            eyebrow={t.worldPage.introEyebrow}
            title={t.worldPage.introTitle}
            subtitle={t.worldPage.introSubtitle}
          />
        </div>
      </section>

      <section ref={gridSectionRef} className="reveal relative py-10 md:py-14">
        <div className="mx-auto w-full max-w-[1500px] px-6 md:px-10">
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

      <Footer legends={legends} feed={feed} />
    </div>
  );
}
