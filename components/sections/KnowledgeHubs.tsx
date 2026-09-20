"use client";

import type { CSSProperties } from "react";
import { useGridReveal, useReveal } from "@/lib/motionPresets";
import Link from "@/components/ui/Link";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowIcon, BookIcon, ScaleIcon, CalendarIcon, WaveIcon } from "@/components/ui/Icon";
import { useT } from "@/lib/i18n/useT";

const HUBS = [
  { id: "animals" as const, href: "/animals", Icon: BookIcon },
  { id: "compare" as const, href: "/compare", Icon: ScaleIcon },
  { id: "events" as const, href: "/events", Icon: CalendarIcon },
  // The ocean section. It sits with the hubs rather than with the category
  // shelves because that is what it is — a way into the whole corpus for one
  // subject — and because this row is the only place on the home page that
  // links to a standalone section at all. Without an entry here /ocean would
  // be reachable only from the sitemap.
  { id: "ocean" as const, href: "/ocean", Icon: WaveIcon },
];

/**
 * A dedicated knowledge shelf linking to the three standalone hubs —
 * animal encyclopedia, comparisons, and events. Positioned as site chrome
 * between the legend discovery shelves and the documentary archive so
 * visitors encounter it early without it crowding the legend-focused flow.
 *
 * Full-card links (no nested anchors), with an explicit CTA text at the
 * bottom matching the call-to-action language used elsewhere on the
 * platform.
 */
export default function KnowledgeHubs() {
  const revealRef = useReveal<HTMLDivElement>();
  const { ref: gridRef, revealed } = useGridReveal<HTMLDivElement>();
  const t = useT();
  const k = t.home.knowledge;

  return (
    <section
      id="knowledge"
      className="relative scroll-mt-24 py-16 md:py-20"
    >
      <div
        ref={revealRef}
        className="reveal page-container"
      >
        <SectionHeading
          className="mb-10 md:mb-14"
          eyebrow={k.eyebrow}
          title={k.title}
          subtitle={k.subtitle}
        />

        {/* Four across on a wide screen, two on a tablet. The row was
            `lg:grid-cols-3` while there were three hubs; a fourth card would
            otherwise have dropped onto a second row on its own. */}
        <div ref={gridRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HUBS.map(({ id, href, Icon }, i) => (
            <Link
              key={id}
              href={href}
              className={`luxe-card reveal-stagger group relative overflow-hidden rounded-[28px] p-8 outline-none transition-transform duration-700 ease-[var(--ease-cine)] hover:-translate-y-2 focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background md:p-10 ${
                revealed ? "reveal-in" : ""
              }`}
              style={{ "--stagger-index": Math.min(i, HUBS.length - 1) } as CSSProperties}
            >
              {/* Gold aura — only on hover to avoid competing with the section's own ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 -z-10 rounded-[26px] bg-accent-gold/20 opacity-0 blur-2xl transition-opacity duration-700 ease-[var(--ease-cine)] group-hover:opacity-60"
              />

              {/* Hairline highlight on the top edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -end-20 h-48 w-48 rounded-full bg-accent-gold/[0.1] blur-[60px] transition-opacity duration-700 group-hover:opacity-100 opacity-50"
              />
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-accent-gold/30 bg-accent-gold/[0.08] text-accent-gold-bright transition-all duration-700 ease-[var(--ease-cine)] group-hover:rotate-[8deg] group-hover:scale-110 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#f6e3b8] group-hover:via-[#d9b778] group-hover:to-[#b48b4f] group-hover:text-[#120e07] group-hover:shadow-[0_12px_32px_-8px_rgb(var(--accent-gold-rgb)/0.8)]">
                <Icon className="h-6 w-6" />
              </div>

              <h3 className="text-silk mt-8 font-heading text-3xl leading-tight font-black">
                {k[id].label}
              </h3>

              <p className="mt-3 text-sm leading-[1.9] text-neutral-400">
                {k[id].lede}
              </p>

              <span className="mt-8 inline-flex items-center gap-2 text-caption font-bold text-accent-gold transition-colors duration-300 group-hover:text-accent-gold-bright">
                {k[id].cta}
                <ArrowIcon
                  direction="left"
                  className="h-3.5 w-3.5 transition-transform duration-500 ease-[var(--ease-cine)] group-hover:-translate-x-1"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
