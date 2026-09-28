"use client";

import type { CSSProperties } from "react";
import { useGridReveal, useReveal } from "@/lib/motionPresets";
import ShelfRow from "@/components/ui/ShelfRow";
import VideoCard from "@/components/ui/VideoCard";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ShelfCardData } from "@/lib/useHomeFeed";
import { useT } from "@/lib/i18n/useT";

export default function DocumentaryReel({ items }: { items: ShelfCardData[] }) {
  const revealRef = useReveal<HTMLElement>();
  const { ref: gridRef, revealed } = useGridReveal<HTMLDivElement>();
  const t = useT();

  if (items.length === 0) return null;

  return (
    <section
      id="documentaries"
      ref={revealRef}
      className="reveal relative scroll-mt-24 overflow-hidden py-16 md:py-24"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 flex justify-center gap-5 opacity-[0.06]"
        aria-hidden="true"
      >
        {Array.from({ length: 48 }).map((_, i) => (
          <span key={i} className="h-1 w-1 shrink-0 rounded-full bg-white" />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-accent-gold/[0.03] to-transparent" />

      <div className="relative page-container">
        <SectionHeading
          className="mb-8"
          eyebrow={t.home.documentaryReel.eyebrow}
          title={t.home.documentaryReel.title}
          subtitle={t.home.documentaryReel.subtitle}
        />

        <div ref={gridRef}>
          {/*
            The one row on the home page that stays complete in the served HTML.

            ShelfRow otherwise puts eight cards in the document and mounts the
            rest on approach, which cut the page from 211 cards to 61. Measured
            against the filled page, that also cut the distinct /legend/ URLs in
            the static markup from 74 to 36 — and this rail is the reason the
            number can go back up cheaply: it is the exhaustive one. Every legend
            in the archive appears here exactly once, so rendering it in full
            restores all 74 URLs to the served HTML at the cost of one row rather
            than nine, and `VideoCard` is the lightest card on the page.

            That matters beyond Googlebot, which executes JavaScript and would
            have picked the tail up from the idle mount anyway. This site is
            built to be read by engines that do not run any — see /llms.txt and
            the entity graph in lib/seo/entity.ts — and for those the served
            HTML is the whole page.
          */}
          <ShelfRow gapClassName="gap-5 md:gap-6" initialCount={Infinity}>
            {items.map((item, i) => (
              <div
                key={item.id}
                className={`reveal-stagger ${revealed ? "reveal-in" : ""}`}
                style={{ "--stagger-index": Math.min(i, 6) } as CSSProperties}
              >
                <VideoCard
                  href={item.href}
                  title={item.title}
                  subtitle={item.subtitle}
                  badge={item.badge || item.kicker}
                  image={item.image}
                />
              </div>
            ))}
          </ShelfRow>
        </div>
      </div>
    </section>
  );
}
