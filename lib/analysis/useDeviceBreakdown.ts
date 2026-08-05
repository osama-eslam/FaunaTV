"use client";

import { useAdminRpc } from "./useAdminRpc";

export type BreakdownItem = { key: string; count: number };
export type PageviewBreakdown = {
  devices: BreakdownItem[];
  browsers: BreakdownItem[];
  os: BreakdownItem[];
  languages: BreakdownItem[];
};

export function usePageviewBreakdown() {
  return useAdminRpc<PageviewBreakdown>("admin_pageview_breakdown");
}
