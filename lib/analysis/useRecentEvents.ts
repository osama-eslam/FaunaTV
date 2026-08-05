"use client";

import { useAdminRpc } from "./useAdminRpc";

export type AnalyticsEvent = {
  id: string;
  occurred_at: string;
  path: string | null;
  metadata: Record<string, unknown>;
};

export function useRecentEvents(type: "error" | "security" | "vital", limit = 50) {
  return useAdminRpc<AnalyticsEvent[]>("admin_recent_events", { event_type: type, limit_count: limit });
}
