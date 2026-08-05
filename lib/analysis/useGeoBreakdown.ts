"use client";

import { useAdminRpc } from "./useAdminRpc";

export type GeoItem = { key: string; count: number };
export type GeoBreakdown = { countries: GeoItem[]; cities: GeoItem[] };

export function useGeoBreakdown() {
  return useAdminRpc<GeoBreakdown>("admin_geo_breakdown");
}
