"use client";

import Hero from "@/components/hero/Hero";
import EditorialIntro from "@/components/home/EditorialIntro";
import HomeSections from "@/components/sections/HomeSections";
import Footer from "@/components/layout/Footer";
import { AmbientProvider } from "@/components/sections/AmbientBackdrop";
import { useHomeFeed, type RawFeed } from "@/lib/useHomeFeed";
import { useChromeNav } from "@/lib/useChromeNav";

/**
 * `initialData` is fetched on the server by app/[lang]/page.tsx so the
 * homepage's HTML actually contains the archive. Without it every shelf,
 * heading and legend link rendered only after client JS ran, and the served
 * markup was an empty skeleton — no internal links for a crawler to follow
 * into the 72 legend pages, and nothing to read on the site's most important
 * page.
 */
export default function Home({
  initialData,
  lang = "ar",
  articles,
}: {
  initialData?: RawFeed;
  lang?: "ar" | "en";
  articles?: React.ReactNode;
}) {
  const { status, legends, feed, stats } = useHomeFeed(initialData);
  const chrome = useChromeNav(feed, legends);

  return (
    <AmbientProvider>
      <main id="top" className="relative z-10 flex-1">
        <Hero legends={legends} stats={stats} feed={feed} />
        {/* The Hero's own bottom fade already resolves to solid background
            color at its edge (no visible seam to hide), so this only needs
            to trim the small double-padding gap left between the Hero's
            stats row and the first section's heading — not pull the two
            sections into an overlap like the old, much-taller Hero needed. */}
        <div className="relative -mt-4 md:-mt-6">
          <HomeSections status={status} legendsCount={legends.length} feed={feed} />
        </div>
        {/* Sections showcase, then the luxurious editorial manifesto closes
            the homepage just before the footer. */}
        {articles}
        <EditorialIntro lang={lang} />
      </main>
      <div className="relative z-10">
        <Footer chrome={chrome} />
      </div>
    </AmbientProvider>
  );
}
