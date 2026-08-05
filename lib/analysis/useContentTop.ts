"use client";

import { useAdminRpc } from "./useAdminRpc";

export type TopLegend = { legend_id: string; name: string; slug: string; category: string; view_count: number };
export function useTopLegends(limit = 10) {
  return useAdminRpc<TopLegend[]>("admin_top_legends", { limit_count: limit, ascending: false });
}
export function useLeastViewedLegends(limit = 10) {
  return useAdminRpc<TopLegend[]>("admin_top_legends", { limit_count: limit, ascending: true });
}

export type TrendingLegend = { legend_id: string; name: string; slug: string; recent_views: number };
export function useTrendingLegends(limit = 10) {
  return useAdminRpc<TrendingLegend[]>("admin_trending_legends", { limit_count: limit });
}

export type TopVideo = { video_id: string; title: string; legend_name: string | null; watch_count: number };
export function useTopVideos(limit = 10) {
  return useAdminRpc<TopVideo[]>("admin_top_videos", { limit_count: limit });
}

export type TopStory = { chapter_id: string; title: string; legend_name: string | null; read_count: number };
export function useTopStories(limit = 10) {
  return useAdminRpc<TopStory[]>("admin_top_stories", { limit_count: limit });
}

export type TopWorld = { world_id: string; name: string; view_count: number };
export function useTopWorlds(limit = 10) {
  return useAdminRpc<TopWorld[]>("admin_top_worlds", { limit_count: limit });
}
