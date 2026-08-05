"use client";

import { useState, type ReactNode } from "react";
import type { LegendRow } from "@/lib/supabase";
import { AdminField, AdminSelect } from "./fields";

export function LegendSelect({
  legends,
  value,
  onChange,
  label = "الأسطورة المرتبطة",
}: {
  legends: LegendRow[];
  value: string;
  onChange: (legendId: string) => void;
  label?: string;
}) {
  return (
    <AdminField label={label}>
      <AdminSelect value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">— بدون ربط —</option>
        {legends.map((legend) => (
          <option key={legend.id} value={legend.id}>
            {legend.name} ({legend.slug})
          </option>
        ))}
      </AdminSelect>
    </AdminField>
  );
}

export function ReorderControls({
  index,
  total,
  onMove,
}: {
  index: number;
  total: number;
  onMove: (from: number, to: number) => void;
}) {
  return (
    <span className="flex shrink-0 flex-col gap-0.5">
      <button
        type="button"
        aria-label="تحريك لأعلى"
        disabled={index === 0}
        onClick={() => onMove(index, index - 1)}
        className="rounded px-1.5 text-xs text-neutral-400 transition-colors hover:text-accent-gold disabled:opacity-30"
      >
        ▲
      </button>
      <button
        type="button"
        aria-label="تحريك لأسفل"
        disabled={index === total - 1}
        onClick={() => onMove(index, index + 1)}
        className="rounded px-1.5 text-xs text-neutral-400 transition-colors hover:text-accent-gold disabled:opacity-30"
      >
        ▼
      </button>
    </span>
  );
}

/** Returns a new array with the item moved from → to. */
export function moveItem<T>(items: T[], from: number, to: number): T[] {
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export function legendNameOf(
  legends: LegendRow[],
  legendId: string | null
): string {
  if (!legendId) return "غير مرتبط";
  return legends.find((l) => l.id === legendId)?.name ?? "أسطورة محذوفة";
}

/* ------------------------------------------------------------------ */
/* Grouped-by-legend accordion (Story chapters / Timeline tabs)        */
/* ------------------------------------------------------------------ */

export type LegendGroup<Row> = {
  legendId: string | null;
  legendName: string;
  rows: Row[];
};

/** Groups rows by legend_id, ordered by the legends list, then orphaned/unassigned last. */
export function groupRowsByLegend<Row extends { legend_id: string | null }>(
  rows: Row[],
  legends: LegendRow[]
): LegendGroup<Row>[] {
  const byLegend = new Map<string, Row[]>();
  const unassigned: Row[] = [];
  for (const row of rows) {
    if (!row.legend_id) {
      unassigned.push(row);
      continue;
    }
    const list = byLegend.get(row.legend_id) ?? [];
    list.push(row);
    byLegend.set(row.legend_id, list);
  }

  const groups: LegendGroup<Row>[] = [];
  for (const legend of legends) {
    const list = byLegend.get(legend.id);
    if (list && list.length) {
      groups.push({ legendId: legend.id, legendName: legend.name, rows: list });
      byLegend.delete(legend.id);
    }
  }
  // Any legend_id left over belongs to a legend that no longer exists.
  for (const [legendId, list] of byLegend) {
    groups.push({ legendId, legendName: "أسطورة محذوفة", rows: list });
  }
  if (unassigned.length) {
    groups.push({ legendId: null, legendName: "غير مرتبط", rows: unassigned });
  }
  return groups;
}

/** Filters a select to a single legend ("" keeps every group). */
export function LegendFilterSelect({
  legends,
  value,
  onChange,
}: {
  legends: LegendRow[];
  value: string;
  onChange: (legendId: string) => void;
}) {
  return (
    <AdminField label="فلترة حسب الأسطورة">
      <AdminSelect value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">كل الأساطير</option>
        {legends.map((legend) => (
          <option key={legend.id} value={legend.id}>
            {legend.name} ({legend.slug})
          </option>
        ))}
      </AdminSelect>
    </AdminField>
  );
}

/** Collapsible master card for one legend's group of items. */
export function LegendAccordionGroup({
  icon,
  title,
  count,
  itemLabel,
  defaultOpen = false,
  children,
}: {
  icon: string;
  title: string;
  count: number;
  itemLabel: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors duration-300">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-start transition-colors duration-300 hover:bg-white/[0.04]"
      >
        <span className="flex min-w-0 items-center gap-2 text-sm font-bold text-foreground">
          <span aria-hidden="true">{icon}</span>
          <span className="truncate">{title}</span>
          <span className="shrink-0 text-xs font-normal text-neutral-500">
            — {count} {itemLabel}
          </span>
        </span>
        <span
          aria-hidden="true"
          className={`shrink-0 text-neutral-400 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        >
          ▾
        </span>
      </button>
      {open && (
        <div className="space-y-3 border-t border-white/10 p-3 ps-6">
          {children}
        </div>
      )}
    </div>
  );
}

/**
 * Computes the full reordered id list after moving an item within one
 * legend's group, so the persisted `display_order` stays global while the
 * on-screen reorder controls only ever move siblings within the same group.
 */
export function moveWithinGroup(
  allRows: { id: string }[],
  groupRows: { id: string }[],
  from: number,
  to: number
): string[] {
  const reorderedGroupIds = moveItem(
    groupRows.map((r) => r.id),
    from,
    to
  );
  const groupIdSet = new Set(reorderedGroupIds);
  let cursor = 0;
  return allRows.map((r) =>
    groupIdSet.has(r.id) ? reorderedGroupIds[cursor++] : r.id
  );
}
