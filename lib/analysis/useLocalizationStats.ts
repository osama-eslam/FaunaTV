"use client";

import { useAdminRpc } from "./useAdminRpc";

export type LocalizationCategoryStats = { total: number; complete: number; none: number };
export type LocalizationStats = {
  legends: LocalizationCategoryStats;
  chapters: LocalizationCategoryStats;
  timeline: LocalizationCategoryStats;
  videos: LocalizationCategoryStats;
  worlds: LocalizationCategoryStats;
};

export function useLocalizationStats() {
  return useAdminRpc<LocalizationStats>("admin_localization_stats");
}
