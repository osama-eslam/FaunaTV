"use client";

import type { CSSProperties } from "react";
import { useGridReveal, useReveal } from "@/lib/motionPresets";
import ShelfRow from "@/components/ui/ShelfRow";
import SectionHeading from "@/components/ui/SectionHeading";
import CategoryCard from "@/components/ui/CategoryCard";
import type { CategoryBanner } from "@/lib/useHomeFeed";
import { useT } from "@/lib/i18n/useT";

/**
 * A horizontal, streaming-platform-style shelf — every world the archive
 * currently has, never truncated. Vertical stacking and grid layouts were
 * deliberately ruled out: this should feel like browsing distinct worlds,
 * not scanning a category list.
 */
export default function CategoryBanners({ banners }: { banners: CategoryBanner[] }) {
  const revealRef = useReveal<HTMLDivElement>();
  const { ref: gridRef, revealed } = useGridReveal<HTMLDivElement>();
  const t = useT();

  if (banners.length === 0) return null;

  return (
    <section id="worlds" className="relative scroll-mt-24 border-t border-white/[0.04] py-16 md:py-20">
      <div
        ref={revealRef}
        className="reveal mx-auto w-full max-w-[1500px] px-6 md:px-10"
      >
        <SectionHeading
          className="mb-10 md:mb-14"
          eyebrow={t.home.categoryBanners.eyebrow}
          title={t.home.categoryBanners.title}
          subtitle={t.home.categoryBanners.subtitle}
        />

        <div ref={gridRef}>
          <ShelfRow gapClassName="gap-6 md:gap-8">
            {banners.map((banner, i) => (
              <div
                key={banner.id}
                className={`reveal-stagger ${revealed ? "reveal-in" : ""}`}
                style={{ "--stagger-index": Math.min(i, 6) } as CSSProperties}
              >
                <CategoryCard title={banner.title} image={banner.image} href={banner.href} />
              </div>
            ))}
          </ShelfRow>
        </div>
      </div>
    </section>
  );
}
