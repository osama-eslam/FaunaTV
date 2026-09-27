"use client";

import LegendsShowcase from "@/components/sections/LegendsShowcase";
import FeaturedDocumentary from "@/components/sections/FeaturedDocumentary";
import DiscoverChapter from "@/components/sections/DiscoverChapter";
import CategoryBanners from "@/components/sections/CategoryBanners";
import NewestLegends from "@/components/sections/NewestLegends";
import DocumentaryReel from "@/components/sections/DocumentaryReel";
import CategorySections from "@/components/sections/CategorySections";
import KnowledgeHubs from "@/components/sections/KnowledgeHubs";
import HomeCTA from "@/components/sections/HomeCTA";
import EmptyState from "@/components/ui/EmptyState";
import BrandDivider from "@/components/ui/BrandDivider";
import type { HomeFeed } from "@/lib/useHomeFeed";
import { useT } from "@/lib/i18n/useT";

function SectionSkeleton({ tall }: { tall?: boolean }) {
  return (
    <div className="page-container py-12">
      <div className="skeleton mb-3 h-3 w-20 rounded-md" />
      <div className="skeleton mb-8 h-8 w-60 rounded-lg" />
      <div className="flex gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className={`skeleton shrink-0 rounded-[16px] ${
              tall ? "w-[280px] sm:w-[336px]" : "w-[210px] sm:w-[244px]"
            }`}
            style={{ aspectRatio: "2 / 3" }}
          />
        ))}
      </div>
    </div>
  );
}

export default function HomeSections({
  status,
  legendsCount,
  feed,
}: {
  status: "loading" | "ready";
  legendsCount: number;
  feed: HomeFeed;
}) {
  const t = useT();
  if (status === "loading") {
    return (
      <div className="pt-10">
        <SectionSkeleton tall />
        <SectionSkeleton />
      </div>
    );
  }

  if (legendsCount === 0) {
    return <EmptyState title={t.home.emptyTitle} message={t.home.emptyMessage} />;
  }

  /*
    Everything below the first two sections is wrapped in `.defer-paint`
    (`content-visibility: auto` — see app/globals.css).

    The homepage renders ~218 images and ~5,600 DOM nodes in one document, and
    every shelf sits behind a frosted backdrop-filter surface. All of it used
    to be laid out and painted on first load regardless of how far below the
    fold it was. Deferring the off-screen part is the only way to cut that cost
    without taking cards off the page.

    The first two sections are left eager on a desktop viewport on purpose:
    LegendsShowcase and FeaturedDocumentary are at or near the fold there, and
    deferring something the reader is about to look at buys nothing and risks
    a blank frame.

    On a phone they are not near the fold. The hero is
    `min-h-[clamp(680px,100vh,1200px)]`, so it fills the screen on its own and
    both of these sections — roughly thirty cards and thirty image requests —
    were being laid out and painted entirely below it while the reader was
    still waiting for the headline. So they carry `defer-paint-mobile`
    (app/cards.css), which applies the same `content-visibility: auto` only
    under `max-width: 768px`.

    Nothing is removed from the DOM — deferred content is still found by
    in-page search, by assistive technology and by crawlers. Only the paint is
    postponed.
  */
  return (
    <div className="relative">
      <div className="defer-paint-mobile">
        <LegendsShowcase items={feed.legendaryIcons} />
      </div>
      <div className="defer-paint-mobile">
        <FeaturedDocumentary items={feed.legendaryIcons} />
      </div>
      <BrandDivider numeral="II" />
      <div className="defer-paint">
        <DiscoverChapter items={feed.mixedDiscover} />
      </div>
      <div className="defer-paint">
        <CategoryBanners banners={feed.categoryBanners} />
      </div>
      <div className="defer-paint">
        <NewestLegends items={feed.recentlyAdded} />
      </div>
      {/* After the free shelves on purpose: the category sections are part of
          the discovery flow, not the thing the homepage opens with. Renders
          nothing until a section actually has content. */}
      <div className="defer-paint">
        <CategorySections sections={feed.categorySections} />
      </div>
      <BrandDivider numeral="III" />
      <div className="defer-paint">
        <KnowledgeHubs />
      </div>
      <div className="defer-paint">
        <DocumentaryReel items={feed.documentaryShelf} />
      </div>
      <BrandDivider numeral="IV" />
      <div className="defer-paint">
        <HomeCTA legendsCount={legendsCount} />
      </div>
    </div>
  );
}
