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
  WorldRow,
  LegendWorldLink,
} from "@/lib/supabase";
import type { LegendCardRow, VideoWithLegend } from "@/lib/useHomeFeed";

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
    "id,slug,name,name_en,title,title_en,category,sub_category,sub_category_en,quote,quote_en,badge,badge_en,desc_text,desc_text_en,card_image_url,backdrop_image_url,is_featured,created_at";

  const [legendsRes, videosRes, worldsRes, legendWorldsRes] = await Promise.all([
    supabase
      .from("legends")
      .select(CARD_COLUMNS)
      .order("created_at", { ascending: true })
      .limit(500),
    supabase
      .from("legend_videos")
      .select("id,title,title_en,youtube_id,youtube_id_en,video_type,created_at,legend_id,legends(slug,name,name_en,category,quote,quote_en,desc_text,desc_text_en,is_featured)")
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
