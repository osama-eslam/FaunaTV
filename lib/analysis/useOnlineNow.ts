"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const WINDOW_MS = 5 * 60 * 1000;
const POLL_MS = 30_000;

/** Polled rather than pushed (no Presence channel) — real, just not instantaneous; refreshes every 30s. */
export function useOnlineNow(): number | null {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchCount = () => {
      void supabase
        .from("analytics_events")
        .select("session_id")
        .eq("type", "pageview")
        .gte("created_at", new Date(Date.now() - WINDOW_MS).toISOString())
        .then(({ data }) => {
          if (cancelled || !data) return;
          const unique = new Set((data as { session_id: string }[]).map((r) => r.session_id));
          setCount(unique.size);
        });
    };

    fetchCount();
    const interval = window.setInterval(fetchCount, POLL_MS);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, []);

  return count;
}
