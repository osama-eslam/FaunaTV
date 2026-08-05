"use client";

import { useAdminRpc } from "./useAdminRpc";

export type ActivityPoint = {
  day: string;
  pageviews: number;
  new_users: number;
  video_plays: number;
  chapter_reads: number;
};

export function useActivityTimeseries(days = 14) {
  return useAdminRpc<ActivityPoint[]>("admin_activity_timeseries", { days });
}
