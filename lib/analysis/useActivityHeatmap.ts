"use client";

import { useAdminRpc } from "./useAdminRpc";

export type HeatmapPoint = { dow: number; hour: number; count: number };

export function useActivityHeatmap() {
  return useAdminRpc<HeatmapPoint[]>("admin_activity_heatmap");
}
