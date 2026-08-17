"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "@/components/ui/Link";
import PosterCard from "@/components/ui/PosterCard";
import { CrownIcon } from "@/components/ui/Icon";
import { needsUnoptimized } from "@/lib/imageSource";
import { toCard, type LegendCardRow } from "@/lib/useHomeFeed";
import { pickNullableText } from "@/lib/i18n/pick";
import { useLanguage, type Language } from "@/lib/i18n/language";
import { useT } from "@/lib/i18n/useT";

/**
 * The Premium Service collection.
 *
 * An *additional* discovery surface, never a relocation. Every legend shown
 * here is still published in its own category shelf on the home page and still
 * reachable at its own canonical URL — this page filters the same rows the
 * home feed already loaded rather than moving anything out of it. That is why
 * it takes `legends` as a prop instead of running its own query: one fetch,
 * one source of truth, and no way for the two surfaces to drift apart.
 *
 * The layout is deliberately not a uniform grid, and that is the whole point of
 * this file. It previously rendered every row at PosterCard's `feature` size —
 * the largest card on the site, 460px wide at 2/3 aspect, so roughly 690px tall.
 * Three of those fill a 1500px row, which meant any real number of premium
 * legends became a tall column of identical slabs with no hierarchy: nothing
 * led, nothing followed, and a page selling a subscription looked exactly like
 * a category listing that happened to be longer.
 *
 * So it now reads as a catalogue: a value strip stating what the money buys, a
 * single wide centrepiece that opens the collection, then the rest as a proper
 * gallery wall of `collection`-size cards with catalogue numbers. Five per row
 * instead of three, at a size where the set reads as a set.
 *
 * The cards themselves are still the site's own PosterCard. A premium legend
 * has to look like the same object here as it does on the home page — its
 * gilded frame comes from `is_premium` on the row, not from being on this page.
 */

/** Below this, a centrepiece plus a two-card "gallery" reads as a mistake. */
const MIN_FOR_LEAD = 3;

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

  /**
   * The centrepiece is simply the first row, because the order arriving here has
   * already been rotated by the page (lib/premium/rotation.ts). Choosing here
   * as well would fight that — the grid would rotate while the top of the page
   * stayed pinned to the same legend.
   *
   * This replaces an earlier preference for `is_featured`. Rotation and a fixed
   * editorial pick are the same slot, and rotation is what this surface is now
   * asked to do; `is_featured` still leads its own shelves everywhere else.
   */
  const lead = legends.length >= MIN_FOR_LEAD ? legends[0] : null;
  const rest = lead ? legends.slice(1) : legends;

  const included = [
    t.premium.collectionIncludes.chapters,
    t.premium.collectionIncludes.timelines,
    t.premium.collectionIncludes.films,
  ];

  return (
    <>
      {/* What the subscription actually contains, stated before any artwork.
          On a paid surface the inventory is the argument, so it leads. */}
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-y border-white/[0.08] py-5">
        <span className="inline-flex items-center gap-2.5 text-[13px] font-semibold text-neutral-300">
          <CrownIcon className="h-3.5 w-3.5 shrink-0 text-accent-gold" />
          {t.premium.collectionCount(legends.length)}
        </span>

        <ul className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {included.map((label) => (
            <li
              key={label}
              className="inline-flex items-center gap-2 rounded-full border border-accent-gold/20 bg-accent-gold/[0.06] px-3.5 py-1.5 text-[11.5px] font-semibold tracking-[0.02em] text-accent-gold/90"
            >
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent-gold/70" />
              {label}
            </li>
          ))}
        </ul>
      </div>

      {lead && <LeadPanel row={lead} lang={lang} eyebrow={t.premium.collectionLeadEyebrow} cta={t.home.featured.cta} />}

      {rest.length > 0 && (
        <>
          {lead && (
            <div className="mt-20 flex items-center gap-4">
              <h2 className="text-[12px] font-bold tracking-[0.28em] text-neutral-400">
                {t.premium.collectionAllLabel}
              </h2>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-l from-white/12 to-transparent"
              />
            </div>
          )}

          {/* A grid rather than the old flex-wrap, with the cards made fluid by
              `poster-fluid` (globals.css).

              The fluid part is not decoration. PosterCard's `collection` size
              is a fixed `w-[210px] sm:w-[244px] shrink-0`, and this grid asks
              for more columns than that width fits at every single breakpoint —
              2×210 needs 440px of a 360px phone's 312 usable, and 5×244 needs
              1380 of an xl screen's 1200. The cards overflowed their cells and
              ran into each other. Letting them take the cell width instead
              fixes it at every size at once, rather than hand-tuning a column
              count per breakpoint and hoping the next screen size agrees. */}
          <div
            className={`grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-7 xl:grid-cols-5 xl:gap-x-8 ${
              lead ? "mt-9" : "mt-12"
            }`}
          >
            {rest.map((row, index) => {
              const item = toCard(row, lang);
              return (
                <div
                  key={item.id}
                  className="reveal-stagger reveal-in poster-fluid w-full"
                  style={{ "--stagger-index": Math.min(index, 12) } as CSSProperties}
                >
                  {/* The catalogue number. Small, muted, and outside the poster
                      — it labels the card the way a gallery labels a print,
                      which is the cue that turns a grid into a collection. */}
                  <div className="mb-2.5 flex items-center gap-2.5">
                    <span className="font-heading text-[11px] font-bold tracking-[0.14em] text-accent-gold/55 tabular-nums">
                      {catalogueNumber(index + 1, lang)}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-gradient-to-l from-accent-gold/18 to-transparent"
                    />
                  </div>

                  <PosterCard item={item} variant="collection" />
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Stated plainly, because a curated page can otherwise read as though
          the content has been moved behind it. */}
      <p className="mt-16 text-center text-[13px] text-neutral-500">
        {t.premium.alsoInSections}
      </p>
    </>
  );
}

/** `01`, `02`… in the active language's digits — the site localises numerals elsewhere. */
function catalogueNumber(n: number, lang: Language): string {
  const padded = String(n).padStart(2, "0");
  return lang === "ar" ? padded.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]) : padded;
}

/**
 * The centrepiece — one legend at full width, landscape rather than portrait.
 *
 * Landscape is the load-bearing choice. Every other card on this page (and on
 * the site) is a 2/3 portrait, so a wide panel is the one shape that reads as a
 * different tier of object rather than as a bigger version of the same one.
 * It also lets the description breathe, which a poster overlay cannot.
 */
function LeadPanel({
  row,
  lang,
  eyebrow,
  cta,
}: {
  row: LegendCardRow;
  lang: Language;
  eyebrow: string;
  cta: string;
}) {
  const item = toCard(row, lang);
  // The full description, not the card's one-line subtitle. A panel this size
  // can carry it, and it is the only place on the surface where a premium
  // legend gets to make its own case at length.
  const description =
    pickNullableText(lang, row.desc_text, row.desc_text_en)?.trim() || item.subtitle;

  return (
    <Link
      href={item.href}
      className="group mt-12 block outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-[26px]"
    >
      <article className="relative overflow-hidden rounded-[26px] border border-accent-gold/35 bg-surface shadow-[0_30px_80px_-32px_rgba(0,0,0,0.9),0_0_60px_-26px_rgba(201,169,106,0.45)] transition-[border-color,box-shadow] duration-700 ease-[var(--ease-cine)] group-hover:border-accent-gold/60">
        {/* Tall on phones, cinematic on desktop. A 21/9 crop on a narrow screen
            would leave the artwork a letterbox strip with the copy on top of it. */}
        <div className="relative aspect-[4/5] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
          <Image
            src={item.backdrop}
            unoptimized={needsUnoptimized(item.backdrop)}
            alt={item.title}
            fill
            sizes="(min-width: 1536px) 1500px, 100vw"
            priority
            className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-cine)] group-hover:scale-[1.03]"
          />

          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/65 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-transparent to-transparent" />
          </div>

          {/* The same hairline gold inlay the premium PosterCard carries, so the
              centrepiece is visibly the same family of object. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-px z-10 rounded-[25px] border border-accent-gold/[0.28] transition-colors duration-700 ease-[var(--ease-cine)] group-hover:border-accent-gold/50"
          />

          <div className="absolute inset-x-0 bottom-0 z-20 p-7 md:p-12 lg:p-14">
            <div className="max-w-2xl text-start transition-transform duration-700 ease-[var(--ease-cine)] group-hover:-translate-y-1">
              <div className="flex items-center gap-3">
                <CrownIcon className="h-4 w-4 shrink-0 text-accent-gold" />
                <span className="text-[11px] font-bold tracking-[0.28em] text-accent-gold">
                  {eyebrow}
                </span>
              </div>

              <h2 className="mt-4 font-heading text-3xl leading-[1.12] font-black text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.95)] md:text-5xl lg:text-6xl">
                {item.title}
              </h2>

              {description && (
                <p className="mt-5 line-clamp-3 text-[14px] leading-[1.9] text-neutral-300 md:text-[15px]">
                  {description}
                </p>
              )}

              {/* A span, not a nested link — the whole panel is already the
                  anchor, and an <a> inside an <a> is invalid markup that React
                  will hydrate into a broken click target. */}
              <span className="mt-7 inline-flex items-center gap-2 rounded-full border border-accent-gold/45 bg-accent-gold/10 px-6 py-2.5 text-[13px] font-bold text-accent-gold backdrop-blur-md transition-colors duration-500 group-hover:border-accent-gold/75 group-hover:bg-accent-gold/20">
                {cta}
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
