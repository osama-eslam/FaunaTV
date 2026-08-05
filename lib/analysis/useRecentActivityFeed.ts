"use client";

import { useAdminRpc } from "./useAdminRpc";

export type ActivityFeedEntry = { kind: string; label: string; occurred_at: string };

export function useRecentActivityFeed(limit = 30) {
  return useAdminRpc<ActivityFeedEntry[]>("admin_recent_activity_feed", { limit_count: limit });
}
