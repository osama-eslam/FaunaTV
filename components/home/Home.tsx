"use client";

import Hero from "@/components/hero/Hero";
import HomeSections from "@/components/sections/HomeSections";
import Footer from "@/components/layout/Footer";
import { AmbientProvider } from "@/components/sections/AmbientBackdrop";
import { useHomeFeed } from "@/lib/useHomeFeed";

export default function Home() {
  const { status, legends, feed, stats } = useHomeFeed();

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
      </main>
      <div className="relative z-10">
        <Footer legends={legends} feed={feed} />
      </div>
    </AmbientProvider>
  );
}
