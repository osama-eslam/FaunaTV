"use client";

import type { CSSProperties } from "react";
import PosterCard from "@/components/ui/PosterCard";
import { CrownIcon } from "@/components/ui/Icon";
import { toCard, type LegendCardRow } from "@/lib/useHomeFeed";
import { useLanguage } from "@/lib/i18n/language";
import { useT } from "@/lib/i18n/useT";

/**
 * The Premium Service grid.
 *
 * An *additional* discovery surface, never a relocation. Every legend shown
 * here is still published in its own category shelf on the home page and still
 * reachable at its own canonical URL — this page filters the same rows the
 * home feed already loaded rather than moving anything out of it. That is why
 * it takes `legends` as a prop instead of running its own query: one fetch,
 * one source of truth, and no way for the two surfaces to drift apart.
 *
 * Cards are the site's existing PosterCard in its `feature` size, so a premium
 * legend looks like the same object here as it does everywhere else — its
 * gilded frame comes from `is_premium` on the row, not from being on this page.
 */
export default function PremiumCollection({ legends }: { legends: LegendCardRow[] }) {
  const { lang } = useLanguage();
  const t = useT();

  if (legends.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-white/12 bg-white/[0.02] px-6 py-16 text-center text-sm text-neutral-400">
        {t.premium.collectionEmpty}
      </p>
    );
  }

  const cards = legends.map((row) => toCard(row, lang));

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-neutral-400">
          <CrownIcon className="h-3.5 w-3.5 text-accent-gold" />
          {t.premium.collectionCount(cards.length)}
        </span>
      </div>

      {/* Same flex-wrap grid the World page uses for its `feature` cards, so
          the two largest card surfaces on the site share one rhythm. */}
      <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-12 sm:gap-x-8 sm:gap-y-16 lg:justify-start lg:gap-x-10">
        {cards.map((item, index) => (
          <div
            key={item.id}
            className="reveal-stagger reveal-in"
            style={{ "--stagger-index": Math.min(index, 12) } as CSSProperties}
          >
            <PosterCard item={item} variant="feature" />
          </div>
        ))}
      </div>

      {/* Stated plainly, because a curated page can otherwise read as though
          the content has been moved behind it. */}
      <p className="mt-14 text-center text-[13px] text-neutral-500">
        {t.premium.alsoInSections}
      </p>
    </>
  );
}
