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

  return (
    <div className="relative">
      <LegendsShowcase items={feed.legendaryIcons} />
      <FeaturedDocumentary items={feed.legendaryIcons} />
      <BrandDivider numeral="II" />
      <DiscoverChapter items={feed.mixedDiscover} />
      <CategoryBanners banners={feed.categoryBanners} />
      <NewestLegends items={feed.recentlyAdded} />
      {/* After the free shelves on purpose: the category sections are part of
          the discovery flow, not the thing the homepage opens with. Renders
          nothing until a section actually has content. */}
      <CategorySections sections={feed.categorySections} />
      <BrandDivider numeral="III" />
      <KnowledgeHubs />
      <DocumentaryReel items={feed.documentaryShelf} />
      <BrandDivider numeral="IV" />
      <HomeCTA legendsCount={legendsCount} />
    </div>
  );
}
