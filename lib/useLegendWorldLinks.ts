"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase, type LegendWorldLink } from "@/lib/supabase";
import { useToast } from "@/components/ui/Toast";

/**
 * Admin-side access to the `legend_worlds` many-to-many join table. Unlike
 * `useAdminCollection`, this table has a composite primary key
 * (legend_id, world_id) rather than a single `id`, so it needs its own
 * small hook rather than reusing the generic one — but mirrors its
 * optimistic-update-with-rollback + toast conventions.
 */
export function useLegendWorldLinks() {
  const { showToast } = useToast();
  const [rows, setRows] = useState<LegendWorldLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [fetchTick, setFetchTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("legend_worlds")
        .select("legend_id, world_id");
      if (cancelled) return;
      if (error) {
        setLoadError(error.message);
        setRows([]);
      } else {
        setLoadError(null);
        setRows((data ?? []) as LegendWorldLink[]);
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [fetchTick]);

  const load = useCallback(() => {
    setLoading(true);
    setLoadError(null);
    setFetchTick((tick) => tick + 1);
  }, []);

  /** Replaces every World assignment for one legend with exactly `worldIds`. */
  const replaceForLegend = useCallback(
    async (legendId: string, worldIds: string[]): Promise<boolean> => {
      const previous = rows;
      setRows((prev) => [
        ...prev.filter((row) => row.legend_id !== legendId),
        ...worldIds.map((worldId) => ({ legend_id: legendId, world_id: worldId })),
      ]);

      const { error: deleteError } = await supabase
        .from("legend_worlds")
        .delete()
        .eq("legend_id", legendId);
      if (deleteError) {
        setRows(previous);
        showToast("error", `فشل تحديث عوالم الأسطورة: ${deleteError.message}`);
        return false;
      }

      if (worldIds.length > 0) {
        const { error: insertError } = await supabase.from("legend_worlds").insert(
          worldIds.map((worldId) => ({ legend_id: legendId, world_id: worldId }))
        );
        if (insertError) {
          setRows(previous);
          showToast("error", `فشل تحديث عوالم الأسطورة: ${insertError.message}`);
          return false;
        }
      }

      return true;
    },
    [rows, showToast]
  );

  return { rows, loading, loadError, load, replaceForLegend };
}
