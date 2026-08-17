"use client";

import { useMemo, useState } from "react";
import type {
  LegendRow,
  StoryChapterInsert,
  StoryChapterRow,
} from "@/lib/supabase";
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
import ImageUploadField from "./ImageUploadField";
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

/** Arabic/English field pairs that define a story chapter's localization completeness. */
function chapterLocalizationPairs(row: StoryChapterRow) {
  return [
    [row.title, row.title_en],
    [row.content, row.content_en],
    [row.quote, row.quote_en],
  ] as const;
}

type ChapterDraft = {
  legend_id: string;
  chapter_number: string;
  title: string;
  content: string;
  quote: string;
  image_url: string;
  title_en: string;
  content_en: string;
  quote_en: string;
};

const emptyDraft: ChapterDraft = {
  legend_id: "",
  chapter_number: "1",
  title: "",
  content: "",
  quote: "",
  image_url: "",
  title_en: "",
  content_en: "",
  quote_en: "",
};

export default function StoryTab({
  collection,
  legends,
}: {
  collection: AdminCollection<StoryChapterRow, StoryChapterInsert>;
  legends: LegendRow[];
}) {
  const { rows, loading, loadError, load, create, update, remove, reorder } =
    collection;
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<ChapterDraft>(emptyDraft);
  const [dirty, setDirty] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<StoryChapterRow | null>(null);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [filterLegendId, setFilterLegendId] = useState("");
  const { generate: generateLocalization, loading: localizing } = useAiLocalize();

  /**
   * Opens a blank chapter on the legend created most recently, which is almost
   * always the one being filled in. Still fully editable, "بدون ربط" included.
   *
   * Deliberately unrelated to `filterLegendId` above: that one narrows the
   * list on the left and is a browsing preference, not a statement about what
   * the next chapter should attach to.
   */
  const latestLegendId = useLatestLegendDefault({
    legends,
    isCreating: editingId === null,
    currentValue: draft.legend_id,
    onApply: (legendId) => setDraft((d) => ({ ...d, legend_id: legendId })),
  });

  /** A blank draft that keeps the default rather than resetting to no link. */
  const freshDraft = (): ChapterDraft => ({ ...emptyDraft, legend_id: latestLegendId });

  useUnsavedWarning(dirty);

  const set = <K extends keyof ChapterDraft>(key: K, value: ChapterDraft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setDirty(true);
  };

  const localizationProgress = useMemo(
    () => sumLocalizationCounts(rows.map(chapterLocalizationPairs)),
    [rows]
  );
  const draftLocalizationStatus = useMemo(
    () =>
      getLocalizationStatus([
        [draft.title, draft.title_en],
        [draft.content, draft.content_en],
        [draft.quote, draft.quote_en],
      ] as const),
    [draft.title, draft.title_en, draft.content, draft.content_en, draft.quote, draft.quote_en]
  );

  const generateByAi = async () => {
    const texts: LocalizeField[] = (
      [
        ["title", draft.title],
        ["content", draft.content],
        ["quote", draft.quote],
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
      content_en: result.texts.content ?? d.content_en,
      quote_en: result.texts.quote ?? d.quote_en,
    }));
    setDirty(true);
  };

  const chapterNumber = Number.parseInt(draft.chapter_number, 10);
  const canSave = Boolean(
    Number.isFinite(chapterNumber) && draft.title.trim() && draft.content.trim()
  );

  const save = async () => {
    if (!canSave || saving || localizing) return;
    setSaving(true);
    const values: StoryChapterInsert = {
      legend_id: draft.legend_id || null,
      chapter_number: chapterNumber,
      title: draft.title.trim(),
      content: draft.content.trim(),
      quote: draft.quote.trim() || null,
      image_url: draft.image_url.trim() || null,
      display_order: editingId
        ? (rows.find((r) => r.id === editingId)?.display_order ?? 0)
        : rows.length,
      title_en: draft.title_en.trim() || null,
      content_en: draft.content_en.trim() || null,
      quote_en: draft.quote_en.trim() || null,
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

  const startEdit = (row: StoryChapterRow) => {
    setEditingId(row.id);
    setDraft({
      legend_id: row.legend_id ?? "",
      chapter_number: String(row.chapter_number),
      title: row.title,
      content: row.content,
      quote: row.quote ?? "",
      image_url: row.image_url ?? "",
      title_en: row.title_en ?? "",
      content_en: row.content_en ?? "",
      quote_en: row.quote_en ?? "",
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
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
      {/* List */}
      <GlassPanel>
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-lg font-black text-foreground">
            الفصول الروائية
          </h3>
          <GoldButton onClick={startCreate}>+ فصل جديد</GoldButton>
        </div>
        <div className="mt-5">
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
            <EmptyState message="لا توجد فصول بعد. اكتب أول فصل من المحرر المجاور." />
          ) : groups.length === 0 ? (
            <EmptyState message="لا توجد فصول لهذه الأسطورة." />
          ) : (
            groups.map((group) => (
              <LegendAccordionGroup
                key={group.legendId ?? "unassigned"}
                icon="📖"
                title={group.legendName}
                count={group.rows.length}
                itemLabel={group.rows.length === 1 ? "فصل" : "فصول"}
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
                          : "border-white/10 bg-white/[0.03] hover:border-white/20"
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
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent-gold/30 bg-accent-gold/10 font-heading text-sm font-black text-accent-gold">
                        {row.chapter_number}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-foreground">
                          {row.title}
                        </p>
                      </div>
                      <LocalizationBadge
                        status={getLocalizationStatus(chapterLocalizationPairs(row))}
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

      {/* Book-style editor */}
      <GlassPanel>
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-lg font-black text-foreground">
            {editingId ? "تعديل الفصل" : "كتابة فصل جديد"}
            {dirty && (
              <span className="mr-2 text-xs font-semibold text-amber-400">
                • تغييرات غير محفوظة
              </span>
            )}
          </h3>
          <div className="flex items-center gap-3">
            <LocalizationBadge status={draftLocalizationStatus} />
            <GhostButton onClick={() => setShowPreview((v) => !v)}>
              {showPreview ? "إخفاء المعاينة" : "عرض المعاينة"}
            </GhostButton>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-[110px_1fr]">
            <AdminField label="رقم الفصل">
              <AdminInput
                type="number"
                min={1}
                value={draft.chapter_number}
                onChange={(e) => set("chapter_number", e.target.value)}
                className="text-center"
              />
            </AdminField>
            <AdminField label="عنوان الفصل">
              <AdminInput
                value={draft.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="الفصل الأول: ميلاد ملك"
              />
            </AdminField>
          </div>
          <LegendSelect
            legends={legends}
            value={draft.legend_id}
            onChange={(id) => set("legend_id", id)}
          />
          <AdminField label="نص الفصل">
            <AdminTextarea
              value={draft.content}
              onChange={(e) => set("content", e.target.value)}
              className="min-h-48 font-sans text-base"
              placeholder="اكتب الرواية هنا... يدعم فقرات متعددة بأسطر فارغة."
            />
          </AdminField>
          <AdminField label="اقتباس الفصل (اختياري)">
            <AdminTextarea
              value={draft.quote}
              onChange={(e) => set("quote", e.target.value)}
              className="min-h-16"
            />
          </AdminField>
          <ImageUploadField
            label="صورة الفصل (اختياري)"
            value={draft.image_url}
            onChange={(url) => set("image_url", url)}
          />

          <div className="flex items-center justify-between gap-3 rounded-2xl border border-violet-400/20 bg-violet-500/5 p-4">
            <p className="text-xs text-neutral-400">
              {localizing
                ? "جارٍ توليد الترجمة الإنجليزية..."
                : "توليد نظير إنجليزي سينمائي لعنوان الفصل ونصه واقتباسه."}
            </p>
            <AiGenerateButton
              loading={localizing}
              onClick={() => void generateByAi()}
              className="shrink-0"
            />
          </div>

          <AdminFieldEn label="Chapter title">
            <AdminInput
              dir="ltr"
              value={draft.title_en}
              onChange={(e) => set("title_en", e.target.value)}
            />
          </AdminFieldEn>
          <AdminFieldEn label="Chapter text">
            <AdminTextarea
              dir="ltr"
              value={draft.content_en}
              onChange={(e) => set("content_en", e.target.value)}
              className="min-h-48 font-sans text-base"
            />
          </AdminFieldEn>
          <AdminFieldEn label="Chapter quote">
            <AdminTextarea
              dir="ltr"
              value={draft.quote_en}
              onChange={(e) => set("quote_en", e.target.value)}
              className="min-h-16"
            />
          </AdminFieldEn>
        </div>

        {showPreview && (
          <div className="mt-6 rounded-2xl border border-white/10 bg-background/90 p-6">
            <p className="mb-4 text-xs font-bold text-neutral-500">
              معاينة بأسلوب الكتاب
            </p>
            <div className="mx-auto max-w-xl">
              <p className="text-center font-heading text-xs font-bold tracking-normal text-accent-gold">
                الفصل {draft.chapter_number || "؟"}
              </p>
              <h4 className="mt-2 text-center font-heading text-2xl font-black text-foreground">
                {draft.title || "عنوان الفصل"}
              </h4>
              <div className="mx-auto mt-3 h-px w-24 bg-gradient-to-l from-transparent via-accent-gold/60 to-transparent" />
              {draft.image_url && (
                <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={draft.image_url}
                    alt="صورة الفصل"
                    className="max-h-56 w-full object-cover"
                  />
                </div>
              )}
              <div className="mt-5 space-y-4 text-sm leading-loose text-neutral-300">
                {(draft.content || "نص الفصل يظهر هنا...")
                  .split(/\n{2,}/)
                  .map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
              </div>
              {draft.quote && (
                <blockquote className="mt-6 border-s-2 border-accent-gold/50 ps-4 text-base leading-relaxed text-accent-gold italic">
                  &laquo;{draft.quote}&raquo;
                </blockquote>
              )}
            </div>
          </div>
        )}

        <div className="mt-6 flex items-center justify-end gap-3">
          {editingId && (
            <GhostButton onClick={startCreate}>إلغاء التعديل</GhostButton>
          )}
          <GoldButton
            onClick={() => void save()}
            disabled={!canSave || saving || localizing}
          >
            {saving ? "جارٍ الحفظ..." : editingId ? "حفظ التعديلات" : "إنشاء الفصل"}
          </GoldButton>
        </div>
      </GlassPanel>

      <ConfirmDialog
        open={deleteTarget !== null}
        title="حذف الفصل"
        message={`سيتم حذف الفصل "${deleteTarget?.title ?? ""}" نهائيًا. هل أنت متأكد؟`}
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
