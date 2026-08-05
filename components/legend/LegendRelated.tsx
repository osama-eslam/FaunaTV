"use client";

import ShelfRow from "@/components/ui/ShelfRow";
import PosterCard from "@/components/ui/PosterCard";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ShelfCardData } from "@/lib/useHomeFeed";
import { useT } from "@/lib/i18n/useT";

/**
 * Reuses the homepage's largest, most ceremonial card treatment rather than
 * inventing a third card design for this one section — "collectible" is
 * exactly what that variant was already built for.
 */
export default function LegendRelated({ items }: { items: ShelfCardData[] }) {
  const t = useT();
  if (items.length === 0) return null;

  return (
    <section className="relative py-16 md:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 flex items-end justify-between gap-6 md:mb-14">
          <SectionHeading
            className="min-w-0"
            eyebrow={t.legendPage.related.eyebrow}
            title={t.legendPage.related.title}
            subtitle={t.legendPage.related.subtitle}
          />
          <span className="hidden shrink-0 pb-1 text-xs font-medium text-neutral-500 sm:inline">
            {items.length} {t.common.legendCountSuffix}
          </span>
        </header>
        <ShelfRow gapClassName="gap-6 md:gap-7">
          {items.map((item) => (
            <PosterCard key={item.id} item={item} variant="icon" />
          ))}
        </ShelfRow>
      </div>
    </section>
  );
}
