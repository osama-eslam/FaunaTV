"use client";

import { useAdminRpc } from "./useAdminRpc";

export type OverviewStats = {
  total_users: number;
  active_users_today: number;
  new_users_today: number;
  total_legends: number;
  total_videos: number;
  total_stories: number;
  total_timeline_events: number;
  total_worlds: number;
  total_pageviews: number;
  total_video_plays: number;
  avg_session_seconds: number;
  bounce_rate_percent: number;
  returning_users: number;
  new_visitors_today: number;
};

export function useOverviewStats() {
  return useAdminRpc<OverviewStats>("admin_overview_stats");
}
