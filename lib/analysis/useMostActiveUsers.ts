"use client";

import { useAdminRpc } from "./useAdminRpc";

export type ActiveUser = { user_id: string; full_name: string; pageview_count: number; last_seen: string };

export function useMostActiveUsers(limit = 10) {
  return useAdminRpc<ActiveUser[]>("admin_most_active_users", { limit_count: limit });
}
