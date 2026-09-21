"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import type {
  LegendRow,
  LegendVideoRow,
  StoryChapterRow,
  TimelineRow,
} from "@/lib/supabase";
import { legendHref, type ShelfCardData } from "@/lib/useHomeFeed";
import { hashSalt, shuffleTail } from "@/lib/randomize";
import { useSessionSeed } from "@/lib/useSessionSeed";
import { useLanguage, type Language } from "@/lib/i18n/language";
import { categoryLabel } from "@/lib/i18n/strings";
import { pickNullableText, pickText } from "@/lib/i18n/pick";
import {
  LEGEND_COLUMNS,
  LEGEND_VIDEO_COLUMNS,
  RELATED_CANDIDATE_LIMIT,
  RELATED_COLUMNS,
  STORY_CHAPTER_COLUMNS,
  TIMELINE_COLUMNS,
} from "@/lib/legendColumns";
import {
  localizeChapter,
  localizeLegend,
  localizeTimelineEvent,
  localizeVideo,
} from "@/lib/i18n/localize";

export type LegendPageData = {
  legend: LegendRow;
  videos: LegendVideoRow[];
  chapters: StoryChapterRow[];
  timeline: TimelineRow[];
  /** Other legends worth discovering next — same world first, same category otherwise. */
  related: ShelfCardData[];
};

/**
 * What's actually fetched/cached — every field still carries both languages;
 * localization happens at hook-return time (see useLegendData below), keyed
 * off the active language. Also the server→client hydration payload.
 */
export type RawLegendData = {
  legend: LegendRow;
  videos: LegendVideoRow[];
  chapters: StoryChapterRow[];
  timeline: TimelineRow[];
  relatedRows: RelatedRow[];
};

type LegendDataState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "empty" }
  | { status: "ready"; data: LegendPageData };

type RawSettledState =
  | { status: "error"; message: string }
  | { status: "empty" }
  | { status: "ready"; data: RawLegendData };

export type RelatedRow = Pick<
  LegendRow,
  | "id"
  | "slug"
  | "name"
  | "name_en"
  | "title"
  | "title_en"
  | "category"
  | "sub_category"
  | "sub_category_en"
  | "quote"
  | "quote_en"
  | "badge"
  | "badge_en"
  | "card_image_url"
  | "backdrop_image_url"
  | "is_featured"
  | "is_premium"
>;

const RELATED_LIMIT = 10;

/**
 * Legends sharing this one's exact world lead the rail; the rest fill in
 * from its wider category. Featured legends still lead within each of those
 * two tiers, but the remainder is shuffled (seeded per-session, salted per
 * legend) so "More Like This" doesn't freeze into the same order forever.
 *
 * Grouping compares the raw (always-Arabic) `sub_category` — a stable,
 * language-independent key — only the returned card's text is localized.
 */
function buildRelated(
  rows: RelatedRow[],
  subCategory: string | null,
  salt: number,
  lang: Language,
  seed: number
): ShelfCardData[] {
  const sameWorld = rows.filter((row) => row.sub_category === subCategory);
  const rest = rows.filter((row) => row.sub_category !== subCategory);
  const ordered = [
    ...shuffleTail(sameWorld, (row) => row.is_featured, seed, salt),
    ...shuffleTail(rest, (row) => row.is_featured, seed, salt + 1),
  ];

  return ordered.slice(0, RELATED_LIMIT).map((row) => {
    const quote = pickNullableText(lang, row.quote, row.quote_en);
    return {
      id: row.id,
      title: pickText(lang, row.name, row.name_en),
      subtitle: quote?.trim() || pickText(lang, row.title, row.title_en),
      badge: pickNullableText(lang, row.badge, row.badge_en) ?? "",
      kicker:
        pickNullableText(lang, row.sub_category, row.sub_category_en)?.trim() ||
        categoryLabel(lang, row.category),
      image: row.card_image_url,
      backdrop: row.backdrop_image_url || row.card_image_url,
      href: legendHref(row),
      featured: row.is_featured,
      isPremium: row.is_premium,
    };
  });
}

/**
 * The Supabase client, imported at the point of use.
 *
 * Every legend page is server-rendered with its complete payload, and the
 * hook below now skips this function entirely when it has one — so on the
 * site's highest-traffic page type the client is never needed. A static
 * import still put ~250KB of it in front of hydration. See the same change in
 * lib/useHomeFeed.ts and lib/categories.ts.
 */
async function client() {
  return (await import("@/lib/supabase")).supabase;
}

async function fetchLegendData(
  slug: string,
  partialData?: { legend: LegendRow; videos: LegendVideoRow[] }
): Promise<RawSettledState> {
  try {
    const supabase = await client();
    let legend: LegendRow;

    // Use prefetched legend if available (server-side cache), avoiding double-fetch
    if (partialData?.legend) {
      legend = partialData.legend;
    } else {
      const { data, error } = await supabase
        .from("legends")
        .select(LEGEND_COLUMNS)
        .eq("slug", slug)
        .maybeSingle();

      if (error) throw new Error(error.message);
      if (!data) return { status: "empty" };

      legend = data as LegendRow;
    }

    // Chapters, the timeline and the related rail, in parallel. Reached only
    // when this mount had no server payload (see the hook) — a client-side
    // navigation, or a retry after an error.
    const [chaptersRes, timelineRes, relatedRes, videosRes] = await Promise.all([
      supabase
        .from("story_chapters")
        .select(STORY_CHAPTER_COLUMNS)
        .eq("legend_id", legend.id)
        .order("display_order", { ascending: true }),
      supabase
        .from("legend_timelines")
        .select(TIMELINE_COLUMNS)
        .eq("legend_id", legend.id)
        .order("display_order", { ascending: true }),
      supabase
        .from("legends")
        .select(RELATED_COLUMNS)
        .eq("category", legend.category)
        .neq("id", legend.id)
        .order("created_at", { ascending: false })
        .limit(RELATED_CANDIDATE_LIMIT),
      // Only fetch videos if not already provided via prefetch
      partialData?.videos ? Promise.resolve({ data: partialData.videos, error: null }) : supabase
        .from("legend_videos")
        .select(LEGEND_VIDEO_COLUMNS)
        .eq("legend_id", legend.id)
        .order("display_order", { ascending: true }),
    ]);

    const firstError =
      chaptersRes.error ?? timelineRes.error ?? relatedRes.error ?? videosRes.error;
    if (firstError) throw new Error(firstError.message);

    return {
      status: "ready",
      data: {
        legend,
        videos: (videosRes.data ?? []) as LegendVideoRow[],
        chapters: (chaptersRes.data ?? []) as StoryChapterRow[],
        timeline: (timelineRes.data ?? []) as TimelineRow[],
        relatedRows: (relatedRes.data ?? []) as RelatedRow[],
      },
    };
  } catch (err) {
    return {
      status: "error",
      message: err instanceof Error ? err.message : "خطأ غير متوقع.",
    };
  }
}

/** Projects a raw fetch result onto the active language — legend/videos/chapters/timeline fields resolved, related rail rebuilt from its raw candidate rows. */
function localizeLegendPageData(
  raw: RawLegendData,
  lang: Language,
  seed: number
): LegendPageData {
  return {
    legend: localizeLegend(raw.legend, lang),
    videos: raw.videos.map((video) => localizeVideo(video, lang)),
    chapters: raw.chapters.map((chapter) => localizeChapter(chapter, lang)),
    timeline: raw.timeline.map((event) => localizeTimelineEvent(event, lang)),
    related: buildRelated(raw.relatedRows, raw.legend.sub_category, hashSalt(raw.legend.slug), lang, seed),
  };
}

/* ------------------------------------------------------------------ */
/* Client-side cache — module singleton (per slug) + sessionStorage,    */
/* mirroring the pattern in useHomeFeed.ts. Only successful results are */
/* ever cached; a resolved fetch is reused for the rest of the tab      */
/* session (no repeat network call revisiting the same legend), while a */
/* failed/empty result is never kept, so the next mount or retry() gets */
/* a genuinely fresh attempt.                                           */
/* ------------------------------------------------------------------ */

const legendCache = new Map<string, RawLegendData>();
const legendPromises = new Map<string, Promise<RawSettledState>>();

function legendSessionKey(slug: string) {
  // v2: raw cache payload gained the `_en` sibling fields + `relatedRows`
  // (instead of pre-built, single-language related cards) — bumping the key
  // means a stale v1 entry is simply ignored rather than crashing localization.
  return `wl:legend:v2:${slug}`;
}

function readLegendSessionCache(slug: string): RawLegendData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(legendSessionKey(slug));
    return raw ? (JSON.parse(raw) as RawLegendData) : null;
  } catch {
    return null;
  }
}

function writeLegendSessionCache(slug: string, data: RawLegendData) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(legendSessionKey(slug), JSON.stringify(data));
  } catch {
    // Best-effort only (private browsing, quota, etc.).
  }
}

/**
 * The warm cache read as an external store rather than during render.
 * sessionStorage doesn't exist on the server, so seeding the first render
 * from it made the client's opening HTML disagree with the server's (which
 * can only ever be the skeleton) and React discarded the whole tree.
 * useSyncExternalStore hydrates against the server snapshot and only then
 * reveals the cached copy.
 *
 * The parsed object is promoted into `legendCache` so repeat calls return the
 * identical reference — getSnapshot must be referentially stable or React
 * re-renders forever.
 */
function subscribeWarmLegend(): () => void {
  // Nothing mutates this cache underneath us: the fetch below owns every
  // write and re-renders through its own state. Subscription exists only to
  // satisfy the API.
  return () => {};
}

function getWarmLegendSnapshot(slug: string): RawLegendData | null {
  const cached = legendCache.get(slug);
  if (cached) return cached;
  const fromSession = readLegendSessionCache(slug);
  if (fromSession) legendCache.set(slug, fromSession);
  return fromSession;
}

function getWarmLegendServerSnapshot(): RawLegendData | null {
  return null;
}

function loadLegendData(
  slug: string,
  partialData?: { legend: LegendRow; videos: LegendVideoRow[] }
): Promise<RawSettledState> {
  const cached = legendPromises.get(slug);
  if (cached) return cached;
  const p = fetchLegendData(slug, partialData)
    .then((state) => {
      if (state.status === "ready") {
        legendCache.set(slug, state.data);
        writeLegendSessionCache(slug, state.data);
      } else {
        // Don't keep an error/empty result cached — let the next mount retry.
        legendPromises.delete(slug);
      }
      return state;
    })
    .catch((err) => {
      legendPromises.delete(slug);
      throw err;
    });
  legendPromises.set(slug, p);
  return p;
}

/**
 * `initialData` is the complete server-fetched payload (see
 * getLegendPageForHydration). It does two jobs: it is what the server renders,
 * so the page's HTML contains the actual story rather than a skeleton, and it
 * spares the browser the legend/video round-trip on first load.
 */
export function useLegendData(slug: string, initialData?: RawLegendData) {
  const { lang } = useLanguage();
  const shuffleSeed = useSessionSeed();
  const [settled, setSettled] = useState<{
    slug: string;
    tick: number;
    state: RawSettledState;
  } | null>(null);
  const [fetchTick, setFetchTick] = useState(0);

  // Warm start from a previous visit in this tab. Read through an external
  // store rather than during render so the server and the client's first
  // render agree — see getWarmLegendSnapshot above.
  //
  // Returns null once retry() has bumped the tick, so an explicit retry shows
  // the skeleton and refetches instead of re-showing the stale copy — the
  // same behaviour as before, when the cache was only consulted at mount.
  const getWarm = useCallback(
    () => (fetchTick === 0 ? getWarmLegendSnapshot(slug) : null),
    [slug, fetchTick]
  );
  const warm = useSyncExternalStore(
    subscribeWarmLegend,
    getWarm,
    getWarmLegendServerSnapshot
  );

  /*
    The fetch is skipped when the server already rendered this legend.

    It used to run unconditionally. `initialData` spared it the legend and
    video reads, but chapters, the timeline and the related rail were fetched
    again on every single page view — three Supabase round-trips per reader,
    on the site's most-visited page type, for rows that were already sitting
    in the HTML the browser had just parsed. What it bought was freshness
    measured against a page that is itself served from a one-hour ISR cache,
    so the "fresh" copy and the rendered copy came from the same window
    anyway.

    `retry()` bumps `fetchTick`, which puts the fetch back: an explicit retry
    after an error still goes to the network. So does any mount with no
    server payload — a client-side navigation into a legend, which resolves
    from the module/session cache when the tab has seen it before.
  */
  const hasServerData = fetchTick === 0 && initialData?.legend.slug === slug;

  useEffect(() => {
    if (hasServerData) {
      // Promote it into the tab's cache so a later visit to this legend
      // resolves without a request, exactly as a fetched copy would.
      legendCache.set(slug, initialData!);
      writeLegendSessionCache(slug, initialData!);
      return;
    }
    let cancelled = false;
    void loadLegendData(slug, initialData).then((state) => {
      if (!cancelled) setSettled({ slug, tick: fetchTick, state });
    });
    return () => {
      cancelled = true;
    };
  }, [slug, fetchTick, initialData, hasServerData]);

  // Loading is DERIVED: any settled result from another slug/tick is stale.
  // Fresh data wins, then the server-rendered payload, then the session's warm
  // copy; the skeleton shows only when there is none of the three.
  //
  // `initialData` outranks `warm` deliberately. It is what the server rendered,
  // and `warm` is always null on the server, so putting it first is what makes
  // the client's opening render agree with the server's HTML instead of
  // replacing a fully-rendered page with a skeleton on hydration. Only the
  // payload for *this* slug counts — a stale one from the previous route would
  // otherwise show the wrong legend.
  const state: LegendDataState = useMemo(() => {
    const fresh =
      settled && settled.slug === slug && settled.tick === fetchTick ? settled.state : null;
    const initial =
      fetchTick === 0 && initialData?.legend.slug === slug ? initialData : null;
    const seed = initial ?? warm;
    const rawState: RawSettledState | { status: "loading" } =
      fresh ?? (seed ? { status: "ready", data: seed } : { status: "loading" });
    return rawState.status === "ready"
      ? { status: "ready", data: localizeLegendPageData(rawState.data, lang, shuffleSeed) }
      : rawState;
  }, [settled, slug, fetchTick, lang, shuffleSeed, warm, initialData]);

  const retry = useCallback(() => {
    legendPromises.delete(slug);
    setFetchTick((tick) => tick + 1);
  }, [slug]);

  return { state, retry };
}
