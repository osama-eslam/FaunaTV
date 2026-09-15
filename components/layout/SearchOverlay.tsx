"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { needsUnoptimized } from "@/lib/imageSource";
import Link from "@/components/ui/Link";
import { Button } from "@/components/ui/Button";
import { SearchIcon } from "@/components/ui/Icon";
import { legendHref, type HomeFeed, type LegendCardRow } from "@/lib/useHomeFeed";
import { supabase } from "@/lib/supabase";
import { humanizeSlug, matchScore, type WeightedField } from "@/lib/searchMatch";
import { useLanguage, type Language } from "@/lib/i18n/language";
import { categoryLabel } from "@/lib/i18n/strings";
import { pickText } from "@/lib/i18n/pick";
import { useT } from "@/lib/i18n/useT";
import { trackSearch } from "@/lib/analytics/track";

type ResultType = "legend" | "category" | "video";

/**
 * Timeline event titles per legend, fetched once (and cached for the tab's
 * lifetime) the first time search opens — the homepage feed never needs this
 * data, so it isn't part of `useHomeFeed`. Search still works instantly
 * before this resolves; matches against timeline titles simply join in once
 * it does. Kept bilingual (both raw fields) so the active language can pick
 * the right one at query time without a second fetch.
 */
type TimelineTitleRow = { legend_id: string | null; title: string; title_en: string | null };
let timelineTitlesPromise: Promise<Map<string, TimelineTitleRow[]>> | null = null;
function loadTimelineTitles(): Promise<Map<string, TimelineTitleRow[]>> {
  if (!timelineTitlesPromise) {
    timelineTitlesPromise = Promise.resolve(
      supabase.from("legend_timelines").select("legend_id,title,title_en")
    ).then(({ data, error }) => {
      const map = new Map<string, TimelineTitleRow[]>();
      if (error || !data) return map;
      for (const row of data as TimelineTitleRow[]) {
        if (!row.legend_id) continue;
        const titles = map.get(row.legend_id);
        if (titles) titles.push(row);
        else map.set(row.legend_id, [row]);
      }
      return map;
    });
  }
  return timelineTitlesPromise;
}

type SearchResult = {
  type: ResultType;
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
};

const RESULT_LIMIT = 6;

function normalize(text: string): string {
  return text.trim().toLowerCase();
}

/**
 * Wraps the first matched span in a highlight. Prefers an exact substring
 * (still the common case); for a purely fuzzy/typo match there is no literal
 * span to underline, so the text renders plainly rather than guessing.
 */
function highlight(text: string, query: string): ReactNode {
  if (!query) return text;
  const needle = normalize(query);
  const haystack = normalize(text);
  const index = haystack.indexOf(needle);
  if (index === -1) return text;

  return (
    <>
      {text.slice(0, index)}
      <mark className="rounded-[3px] bg-accent-gold/25 text-accent-gold-bright">
        {text.slice(index, index + needle.length)}
      </mark>
      {text.slice(index + needle.length)}
    </>
  );
}

/**
 * Every field a legend can be found by, weighted by how strongly a match
 * there signals intent. `legend`'s own text fields arrive already resolved
 * to the active language (useHomeFeed's `legends` is language-projected);
 * only the separately-fetched timeline titles still carry both languages,
 * so `lang` picks the right one here.
 */
function legendSearchFields(
  legend: LegendCardRow,
  timelineTitles: Map<string, TimelineTitleRow[]>,
  lang: Language
): WeightedField[] {
  const titles = (timelineTitles.get(legend.id) ?? [])
    .map((row) => pickText(lang, row.title, row.title_en))
    .join(" ");
  return [
    { text: legend.name, weight: 10 },
    { text: humanizeSlug(legend.slug), weight: 9 },
    { text: legend.title, weight: 6 },
    { text: legend.quote ?? "", weight: 4 },
    { text: legend.sub_category ?? "", weight: 3 },
    { text: categoryLabel(lang, legend.category), weight: 3 },
    { text: legend.badge ?? "", weight: 2 },
    { text: legend.desc_text ?? "", weight: 2 },
    { text: titles, weight: 2 },
  ];
}

function buildResults(
  trimmed: string,
  legends: LegendCardRow[],
  feed: HomeFeed,
  timelineTitles: Map<string, TimelineTitleRow[]>,
  lang: Language,
  documentedSuffix: string
): SearchResult[] {
  if (!trimmed) {
    const legendResults: SearchResult[] = legends
      .filter((legend) => legend.is_featured)
      .slice(0, RESULT_LIMIT)
      .map((legend) => ({
        type: "legend",
        id: legend.id,
        title: legend.name,
        subtitle: legend.title,
        image: legend.card_image_url,
        href: legendHref(legend),
      }));

    const categoryResults: SearchResult[] = feed.categoryBanners.slice(0, RESULT_LIMIT).map((banner) => ({
      type: "category",
      id: banner.id,
      title: banner.title,
      subtitle: `${banner.count} ${documentedSuffix}`,
      image: banner.image,
      href: banner.href,
    }));

    const videoPool = feed.featuredDocumentary
      ? [
          {
            id: feed.featuredDocumentary.id,
            title: feed.featuredDocumentary.title,
            subtitle: feed.featuredDocumentary.legendName,
            image: feed.featuredDocumentary.image,
            href: feed.featuredDocumentary.legendHref,
          },
          ...feed.documentaryShelf,
        ]
      : feed.documentaryShelf;

    const videoResults: SearchResult[] = videoPool.slice(0, 3).map((video) => ({
      type: "video",
      id: video.id,
      title: video.title,
      subtitle: video.subtitle,
      image: video.image,
      href: video.href,
    }));

    return [...legendResults, ...categoryResults, ...videoResults];
  }

  // Relevance-ranked, fuzzy/bilingual/typo-tolerant matching once the user is
  // actually searching for something. See lib/searchMatch.ts.
  const legendResults: SearchResult[] = legends
    .map((legend) => ({
      legend,
      score: matchScore(trimmed, legendSearchFields(legend, timelineTitles, lang)),
    }))
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, RESULT_LIMIT)
    .map(({ legend }) => ({
      type: "legend",
      id: legend.id,
      title: legend.name,
      subtitle: legend.title,
      image: legend.card_image_url,
      href: legendHref(legend),
    }));

  const categoryResults: SearchResult[] = feed.categoryBanners
    .map((banner) => ({ banner, score: matchScore(trimmed, [{ text: banner.title, weight: 10 }]) }))
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, RESULT_LIMIT)
    .map(({ banner }) => ({
      type: "category",
      id: banner.id,
      title: banner.title,
      subtitle: `${banner.count} ${documentedSuffix}`,
      image: banner.image,
      href: banner.href,
    }));

  const videoPool = feed.featuredDocumentary
    ? [
        {
          id: feed.featuredDocumentary.id,
          title: feed.featuredDocumentary.title,
          subtitle: feed.featuredDocumentary.legendName,
          image: feed.featuredDocumentary.image,
          href: feed.featuredDocumentary.legendHref,
        },
        ...feed.documentaryShelf,
      ]
    : feed.documentaryShelf;

  const videoResults: SearchResult[] = videoPool
    .map((video) => ({
      video,
      score: matchScore(trimmed, [
        { text: video.title, weight: 8 },
        { text: video.subtitle, weight: 5 },
      ]),
    }))
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, RESULT_LIMIT)
    .map(({ video }) => ({
      type: "video",
      id: video.id,
      title: video.title,
      subtitle: video.subtitle,
      image: video.image,
      href: video.href,
    }));

  return [...legendResults, ...categoryResults, ...videoResults];
}

const THUMB: Record<ResultType, string> = {
  legend: "h-16 w-12 rounded-lg",
  category: "h-14 w-14 rounded-lg",
  video: "h-[45px] w-20 rounded-md",
};

export default function SearchOverlay({
  legends,
  feed,
  onClose,
}: {
  legends: LegendCardRow[];
  feed: HomeFeed;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [timelineTitles, setTimelineTitles] = useState<Map<string, TimelineTitleRow[]>>(new Map());
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const { lang } = useLanguage();
  const t = useT();

  useEffect(() => {
    let cancelled = false;
    void loadTimelineTitles().then((map) => {
      if (!cancelled) setTimelineTitles(map);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const trimmed = query.trim();
  const results = useMemo(
    () => buildResults(trimmed, legends, feed, timelineTitles, lang, t.common.documentedLegendCountSuffix),
    [trimmed, legends, feed, timelineTitles, lang, t]
  );

  // Debounced so a search query is logged once the user pauses typing, not on every keystroke.
  useEffect(() => {
    if (!trimmed) return;
    const timer = window.setTimeout(() => trackSearch(trimmed, results.length), 600);
    return () => window.clearTimeout(timer);
  }, [trimmed, results.length]);

  const grouped = useMemo(() => {
    const groups: { type: ResultType; items: SearchResult[]; offset: number }[] = [];
    let offset = 0;
    for (const type of ["legend", "category", "video"] as ResultType[]) {
      const items = results.filter((r) => r.type === type);
      if (items.length === 0) continue;
      groups.push({ type, items, offset });
      offset += items.length;
    }
    return groups;
  }, [results]);

  // Reset the keyboard-active row whenever the query changes. Adjusted during
  // render rather than in an effect, so it never causes an extra post-commit
  // render (see: https://react.dev/learn/you-might-not-need-an-effect).
  const [lastTrimmed, setLastTrimmed] = useState(trimmed);
  if (trimmed !== lastTrimmed) {
    setLastTrimmed(trimmed);
    setActiveIndex(0);
  }

  useEffect(() => {
    inputRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((i) => (results.length === 0 ? 0 : (i + 1) % results.length));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((i) => (results.length === 0 ? 0 : (i - 1 + results.length) % results.length));
      } else if (event.key === "Enter") {
        const target = itemRefs.current[activeIndex];
        target?.click();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, activeIndex, results.length]);

  useEffect(() => {
    itemRefs.current[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.search.dialogAria}
      className="fixed inset-0 z-[60] flex justify-center overflow-y-auto bg-background/95 px-6 pt-24 pb-16 backdrop-blur-md"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl">
        <div className="flex items-center gap-4 border-b border-edge pb-4 transition-all duration-500 ease-[var(--ease-cine)] focus-within:border-accent-gold/60 focus-within:shadow-[0_16px_48px_-20px_rgb(var(--accent-gold-rgb) / 0.4)]">
          <SearchIcon className="h-[22px] w-[22px] shrink-0 text-accent-gold transition-transform duration-300 focus-within:scale-105" />

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.search.placeholder}
            aria-label={t.search.inputAria}
            className="w-full min-w-0 bg-transparent font-heading text-xl font-bold text-white placeholder:font-sans placeholder:text-base placeholder:font-normal placeholder:text-neutral-600 focus:outline-none md:text-2xl"
          />

          <Button onClick={onClose} variant="ghost" size="sm" aria-label={t.search.closeAria}>
            {t.search.close}
          </Button>
        </div>

        <p className="mt-6 text-micro font-bold tracking-[0.22em] text-neutral-500">
          {trimmed ? `${t.search.resultsCount} · ${results.length}` : t.search.suggestions}
        </p>

        {results.length > 0 ? (
          <div className="mt-4 space-y-7">
            {grouped.map((group) => (
              <div key={group.type}>
                <p className="mb-2 px-1 text-micro font-bold tracking-[0.16em] text-accent-gold/70">
                  {t.search.groups[group.type]}
                </p>
                <ul className="space-y-1">
                  {group.items.map((item, indexInGroup) => {
                    const flatIndex = group.offset + indexInGroup;
                    const isActive = flatIndex === activeIndex;
                    return (
                      <li key={`${item.type}-${item.id}`}>
                        <Link
                          ref={(node) => {
                            itemRefs.current[flatIndex] = node;
                          }}
                          href={item.href}
                          onClick={onClose}
                          onMouseEnter={() => setActiveIndex(flatIndex)}
                          style={{ animationDelay: `${Math.min(flatIndex, 8) * 30}ms` }}
                          className={`animate-suggestion-in flex items-center gap-4 rounded-xl p-3 transition-colors duration-200 ${
                            isActive ? "bg-white/[0.07]" : "hover:bg-white/[0.06]"
                          }`}
                        >
                          <span className={`relative shrink-0 overflow-hidden ${THUMB[item.type]}`}>
                            <Image
                              src={item.image}
                              unoptimized={needsUnoptimized(item.image)}
                              alt=""
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate font-bold text-white">
                              {highlight(item.title, trimmed)}
                            </span>
                            <span className="mt-0.5 block truncate text-caption text-neutral-400">
                              {highlight(item.subtitle, trimmed)}
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-8 text-sm text-neutral-500">{t.search.noResults(trimmed)}</p>
        )}

        <p className="mt-10 border-t border-white/[0.06] pt-5 text-micro leading-relaxed text-neutral-500">
          {t.search.footerNote}
        </p>
      </div>
    </div>
  );
}
