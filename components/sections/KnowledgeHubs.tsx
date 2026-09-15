"use client";

import type { CSSProperties } from "react";
import { useGridReveal, useReveal } from "@/lib/motionPresets";
import Link from "@/components/ui/Link";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowIcon, BookIcon, ScaleIcon, CalendarIcon } from "@/components/ui/Icon";
import { useT } from "@/lib/i18n/useT";

const HUBS = [
  { id: "animals" as const, href: "/animals", Icon: BookIcon },
  { id: "compare" as const, href: "/compare", Icon: ScaleIcon },
  { id: "events" as const, href: "/events", Icon: CalendarIcon },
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
      className="relative scroll-mt-24 border-t border-white/[0.04] py-16 md:py-20"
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

        <div ref={gridRef} className="grid gap-6 lg:grid-cols-3">
          {HUBS.map(({ id, href, Icon }, i) => (
            <Link
              key={id}
              href={href}
              className={`reveal-stagger group relative overflow-hidden rounded-[20px] border border-white/[0.07] bg-surface p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] outline-none transition-[transform,border-color,box-shadow] duration-700 ease-[var(--ease-cine)] hover:-translate-y-2 hover:border-accent-gold/45 hover:shadow-[0_44px_90px_-26px_rgba(0,0,0,1)] focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background md:p-10 ${
                revealed ? "reveal-in" : ""
              }`}
              style={{ "--stagger-index": Math.min(i, 2) } as CSSProperties}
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

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent-gold/30 bg-accent-gold/[0.08] text-accent-gold shadow-[0_0_24px_-8px_rgb(var(--accent-gold-rgb) / 0.5)] transition-all duration-500 ease-[var(--ease-cine)] group-hover:scale-110 group-hover:bg-accent-gold group-hover:text-background group-hover:shadow-[0_0_32px_-6px_rgba(221,192,138,0.6)]">
                <Icon className="h-6 w-6" />
              </div>

              <h3 className="mt-7 font-heading text-2xl leading-tight font-black text-white">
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
