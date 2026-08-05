"use client";

import { useReveal } from "@/lib/motionPresets";
import type { LegendPageData } from "@/lib/useLegendData";

/** A quiet strip of stat facts directly under the hero — hidden entirely when the legend carries none. */
export default function LegendQuickFacts({ legend }: { legend: LegendPageData["legend"] }) {
  const revealRef = useReveal<HTMLElement>();
  const stats = Object.entries(legend.stats ?? {});
  if (stats.length === 0) return null;

  return (
    <section
      ref={revealRef}
      className="reveal relative overflow-hidden border-y border-white/[0.06] bg-white/[0.02]"
    >
      <div className="ambient-glow pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto flex w-full max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {stats.map(([key, value], i) => (
          <div key={key} className="flex items-center gap-10">
            {i > 0 && (
              <span aria-hidden="true" className="hidden h-8 w-px bg-white/10 sm:block" />
            )}
            <div className="text-center">
              <p className="font-heading text-2xl font-black text-accent-gold md:text-3xl">
                {value}
              </p>
              <p className="mt-1 text-xs text-neutral-400">{key}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
