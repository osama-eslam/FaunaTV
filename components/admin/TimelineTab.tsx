"use client";

import { useMemo, useState } from "react";
import type { LegendRow, TimelineInsert, TimelineRow } from "@/lib/supabase";
import {
  useUnsavedWarning,
  type AdminCollection,
} from "@/lib/useAdminCollection";
import { useAiLocalize, type LocalizeField } from "@/lib/useAiLocalize";
import {
  getLocalizationStatus,
  sumLocalizationCounts,
} from "@/lib/localizationStatus";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import {
  AdminField,
  AdminFieldEn,
  AdminInput,
  AdminTextarea,
  AiGenerateButton,
  DangerButton,
  EmptyState,
  GhostButton,
  GlassPanel,
  GoldButton,
  LoadErrorState,
  LoadingRows,
  LocalizationBadge,
  LocalizationProgressBar,
} from "./fields";
import {
  LegendAccordionGroup,
  LegendFilterSelect,
  LegendSelect,
  ReorderControls,
  groupRowsByLegend,
  moveWithinGroup,
  useLatestLegendDefault,
} from "./shared";

/** Arabic/English field pairs that define a timeline event's localization completeness. */
function timelineLocalizationPairs(row: TimelineRow) {
  return [
    [row.title, row.title_en],
    [row.description, row.description_en],
    [row.badge, row.badge_en],
  ] as const;
}

type TimelineDraft = {
  legend_id: string;
  year: string;
  title: string;
  description: string;
  badge: string;
  title_en: string;
  description_en: string;
  badge_en: string;
};

const emptyDraft: TimelineDraft = {
  legend_id: "",
  year: "",
  title: "",
  description: "",
  badge: "",
  title_en: "",
  description_en: "",
  badge_en: "",
};

export default function TimelineTab({
  collection,
  legends,
}: {
  collection: AdminCollection<TimelineRow, TimelineInsert>;
  legends: LegendRow[];
}) {
  const { rows, loading, loadError, load, create, update, remove, reorder } =
    collection;
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<TimelineDraft>(emptyDraft);
  const [dirty, setDirty] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<TimelineRow | null>(null);
  const [saving, setSaving] = useState(false);
  const [filterLegendId, setFilterLegendId] = useState("");
  const { generate: generateLocalization, loading: localizing } = useAiLocalize();

  /**
   * Same default as the video and chapter tabs. Timeline entries were not part
   * of the original request, but they carry the identical field with the
   * identical problem, and one of three link selectors behaving differently
   * would be its own small trap.
   */
  const latestLegendId = useLatestLegendDefault({
    legends,
    isCreating: editingId === null,
    currentValue: draft.legend_id,
    onApply: (legendId) => setDraft((d) => ({ ...d, legend_id: legendId })),
  });

  /** A blank draft that keeps the default rather than resetting to no link. */
  const freshDraft = (): TimelineDraft => ({ ...emptyDraft, legend_id: latestLegendId });

  useUnsavedWarning(dirty);

  const set = <K extends keyof TimelineDraft>(
    key: K,
    value: TimelineDraft[K]
  ) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setDirty(true);
  };

  const localizationProgress = useMemo(
    () => sumLocalizationCounts(rows.map(timelineLocalizationPairs)),
    [rows]
  );
  const draftLocalizationStatus = useMemo(
    () =>
      getLocalizationStatus([
        [draft.title, draft.title_en],
        [draft.description, draft.description_en],
        [draft.badge, draft.badge_en],
      ] as const),
    [draft.title, draft.title_en, draft.description, draft.description_en, draft.badge, draft.badge_en]
  );

  const generateByAi = async () => {
    const texts: LocalizeField[] = (
      [
        ["title", draft.title],
        ["description", draft.description],
        ["badge", draft.badge],
      ] as const
    )
      .filter(([, value]) => value.trim())
      .map(([key, value]) => ({ key, value }));
    if (texts.length === 0) return;

    const result = await generateLocalization({ texts });
    if (!result) return;

    setDraft((d) => ({
      ...d,
      title_en: result.texts.title ?? d.title_en,
      description_en: result.texts.description ?? d.description_en,
      badge_en: result.texts.badge ?? d.badge_en,
    }));
    setDirty(true);
  };

  const canSave = Boolean(
    draft.year.trim() && draft.title.trim() && draft.description.trim()
  );

  const save = async () => {
    if (!canSave || saving || localizing) return;
    setSaving(true);
    const values: TimelineInsert = {
      legend_id: draft.legend_id || null,
      year: draft.year.trim(),
      title: draft.title.trim(),
      description: draft.description.trim(),
      badge: draft.badge.trim() || null,
      display_order: editingId
        ? (rows.find((r) => r.id === editingId)?.display_order ?? 0)
        : rows.length,
      title_en: draft.title_en.trim() || null,
      description_en: draft.description_en.trim() || null,
      badge_en: draft.badge_en.trim() || null,
    };
    const ok = editingId
      ? await update(editingId, values)
      : (await create(values)) !== null;
    setSaving(false);
    if (ok) {
      setDirty(false);
      if (!editingId) setDraft(freshDraft());
    }
  };

  const startEdit = (row: TimelineRow) => {
    setEditingId(row.id);
    setDraft({
      legend_id: row.legend_id ?? "",
      year: row.year,
      title: row.title,
      description: row.description,
      badge: row.badge ?? "",
      title_en: row.title_en ?? "",
      description_en: row.description_en ?? "",
      badge_en: row.badge_en ?? "",
    });
    setDirty(false);
  };

  const startCreate = () => {
    setEditingId(null);
    setDraft(freshDraft());
    setDirty(false);
  };

  const visibleRows = filterLegendId
    ? rows.filter((row) => row.legend_id === filterLegendId)
    : rows;
  const groups = groupRowsByLegend(visibleRows, legends);

  return (
    <div>
      <LocalizationProgressBar
        filled={localizationProgress.filled}
        total={localizationProgress.total}
        className="mb-6"
      />
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      {/* Editor + list */}
      <GlassPanel>
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-heading text-lg font-black text-foreground">
            {editingId ? "تعديل الحدث" : "إضافة حدث زمني"}
            {dirty && (
              <span className="mr-2 text-xs font-semibold text-amber-400">
                • تغييرات غير محفوظة
              </span>
            )}
          </h3>
          <LocalizationBadge status={draftLocalizationStatus} />
        </div>

        <div className="mt-5 space-y-4">
          <LegendSelect
            legends={legends}
            value={draft.legend_id}
            onChange={(id) => set("legend_id", id)}
          />
          <div className="grid gap-4 sm:grid-cols-[110px_1fr]">
            <AdminField label="السنة">
              <AdminInput
                dir="ltr"
                value={draft.year}
                onChange={(e) => set("year", e.target.value)}
                placeholder="2012"
                className="text-center"
              />
            </AdminField>
            <AdminField label="عنوان الحدث">
              <AdminInput
                value={draft.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="معركة العرش الكبرى"
              />
            </AdminField>
          </div>
          <AdminField label="الوصف">
            <AdminTextarea
              value={draft.description}
              onChange={(e) => set("description", e.target.value)}
            />
          </AdminField>
          <AdminField label="الشارة (اختياري)">
            <AdminInput
              value={draft.badge}
              onChange={(e) => set("badge", e.target.value)}
              placeholder="⚔️ معركة فاصلة"
            />
          </AdminField>

          <div className="flex items-center justify-between gap-3 rounded-2xl border border-violet-400/20 bg-violet-500/5 p-4">
            <p className="text-xs text-neutral-400">
              {localizing
                ? "جارٍ توليد الترجمة الإنجليزية..."
                : "توليد نظير إنجليزي سينمائي لعنوان الحدث ووصفه وشارته."}
            </p>
            <AiGenerateButton
              loading={localizing}
              onClick={() => void generateByAi()}
              className="shrink-0"
            />
          </div>

          <AdminFieldEn label="Event title">
            <AdminInput
              dir="ltr"
              value={draft.title_en}
              onChange={(e) => set("title_en", e.target.value)}
            />
          </AdminFieldEn>
          <AdminFieldEn label="Description">
            <AdminTextarea
              dir="ltr"
              value={draft.description_en}
              onChange={(e) => set("description_en", e.target.value)}
            />
          </AdminFieldEn>
          <AdminFieldEn label="Badge (optional)">
            <AdminInput
              dir="ltr"
              value={draft.badge_en}
              onChange={(e) => set("badge_en", e.target.value)}
            />
          </AdminFieldEn>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          {editingId && (
            <GhostButton onClick={startCreate}>إلغاء التعديل</GhostButton>
          )}
          <GoldButton
            onClick={() => void save()}
            disabled={!canSave || saving || localizing}
          >
            {saving ? "جارٍ الحفظ..." : editingId ? "حفظ التعديلات" : "إضافة الحدث"}
          </GoldButton>
        </div>

        <div className="mt-8">
          <LegendFilterSelect
            legends={legends}
            value={filterLegendId}
            onChange={setFilterLegendId}
          />
        </div>
        <div className="mt-4 space-y-3">
          {loading ? (
            <LoadingRows />
          ) : loadError ? (
            <LoadErrorState message={loadError} onRetry={() => void load()} />
          ) : rows.length === 0 ? (
            <EmptyState message="لا توجد أحداث بعد." />
          ) : groups.length === 0 ? (
            <EmptyState message="لا توجد أحداث لهذه الأسطورة." />
          ) : (
            groups.map((group) => (
              <LegendAccordionGroup
                key={group.legendId ?? "unassigned"}
                icon="🕒"
                title={`الخط الزمني: ${group.legendName}`}
                count={group.rows.length}
                itemLabel={group.rows.length === 1 ? "حدث" : "أحداث"}
                defaultOpen={Boolean(filterLegendId)}
              >
                {group.rows.map((row) => {
                  const index = group.rows.indexOf(row);
                  return (
                    <div
                      key={row.id}
                      className={`flex items-center gap-3 rounded-2xl border p-3 transition-colors duration-300 ${
                        editingId === row.id
                          ? "border-accent-gold/50 bg-accent-gold/5"
                          : "border-edge bg-white/[0.03] hover:border-edge-strong"
                      }`}
                    >
                      <ReorderControls
                        index={index}
                        total={group.rows.length}
                        onMove={(from, to) =>
                          void reorder(
                            moveWithinGroup(rows, group.rows, from, to)
                          )
                        }
                      />
                      <span
                        dir="ltr"
                        className="shrink-0 rounded-full border border-accent-gold/30 bg-accent-gold/10 px-3 py-1 font-heading text-xs font-black text-accent-gold"
                      >
                        {row.year}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-foreground">
                          {row.title}
                        </p>
                      </div>
                      <LocalizationBadge
                        status={getLocalizationStatus(timelineLocalizationPairs(row))}
                      />
                      <GhostButton onClick={() => startEdit(row)}>
                        تعديل
                      </GhostButton>
                      <DangerButton onClick={() => setDeleteTarget(row)}>
                        حذف
                      </DangerButton>
                    </div>
                  );
                })}
              </LegendAccordionGroup>
            ))
          )}
        </div>
      </GlassPanel>

      {/* Live vertical timeline preview */}
      <GlassPanel>
        <h3 className="font-heading text-lg font-black text-foreground">
          معاينة الخط الزمني
        </h3>
        {rows.length === 0 ? (
          <p className="mt-4 text-sm text-neutral-500">
            أضف أحداثًا لمشاهدة الخط الزمني هنا.
          </p>
        ) : (
          <div className="relative mt-6 space-y-8 border-s-2 border-accent-gold/30 ps-6">
            {rows.map((row) => (
              <div key={row.id} className="relative">
                <span
                  className="absolute top-1.5 -start-[31px] h-3 w-3 rounded-full bg-accent-gold shadow-[0_0_12px_rgb(var(--accent-gold-rgb) / 0.7)]"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    dir="ltr"
                    className="font-heading text-sm font-black text-accent-gold"
                  >
                    {row.year}
                  </span>
                  {row.badge && (
                    <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-micro text-neutral-300">
                      {row.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-bold text-foreground">
                  {row.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                  {row.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </GlassPanel>

      <ConfirmDialog
        open={deleteTarget !== null}
        title="حذف الحدث"
        message={`سيتم حذف حدث "${deleteTarget?.title ?? ""}" نهائيًا. هل أنت متأكد؟`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            void remove(deleteTarget.id);
            if (editingId === deleteTarget.id) startCreate();
          }
          setDeleteTarget(null);
        }}
      />
      </div>
    </div>
  );
}
