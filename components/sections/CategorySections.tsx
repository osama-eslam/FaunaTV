"use client";

import type { CSSProperties } from "react";
import { useGridReveal, useReveal } from "@/lib/motionPresets";
import ShelfRow from "@/components/ui/ShelfRow";
import PosterCard from "@/components/ui/PosterCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Link from "@/components/ui/Link";
import { ArrowIcon } from "@/components/ui/Icon";
import type { CategorySection } from "@/lib/useHomeFeed";
import { useT } from "@/lib/i18n/useT";

/**
 * The homepage's category rails — one per category section that has content
 * (the sections whose content previously lived behind the premium tier; the
 * archive is now free, but each keeps its own standalone shelf).
 *
 * Seated among the free shelves and built from the same `ShelfRow` +
 * `PosterCard` pair they use, so a category reads as part of the site rather
 * than as a different tier grafted onto it. Featured items first, then newest
 * — the same ordering convention every other shelf uses.
 *
 * Empty sections never reach this component — `buildFeed` drops them — so
 * there is no headline over an empty rail, and the first upload makes the
 * rail appear with no deploy.
 */
export default function CategorySections({ sections }: { sections: CategorySection[] }) {
  if (sections.length === 0) return null;

  return (
    <>
      {sections.map((section) => (
        <CategoryRail key={section.slug} section={section} />
      ))}
    </>
  );
}

function CategoryRail({ section }: { section: CategorySection }) {
  const revealRef = useReveal<HTMLDivElement>();
  const { ref: gridRef, revealed } = useGridReveal<HTMLDivElement>();
  const t = useT();

  return (
    <section
      id={section.slug}
      ref={revealRef}
      className="reveal relative scroll-mt-24 border-t border-white/[0.04] py-14 md:py-18"
    >
      <div className="mx-auto w-full max-w-[1500px] px-6 md:px-10">
        <header className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div className="min-w-0">
            <SectionHeading
              eyebrow={t.categoryPage.eyebrow}
              title={section.title}
              scale="compact"
            />
            {section.description && (
              <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-neutral-500">
                {section.description}
              </p>
            )}
          </div>

          <Link
            href={section.href}
            className="group inline-flex shrink-0 items-center gap-2 pb-1 text-[12.5px] font-bold text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
          >
            {t.categoryPage.seeAll}
            <ArrowIcon className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </header>

        <div ref={gridRef}>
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
    </section>
  );
}