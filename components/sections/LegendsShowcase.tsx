"use client";

import type { CSSProperties } from "react";
import { useGridReveal, useReveal } from "@/lib/motionPresets";
import ShelfRow from "@/components/ui/ShelfRow";
import PosterCard from "@/components/ui/PosterCard";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ShelfCardData } from "@/lib/useHomeFeed";
import { useT } from "@/lib/i18n/useT";

export default function LegendsShowcase({ items }: { items: ShelfCardData[] }) {
  const revealRef = useReveal<HTMLDivElement>();
  const { ref: gridRef, revealed } = useGridReveal<HTMLDivElement>();
  const t = useT();

  if (items.length === 0) return null;

  return (
    <section
      id="legends"
      className="relative scroll-mt-24 border-t border-white/[0.04] py-8 pb-28 md:pb-36"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[80%] bg-[radial-gradient(60%_50%_at_50%_30%,rgba(201,169,106,0.11)_0%,transparent_70%)]"
        aria-hidden="true"
      />

      <div
        ref={revealRef}
        className="reveal relative mx-auto w-full max-w-[1500px] px-6 md:px-10"
      >
        <SectionHeading
          className="mb-12 md:mb-16"
          scale="headline"
          eyebrow={t.home.legendsShowcase.eyebrow}
          title={t.home.legendsShowcase.title}
          subtitle={t.home.legendsShowcase.subtitle}
        />

        <div ref={gridRef}>
          <ShelfRow gapClassName="gap-8 md:gap-12">
            {items.map((item, i) => (
              <div
                key={item.id}
                className={`reveal-stagger ${revealed ? "reveal-in" : ""}`}
                style={{ "--stagger-index": Math.min(i, 6) } as CSSProperties}
              >
                <PosterCard item={item} variant="icon" />
              </div>
            ))}
          </ShelfRow>
        </div>
      </div>
    </section>
  );
}
