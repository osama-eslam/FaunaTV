import { cache } from "react";
import { unstable_cache } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import {
  CACHE_TAGS,
  getCachedLegend,
  getCachedLegendVideos,
  getCachedLegendWorld,
  getCachedWorld,
} from "@/lib/cache/server";
import type {
  LegendRow,
  LegendVideoRow,
  StoryChapterRow,
  TimelineRow,
  WorldRow,
  LegendWorldLink,
} from "@/lib/supabase";
import type { LegendCardRow, VideoWithLegend } from "@/lib/useHomeFeed";
import type { RawLegendData, RelatedRow } from "@/lib/useLegendData";
import { getCategories } from "@/lib/categories";
import { safeOr, timeoutFetch } from "@/lib/data/safe";
import { findLegacyWorld } from "@/lib/worldGrouping";
import { categoryLabel } from "@/lib/i18n/strings";
import {
  LEGEND_VIDEO_COLUMNS,
  RELATED_CANDIDATE_LIMIT,
  RELATED_COLUMNS,
  STORY_CHAPTER_COLUMNS,
  TIMELINE_COLUMNS,
} from "@/lib/legendColumns";

/** A server-side client for the application project, with the shared timeout. */
function appClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: timeoutFetch } }
  );
}

/**
 * Server-side data for generateMetadata/JSON-LD on entity pages. Uses server cache
 * to avoid double-fetching when both generateMetadata and the page body request
 * the same legend data. React's cache() ensures per-request deduplication.
 */
export const getLegendForMetadata = cache(async (slug: string) => {
  const legend = await getCachedLegend(slug);
  if (!legend) return null;

  // Secondary to the legend row: an outage here costs the page its video
  // rich result and world crumb, not the page.
  const [videos, world] = await Promise.all([
    safeOr(`legend videos ${slug}`, () => getCachedLegendVideos(legend.id), [] as LegendVideoRow[]),
    safeOr(`legend world ${slug}`, () => getCachedLegendWorld(legend.id), null),
  ]);

  return {
    legend: legend as LegendRow,
    videos: videos as LegendVideoRow[],
    world,
  };
});

export const getWorldForMetadata = cache(async (id: string) => {
  return (await getCachedWorld(id)) as WorldRow | null;
});

/**
 * Resolves a `/world/<id>` segment to the world it names, of either kind.
 *
 * `/world/<id>` serves two kinds of world, and always has:
 *
 *   1. An explicit `worlds` row, addressed by its uuid. An editor creates it
 *      in the admin panel and links legends to it through `legend_worlds`.
 *   2. A legacy grouping, addressed by the slugified Arabic `sub_category`
 *      shared by three or more legends (see lib/worldGrouping.ts). Nothing
 *      creates these — they exist because the legends do.
 *
 * Both kinds are linked from the homepage's "اختر عالمك" shelf, but only the
 * first was ever resolved: a legacy id went straight into a uuid column, and
 * the resulting Postgres error took the route down to the global error screen.
 * Eight of the twelve cards on that shelf were dead.
 *
 * Every consumer of the route — the layout's 404 guard, generateMetadata and
 * the page body — goes through this one function, so the route's answer cannot
 * disagree with itself about whether a world exists. `cache()` collapses the
 * three calls into one resolution per request.
 */
export const resolveWorld = cache(
  async (id: string): Promise<{ id: string; row: WorldRow } | null> => {
    // Next hands dynamic segments back percent-encoded (see getDynamicParam in
    // next/dist/shared/lib/router/utils/get-dynamic-param.js). Legacy ids are
    // Arabic, so they must be decoded before anything compares them; a uuid is
    // unaffected by the round trip.
    let decodedId = id;
    try {
      decodedId = decodeURIComponent(id);
    } catch {
      // A malformed escape sequence names no world; fall through to null.
    }

    const worldRow = await getWorldForMetadata(decodedId);
    if (worldRow) return { id: decodedId, row: worldRow };

    const feed = await getHomeFeedForHydration();
    const premiumSlugs = new Set(
      feed.categories.filter((c) => c.isPremiumByDefault && c.isActive).map((c) => c.slug)
    );
    const legacy = findLegacyWorld(feed.legends, premiumSlugs, decodedId);
    if (!legacy) return null;

    // A `worlds`-row shape standing in for the grouping, so metadata and
    // JSON-LD treat both kinds of world identically instead of branching.
    // `created_at` is the earliest legend in the bucket — the closest thing
    // the grouping has to a creation date, and the rows arrive ordered by it.
    const representative = legacy.items[0];
    const row: WorldRow = {
      id: legacy.id,
      name: representative.sub_category?.trim() || categoryLabel("ar", representative.category),
      name_en:
        representative.sub_category_en?.trim() ||
        categoryLabel("en", representative.category),
      cover_image_url: representative.card_image_url,
      created_at: representative.created_at,
    };
    return { id: decodedId, row };
  }
);

/**
 * The complete legend page payload, fetched on the server so the page's HTML
 * actually contains the story.
 *
 * Without this the legend routes server-rendered `LoadingSkeleton` and nothing
 * else — no heading, no chapter text, no timeline, no related links — because
 * `useLegendData` could only reach chapters/timeline/related from the browser.
 * The site's primary content was invisible to anything that doesn't execute
 * JavaScript, and behind a render-queue delay for anything that does.
 *
 * Every query below mirrors its counterpart in lib/useLegendData.ts exactly —
 * same columns, same ordering, same limit. That is deliberate and load-bearing:
 * the client's first render reuses this payload, and the related rail is built
 * by a seeded shuffle over these rows, so a server row set that differed even
 * in order would hydrate to different markup.
 */
export const getLegendPageForHydration = cache(async (slug: string) => {
  const legend = await getCachedLegend(slug);
  if (!legend) return null;

  // A failed secondary read degrades to an empty section rather than losing
  // the page — the legend row itself is what decides 200-vs-404.
  const extras = await safeOr(
    `legend page ${slug}`,
    () => fetchLegendExtras(legend.id, legend.category),
    EMPTY_LEGEND_EXTRAS
  );

  return { legend: legend as LegendRow, ...extras } satisfies RawLegendData;
});

type LegendExtras = Omit<RawLegendData, "legend">;

const EMPTY_LEGEND_EXTRAS: LegendExtras = {
  videos: [],
  chapters: [],
  timeline: [],
  relatedRows: [],
};

/**
 * The legend page's four secondary reads, cached across requests for an hour
 * like the legend row itself. They were a per-request fetch, so every
 * regeneration of every legend page re-downloaded its chapters from the
 * application project. Throws on any failure so a partial result is never
 * stored; the caller degrades instead.
 */
const fetchLegendExtras = unstable_cache(
  async (legendId: string, category: string): Promise<LegendExtras> => {
    const supabase = appClient();
    const [chaptersRes, timelineRes, relatedRes, videosRes] = await Promise.all([
      supabase
        .from("story_chapters")
        .select(STORY_CHAPTER_COLUMNS)
        .eq("legend_id", legendId)
        .order("display_order", { ascending: true }),
      supabase
        .from("legend_timelines")
        .select(TIMELINE_COLUMNS)
        .eq("legend_id", legendId)
        .order("display_order", { ascending: true }),
      supabase
        .from("legends")
        .select(RELATED_COLUMNS)
        .eq("category", category)
        .neq("id", legendId)
        .order("created_at", { ascending: false })
        .limit(RELATED_CANDIDATE_LIMIT),
      supabase
        .from("legend_videos")
        .select(LEGEND_VIDEO_COLUMNS)
        .eq("legend_id", legendId)
        .order("display_order", { ascending: true }),
    ]);

    const failed = [chaptersRes, timelineRes, relatedRes, videosRes].find((res) => res.error);
    if (failed?.error) throw new Error(`legend extras(${legendId}): ${failed.error.message}`);

    return {
      videos: (videosRes.data ?? []) as unknown as LegendVideoRow[],
      chapters: (chaptersRes.data ?? []) as unknown as StoryChapterRow[],
      timeline: (timelineRes.data ?? []) as unknown as TimelineRow[],
      relatedRows: (relatedRes.data ?? []) as unknown as RelatedRow[],
    };
  },
  ["legend-page-extras"],
  { revalidate: 3600 }
);

const CARD_COLUMNS =
  "id,slug,name,name_en,title,title_en,category,sub_category,sub_category_en,quote,quote_en,badge,badge_en,desc_text,desc_text_en,card_image_url,backdrop_image_url,is_featured,is_premium,created_at";

/**
 * The same columns as VIDEO_COLUMNS in lib/useHomeFeed.ts, minus the
 * `legends(...)` embed. Every field that embed carried is already in
 * CARD_COLUMNS, so the server re-attaches each video's legend from the legends
 * it has just fetched (see getHomeFeedForHydration) instead of downloading a
 * second copy of every legend's descriptions inside every video row.
 */
const VIDEO_COLUMNS_NO_EMBED =
  "id,title,title_en,source_url,source_url_en,poster_url,poster_url_en,youtube_id,youtube_id_en,video_type,created_at,legend_id";

type VideoRowNoEmbed = Omit<VideoWithLegend, "legends">;

/**
 * The catalogue as the database holds it, cached across requests for an hour.
 *
 * This was a per-request fetch (React `cache()` only), and Header/Footer go
 * through it via getChromeNav on every server-rendered page on the site —
 * including the listings that render on every request. Each of those renders
 * downloaded the whole catalogue from the application project, which is what
 * spent its egress quota (Supabase restricted the project with
 * `exceed_egress_quota`). Cached, the catalogue leaves the database about once
 * an hour however much traffic and crawling the site gets.
 *
 * Errors throw instead of degrading to empty arrays, for two reasons:
 * `unstable_cache` never stores a thrown result, so a failure is not pinned
 * for an hour; and a page whose regeneration throws keeps serving its last
 * good HTML (Next's ISR contract). Returning `[]` did the opposite — while
 * the project was restricted the homepage regenerated as a valid, indexable
 * page with no sections on it, and that empty page is what crawlers and the
 * AdSense review were shown. Callers that must survive an outage on their
 * own (the site chrome) catch at their end.
 *
 * Changes made in the admin panel reach these pages within the hour.
 */
const fetchHomeFeed = unstable_cache(
  async () => {
    const supabase = appClient();

    const [legendsRes, videosRes, worldsRes, legendWorldsRes, categories] =
      await Promise.all([
        supabase
          .from("legends")
          .select(CARD_COLUMNS)
          .order("created_at", { ascending: true })
          .limit(500),
        supabase
          .from("legend_videos")
          .select(VIDEO_COLUMNS_NO_EMBED)
          .order("created_at", { ascending: true })
          .limit(500),
        supabase
          .from("worlds")
          .select("id,name,name_en,cover_image_url,created_at")
          .order("created_at", { ascending: true })
          .limit(100),
        supabase.from("legend_worlds").select("legend_id,world_id").limit(5000),
        // Carried in the payload so the server render knows which sections are
        // premium — see the note on RawFeed.categories.
        getCategories(),
      ]);

    const failed = [legendsRes, videosRes, worldsRes, legendWorldsRes].find((res) => res.error);
    if (failed?.error) {
      throw new Error(`getHomeFeedForHydration: ${failed.error.message}`);
    }

    return {
      legends: (legendsRes.data ?? []) as unknown as LegendCardRow[],
      videos: (videosRes.data ?? []) as unknown as VideoRowNoEmbed[],
      worlds: (worldsRes.data ?? []) as unknown as WorldRow[],
      legendWorlds: (legendWorldsRes.data ?? []) as unknown as LegendWorldLink[],
      categories,
    };
  },
  ["home-feed-hydration"],
  { revalidate: 3600, tags: [CACHE_TAGS.HOME_FEED] }
);

/**
 * Server-side fetch for home feed data (legends, videos, worlds, links).
 * Used to pass initial data to LegendScreen to prevent hydration mismatch
 * where useHomeFeed() starts with empty data on client.
 *
 * Throws when the database is unreachable — see fetchHomeFeed.
 */
export const getHomeFeedForHydration = cache(async () => {
  const raw = await fetchHomeFeed();

  // Restores the `legends(...)` embed the browser query still returns, field
  // for field, so the two sources hand buildFeed the same shape.
  const legendsById = new Map(raw.legends.map((legend) => [legend.id, legend]));
  const videos: VideoWithLegend[] = raw.videos.map((video) => {
    const legend = video.legend_id ? legendsById.get(video.legend_id) : undefined;
    return {
      ...video,
      legends: legend
        ? {
            slug: legend.slug,
            name: legend.name,
            name_en: legend.name_en,
            category: legend.category,
            quote: legend.quote,
            quote_en: legend.quote_en,
            desc_text: legend.desc_text,
            desc_text_en: legend.desc_text_en,
            is_featured: legend.is_featured,
            is_premium: legend.is_premium,
            card_image_url: legend.card_image_url,
            backdrop_image_url: legend.backdrop_image_url,
          }
        : null,
    };
  });

  return { ...raw, videos };
});
