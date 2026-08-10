"use client";

import type { CSSProperties } from "react";
import { useGridReveal, useReveal } from "@/lib/motionPresets";
import ShelfRow from "@/components/ui/ShelfRow";
import PosterCard from "@/components/ui/PosterCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Link from "@/components/ui/Link";
import { CrownIcon, ArrowIcon } from "@/components/ui/Icon";
import type { PremiumSection } from "@/lib/useHomeFeed";
import { useT } from "@/lib/i18n/useT";

/**
 * The premium rails on the homepage — one per premium section that has
 * content.
 *
 * Built from the same `ShelfRow` + `PosterCard` pair every free shelf uses,
 * but seated inside its own framed band rather than sitting flush in the page
 * like the free rails do.
 *
 * That framing is a reversal. This component originally matched the free
 * shelves exactly, on the reasoning that a premium section should not read as
 * a different site — but the result was that paid content was indistinguish-
 * able from free content while scrolling, which defeats the point of having a
 * tier at all. The band is the compromise: a distinct ground, a gold hairline
 * and a crowned heading mark it as set apart, while the cards, the shelf
 * mechanics and the type scale stay identical, so it still reads as this site
 * rather than as an advert dropped into it.
 *
 * Nothing here decides access. `PosterCard` renders its Premium badge from
 * `item.isPremium`, a display flag; whether the payload behind the card is
 * readable is settled by RLS in the database when the item's page loads. A
 * reader who edits that boolean in devtools changes a badge and nothing else.
 *
 * Empty sections never reach this component — `buildFeed` drops them — so
 * there is no headline over an empty rail, and the first upload makes the
 * rail appear with no deploy.
 */
export default function PremiumSections({ sections }: { sections: PremiumSection[] }) {
  if (sections.length === 0) return null;

  return (
    <>
      {sections.map((section) => (
        <PremiumRail key={section.slug} section={section} />
      ))}
    </>
  );
}

function PremiumRail({ section }: { section: PremiumSection }) {
  const revealRef = useReveal<HTMLDivElement>();
  const { ref: gridRef, revealed } = useGridReveal<HTMLDivElement>();
  const t = useT();

  return (
    <section
      id={`premium-${section.slug}`}
      ref={revealRef}
      className="reveal relative scroll-mt-24 py-10 md:py-12"
    >
      <div className="mx-auto w-full max-w-[1500px] px-6 md:px-10">
        {/* The band. `overflow-hidden` on the frame would clip the shelf's
            horizontal scroll, so the decorative layers below are positioned
            inside their own clipped wrapper instead and the frame itself stays
            open. */}
        <div className="relative rounded-[26px] border border-accent-gold/[0.18] bg-[linear-gradient(to_bottom,rgba(201,169,106,0.055),rgba(201,169,106,0.015)_38%,transparent)] px-5 py-9 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.9),inset_0_1px_0_0_rgba(221,192,138,0.10)] md:px-8 md:py-11">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[26px]"
          >
            {/* Gold hairline along the top edge — the same device the locked
                panel uses, so the two read as one visual language. */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-gold/45 to-transparent" />
            <div
              className="absolute inset-x-0 top-0 h-[280px] opacity-[0.10]"
              style={{
                background:
                  "radial-gradient(ellipse 55% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
              }}
            />
          </div>

          <header className="relative mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <div className="flex min-w-0 items-start gap-3.5">
              {/* Crown seal, scaled down from the one on the locked panel. It
                  carries no information the eyebrow does not already give in
                  words, hence aria-hidden — it is there to make the tier
                  legible at a glance while scrolling past. */}
              <span
                aria-hidden="true"
                className="mt-0.5 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent-gold/30 bg-gradient-to-b from-accent-gold/[0.14] to-transparent shadow-[0_0_28px_-10px_rgba(201,169,106,0.5)] sm:flex"
              >
                <CrownIcon className="h-[18px] w-[18px] text-accent-gold" />
              </span>

              <div className="min-w-0">
                <SectionHeading
                  eyebrow={t.premium.badge}
                  title={section.title}
                  scale="compact"
                />
                {section.description && (
                  <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-neutral-500">
                    {section.description}
                  </p>
                )}
              </div>
            </div>

            <Link
              href={section.href}
              className="group inline-flex shrink-0 items-center gap-2 pb-1 text-[12.5px] font-bold text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
            >
              <CrownIcon className="h-3.5 w-3.5 text-accent-gold" />
              {t.categoryPage.seeAll}
              <ArrowIcon className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </header>

          <div ref={gridRef} className="relative">
            <ShelfRow gapClassName="gap-4 md:gap-5">
              {section.items.map((item, i) => (
                <div
                  key={item.id}
                  className={`reveal-stagger ${revealed ? "reveal-in" : ""}`}
                  style={{ "--stagger-index": Math.min(i, 6) } as CSSProperties}
                >
                  <PosterCard item={item} variant="compact" />
                </div>
              ))}
            </ShelfRow>
          </div>
        </div>
      </div>
    </section>
  );
}
