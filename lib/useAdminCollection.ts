"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase, type AdminTableName } from "@/lib/supabase";
import { useToast } from "@/components/ui/Toast";

type WithId = { id: string };

export type AdminCollection<Row extends WithId, Insert> = ReturnType<
  typeof useAdminCollection<Row, Insert>
>;

/** Warns before the tab/window closes while there are unsaved changes. */
export function useUnsavedWarning(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);
}

/**
 * Generic CRUD state for one admin-managed Supabase table.
 * Optimistic updates with rollback + toast feedback.
 */
export function useAdminCollection<Row extends WithId, Insert>(
  table: AdminTableName,
  orderBy: { column: string; ascending: boolean }
) {
  const { showToast } = useToast();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [fetchTick, setFetchTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from(table)
        .select("*")
        .order(orderBy.column, { ascending: orderBy.ascending });
      if (cancelled) return;
      if (error) {
        setLoadError(error.message);
        setRows([]);
      } else {
        setLoadError(null);
        setRows((data ?? []) as Row[]);
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [table, orderBy.column, orderBy.ascending, fetchTick]);

  /** Event-handler entry point for retrying/refreshing the list. */
  const load = useCallback(() => {
    setLoading(true);
    setLoadError(null);
    setFetchTick((tick) => tick + 1);
  }, []);

  const create = useCallback(
    async (values: Insert): Promise<Row | null> => {
      // `as never`: the untyped client can't validate a wrapper generic; rows are typed by the callers.
      const { data, error } = await supabase
        .from(table)
        .insert(values as never)
        .select()
        .single();
      if (error || !data) {
        showToast("error", `فشل الإنشاء: ${error?.message ?? "خطأ غير معروف"}`);
        return null;
      }
      const row = data as Row;
      setRows((prev) => [...prev, row]);
      showToast("success", "تم الإنشاء بنجاح.");
      return row;
    },
    [table, showToast]
  );

  const update = useCallback(
    async (id: string, values: Partial<Insert>): Promise<boolean> => {
      const previous = rows;
      setRows((prev) =>
        prev.map((row) => (row.id === id ? { ...row, ...values } : row))
      );
      const { error } = await supabase
        .from(table)
        .update(values as never)
        .eq("id", id);
      if (error) {
        setRows(previous);
        showToast("error", `فشل الحفظ: ${error.message}`);
        return false;
      }
      showToast("success", "تم الحفظ بنجاح.");
      return true;
    },
    [table, rows, showToast]
  );

  const remove = useCallback(
    async (id: string): Promise<boolean> => {
      const previous = rows;
      setRows((prev) => prev.filter((row) => row.id !== id));
      const { error } = await supabase.from(table).delete().eq("id", id);
      if (error) {
        setRows(previous);
        showToast("error", `فشل الحذف: ${error.message}`);
        return false;
      }
      showToast("success", "تم الحذف بنجاح.");
      return true;
    },
    [table, rows, showToast]
  );

  /** Persists a new display_order for the given ordered ids. */
  const reorder = useCallback(
    async (orderedIds: string[]): Promise<boolean> => {
      const previous = rows;
      const orderOf = new Map(orderedIds.map((id, i) => [id, i]));
      setRows((prev) =>
        [...prev]
          .map((row) => ({
            ...row,
            display_order: orderOf.get(row.id) ?? 0,
          }))
          .sort((a, b) => (orderOf.get(a.id) ?? 0) - (orderOf.get(b.id) ?? 0))
      );
      const results = await Promise.all(
        orderedIds.map((id, i) =>
          supabase
            .from(table)
            .update({ display_order: i } as never)
            .eq("id", id)
        )
      );
      const failed = results.find((r) => r.error);
      if (failed?.error) {
        setRows(previous);
        showToast("error", `فشل إعادة الترتيب: ${failed.error.message}`);
        return false;
      }
      showToast("success", "تم تحديث الترتيب.");
      return true;
    },
    [table, rows, showToast]
  );

  return { rows, loading, loadError, load, create, update, remove, reorder };
}
