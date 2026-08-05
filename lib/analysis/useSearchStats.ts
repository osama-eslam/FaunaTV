"use client";

import { useAdminRpc } from "./useAdminRpc";

export type SearchStats = {
  total_searches: number;
  no_result_searches: number;
  top_queries: { query: string; count: number }[];
};

export function useSearchStats(limit = 10) {
  return useAdminRpc<SearchStats>("admin_search_stats", { limit_count: limit });
}
