"use client";

import { useAdminRpc } from "./useAdminRpc";

export type TrafficSource = { source: string; count: number };

export function useTrafficSources() {
  return useAdminRpc<TrafficSource[]>("admin_traffic_sources");
}
