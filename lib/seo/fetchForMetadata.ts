import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import {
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
import {
  LEGEND_VIDEO_COLUMNS,
  RELATED_CANDIDATE_LIMIT,
  RELATED_COLUMNS,
  STORY_CHAPTER_COLUMNS,
  TIMELINE_COLUMNS,
} from "@/lib/legendColumns";

/**
 * Server-side data for generateMetadata/JSON-LD on entity pages. Uses server cache
 * to avoid double-fetching when both generateMetadata and the page body request
 * the same legend data. React's cache() ensures per-request deduplication.
 */
export const getLegendForMetadata = cache(async (slug: string) => {
  const legend = await getCachedLegend(slug);
  if (!legend) return null;

  const [videos, world] = await Promise.all([
    getCachedLegendVideos(legend.id),
    getCachedLegendWorld(legend.id),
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

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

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
    supabase
      .from("legend_videos")
      .select(LEGEND_VIDEO_COLUMNS)
      .eq("legend_id", legend.id)
      .order("display_order", { ascending: true }),
  ]);

  // A failed secondary query degrades to an empty section rather than losing
  // the page — the legend row itself is what decides 200-vs-404.
  return {
    legend: legend as LegendRow,
    videos: (videosRes.data ?? []) as LegendVideoRow[],
    chapters: (chaptersRes.data ?? []) as StoryChapterRow[],
    timeline: (timelineRes.data ?? []) as TimelineRow[],
    relatedRows: (relatedRes.data ?? []) as RelatedRow[],
  } satisfies RawLegendData;
});

/**
 * Server-side fetch for home feed data (legends, videos, worlds, links).
 * Used to pass initial data to LegendScreen to prevent hydration mismatch
 * where useHomeFeed() starts with empty data on client.
 */
export const getHomeFeedForHydration = cache(async () => {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const CARD_COLUMNS =
    "id,slug,name,name_en,title,title_en,category,sub_category,sub_category_en,quote,quote_en,badge,badge_en,desc_text,desc_text_en,card_image_url,backdrop_image_url,is_featured,is_premium,created_at";

  const [legendsRes, videosRes, worldsRes, legendWorldsRes] = await Promise.all([
    supabase
      .from("legends")
      .select(CARD_COLUMNS)
      .order("created_at", { ascending: true })
      .limit(500),
    supabase
      .from("legend_videos")
      .select("id,title,title_en,youtube_id,youtube_id_en,video_type,created_at,legend_id,legends(slug,name,name_en,category,quote,quote_en,desc_text,desc_text_en,is_featured,is_premium)")
      .order("created_at", { ascending: true })
      .limit(500),
    supabase
      .from("worlds")
      .select("id,name,name_en,cover_image_url,created_at")
      .order("created_at", { ascending: true })
      .limit(100),
    supabase.from("legend_worlds").select("legend_id,world_id").limit(5000),
  ]);

  return {
    legends: legendsRes.error ? [] : ((legendsRes.data ?? []) as unknown as LegendCardRow[]),
    videos: videosRes.error ? [] : ((videosRes.data ?? []) as unknown as VideoWithLegend[]),
    worlds: worldsRes.error ? [] : ((worldsRes.data ?? []) as unknown as WorldRow[]),
    legendWorlds: legendWorldsRes.error ? [] : ((legendWorldsRes.data ?? []) as unknown as LegendWorldLink[]),
  };
});
