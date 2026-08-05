"use client";

import type { CSSProperties } from "react";
import { useGridReveal, useReveal } from "@/lib/motionPresets";
import ShelfRow from "@/components/ui/ShelfRow";
import PosterCard from "@/components/ui/PosterCard";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ShelfCardData } from "@/lib/useHomeFeed";
import { useT } from "@/lib/i18n/useT";

export default function DiscoverChapter({ items }: { items: ShelfCardData[] }) {
  const revealRef = useReveal<HTMLDivElement>();
  const { ref: gridRef, revealed } = useGridReveal<HTMLDivElement>();
  const t = useT();

  if (items.length === 0) return null;

  return (
    <section
      id="discover"
      ref={revealRef}
      className="reveal relative scroll-mt-24 border-t border-white/[0.04] py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-[1500px] px-6 md:px-10">
        <div className="mb-10 grid gap-6 md:grid-cols-[1fr_1.3fr] md:gap-16">
          <SectionHeading eyebrow={t.home.discover.eyebrow} title={t.home.discover.title} />
          <div className="flex items-end">
            <p className="text-sm leading-[2] text-neutral-400 md:text-[15px]">
              {t.home.discover.description}
            </p>
          </div>
        </div>

        <div ref={gridRef}>
          <ShelfRow gapClassName="gap-6 md:gap-8">
            {items.map((item, i) => (
              <div
                key={item.id}
                className={`reveal-stagger ${revealed ? "reveal-in" : ""}`}
                style={{ "--stagger-index": Math.min(i, 6) } as CSSProperties}
              >
                <PosterCard item={item} variant="collection" />
              </div>
            ))}
          </ShelfRow>
        </div>
      </div>
    </section>
  );
}
