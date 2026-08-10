"use client";

import { useMemo, useState } from "react";
import {
  VIDEO_TYPES,
  normalizeChapters,
  type LegendRow,
  type LegendVideoInsert,
  type LegendVideoRow,
  type VideoChapter,
  type VideoType,
} from "@/lib/supabase";
import { extractYouTubeId, isValidTimestamp, youTubeThumbnail } from "@/lib/youtube";
import {
  useUnsavedWarning,
  type AdminCollection,
} from "@/lib/useAdminCollection";
import { useAiLocalize } from "@/lib/useAiLocalize";
import {
  getLocalizationStatus,
  sumLocalizationCounts,
} from "@/lib/localizationStatus";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import {
  AdminField,
  AdminFieldEn,
  AdminInput,
  AdminSelect,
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
  LegendSelect,
  ReorderControls,
  legendNameOf,
  moveItem,
  useLatestLegendDefault,
} from "./shared";

/** Arabic/English field pair that defines a video's localization completeness. */
function videoLocalizationPairs(row: LegendVideoRow) {
  return [[row.title, row.title_en]] as const;
}

type VideoDraft = {
  legend_id: string;
  title: string;
  title_en: string;
  video_type: VideoType;
  youtube_url: string;
  youtube_url_en: string;
  duration: string;
  audio_lang: "" | "ar" | "en" | "both";
  chapters: VideoChapter[];
};

const emptyDraft: VideoDraft = {
  legend_id: "",
  title: "",
  title_en: "",
  video_type: "وثائقي",
  audio_lang: "",
  youtube_url: "",
  youtube_url_en: "",
  duration: "",
  chapters: [],
};

export default function VideosTab({
  collection,
  legends,
}: {
  collection: AdminCollection<LegendVideoRow, LegendVideoInsert>;
  legends: LegendRow[];
}) {
  const { rows, loading, loadError, load, create, update, remove, reorder } =
    collection;
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<VideoDraft>(emptyDraft);
  const [dirty, setDirty] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<LegendVideoRow | null>(null);
  const [saving, setSaving] = useState(false);
  const { generate: generateLocalization, loading: localizing } = useAiLocalize();

  useUnsavedWarning(dirty);

  /**
   * Opens a blank video on the legend created most recently, which is almost
   * always the one being filled in. Still fully editable, "بدون ربط" included.
   */
  const latestLegendId = useLatestLegendDefault({
    legends,
    isCreating: editingId === null,
    currentValue: draft.legend_id,
    onApply: (legendId) => setDraft((d) => ({ ...d, legend_id: legendId })),
  });

  /** A blank draft that keeps the default rather than resetting to no link. */
  const freshDraft = (): VideoDraft => ({ ...emptyDraft, legend_id: latestLegendId });

  const set = <K extends keyof VideoDraft>(key: K, value: VideoDraft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setDirty(true);
  };

  const localizationProgress = useMemo(
    () => sumLocalizationCounts(rows.map(videoLocalizationPairs)),
    [rows]
  );
  const draftLocalizationStatus = useMemo(
    () => getLocalizationStatus([[draft.title, draft.title_en]] as const),
    [draft.title, draft.title_en]
  );

  const generateByAi = async () => {
    const title = draft.title.trim();
    if (!title) return;
    const result = await generateLocalization({
      texts: [{ key: "title", value: title }],
    });
    if (!result) return;
    setDraft((d) => ({ ...d, title_en: result.texts.title ?? d.title_en }));
    setDirty(true);
  };

  const youtubeId = useMemo(
    () => extractYouTubeId(draft.youtube_url),
    [draft.youtube_url]
  );
  const youtubeIdEn = useMemo(
    () => extractYouTubeId(draft.youtube_url_en),
    [draft.youtube_url_en]
  );

  const chaptersValid = draft.chapters.every(
    (c) => isValidTimestamp(c.time) && c.label.trim()
  );
  const durationValid = !draft.duration.trim() || isValidTimestamp(draft.duration);
  // The English video is optional — only block save if a URL was entered but no ID could be extracted from it.
  const englishVideoValid = !draft.youtube_url_en.trim() || Boolean(youtubeIdEn);
  const canSave = Boolean(
    draft.title.trim() &&
      youtubeId &&
      chaptersValid &&
      durationValid &&
      englishVideoValid
  );

  const save = async () => {
    if (!canSave || !youtubeId || saving || localizing) return;
    setSaving(true);
    const values: LegendVideoInsert = {
      legend_id: draft.legend_id || null,
      title: draft.title.trim(),
      title_en: draft.title_en.trim() || null,
      video_type: draft.video_type,
      youtube_url: draft.youtube_url.trim(),
      youtube_id: youtubeId,
      youtube_url_en: draft.youtube_url_en.trim() || null,
      youtube_id_en: youtubeIdEn,
      // Empty string means "not stated", which is stored as null and rendered
      // as no claim — never as an assertion that an Arabic track exists.
      audio_lang: draft.audio_lang || null,
      // Duration lives inside the chapters jsonb envelope (schema has no duration column).
      // Shared between AR/EN for now — see chapters_en note in the migration file.
      chapters: {
        duration: draft.duration.trim() || null,
        items: draft.chapters.map((c) => ({
          time: c.time.trim(),
          label: c.label.trim(),
        })),
      },
      display_order: editingId
        ? (rows.find((r) => r.id === editingId)?.display_order ?? 0)
        : rows.length,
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

  const startEdit = (row: LegendVideoRow) => {
    const meta = normalizeChapters(row.chapters);
    setEditingId(row.id);
    setDraft({
      legend_id: row.legend_id ?? "",
      title: row.title,
      title_en: row.title_en ?? "",
      video_type: row.video_type,
      audio_lang: row.audio_lang ?? "",
      youtube_url: row.youtube_url,
      youtube_url_en: row.youtube_url_en ?? "",
      duration: meta.duration ?? "",
      chapters: meta.items,
    });
    setDirty(false);
  };

  const startCreate = () => {
    setEditingId(null);
    setDraft(freshDraft());
    setDirty(false);
  };

  const setChapter = (index: number, patch: Partial<VideoChapter>) => {
    set(
      "chapters",
      draft.chapters.map((c, i) => (i === index ? { ...c, ...patch } : c))
    );
  };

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
            مكتبة الفيديوهات
          </h3>
          <GoldButton onClick={startCreate}>+ فيديو جديد</GoldButton>
        </div>
        <div className="mt-5 space-y-3">
          {loading ? (
            <LoadingRows />
          ) : loadError ? (
            <LoadErrorState message={loadError} onRetry={() => void load()} />
          ) : rows.length === 0 ? (
            <EmptyState message="لا توجد فيديوهات بعد." />
          ) : (
            rows.map((row, index) => (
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
                  total={rows.length}
                  onMove={(from, to) =>
                    void reorder(moveItem(rows.map((r) => r.id), from, to))
                  }
                />
                <span className="h-12 w-20 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-black/40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={youTubeThumbnail(row.youtube_id)}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-foreground">
                    {row.title}
                  </p>
                  <p className="truncate text-xs text-neutral-500">
                    {row.video_type} · {legendNameOf(legends, row.legend_id)} ·{" "}
                    {normalizeChapters(row.chapters).items.length} فصول
                  </p>
                </div>
                <LocalizationBadge
                  status={getLocalizationStatus(videoLocalizationPairs(row))}
                />
                <GhostButton onClick={() => startEdit(row)}>تعديل</GhostButton>
                <DangerButton onClick={() => setDeleteTarget(row)}>
                  حذف
                </DangerButton>
              </div>
            ))
          )}
        </div>
      </GlassPanel>

      {/* Editor */}
      <GlassPanel>
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-heading text-lg font-black text-foreground">
            {editingId ? "تعديل الفيديو" : "إضافة فيديو جديد"}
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
          <div className="grid gap-4 sm:grid-cols-2">
            <AdminField label="عنوان الفيديو">
              <AdminInput
                value={draft.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="ملحمة سكارفيس الوثائقية"
              />
            </AdminField>
            <AdminField label="نوع الفيديو">
              <AdminSelect
                value={draft.video_type}
                onChange={(e) => set("video_type", e.target.value as VideoType)}
              >
                {VIDEO_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </AdminSelect>
            </AdminField>

            {/* Left unset by default. "غير محدد" stores null, which renders as
                no claim at all — the site never tells a reader an Arabic track
                exists unless someone chose to say so. */}
            <AdminField label="لغة الصوت">
              <AdminSelect
                value={draft.audio_lang}
                onChange={(e) =>
                  set("audio_lang", e.target.value as VideoDraft["audio_lang"])
                }
              >
                <option value="">غير محدد</option>
                <option value="ar">عربي</option>
                <option value="en">إنجليزي فقط — يظهر تنبيه للمشاهد</option>
                <option value="both">عربي وإنجليزي</option>
              </AdminSelect>
            </AdminField>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-2xl border border-violet-400/20 bg-violet-500/5 p-4">
            <p className="text-xs text-neutral-400">
              {localizing
                ? "جارٍ توليد الترجمة الإنجليزية..."
                : "توليد نظير إنجليزي سينمائي لعنوان الفيديو."}
            </p>
            <AiGenerateButton
              loading={localizing}
              onClick={() => void generateByAi()}
              className="shrink-0"
            />
          </div>
          <AdminFieldEn label="Video title">
            <AdminInput
              dir="ltr"
              value={draft.title_en}
              onChange={(e) => set("title_en", e.target.value)}
            />
          </AdminFieldEn>

          <div className="grid gap-4 sm:grid-cols-[140px_1fr]">
            <AdminField label="المدة (مثال 12:34)">
              <AdminInput
                dir="ltr"
                value={draft.duration}
                onChange={(e) => set("duration", e.target.value)}
                placeholder="12:34"
                className={`text-center ${
                  draft.duration && !isValidTimestamp(draft.duration)
                    ? "border-red-500/60"
                    : ""
                }`}
              />
            </AdminField>
            <AdminField label="ترتيب العرض">
              <AdminInput
                dir="ltr"
                readOnly
                value={
                  editingId
                    ? String(rows.find((r) => r.id === editingId)?.display_order ?? 0)
                    : String(rows.length)
                }
                className="text-center opacity-60"
                title="يُدار الترتيب من أسهم القائمة"
              />
            </AdminField>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="mb-3 text-xs font-bold text-neutral-300">الفيديو العربي</p>
            <AdminField label="رابط YouTube">
              <AdminInput
                dir="ltr"
                value={draft.youtube_url}
                onChange={(e) => set("youtube_url", e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
              />
              {draft.youtube_url && !youtubeId && (
                <p className="mt-1 text-xs font-semibold text-red-400">
                  تعذر استخراج معرف الفيديو من هذا الرابط.
                </p>
              )}
            </AdminField>

            {youtubeId && (
              <div className="mt-3 flex items-center gap-4 rounded-2xl border border-white/10 bg-black/40 p-3">
                <span className="h-20 w-32 shrink-0 overflow-hidden rounded-lg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={youTubeThumbnail(youtubeId)}
                    alt="معاينة الفيديو"
                    className="h-full w-full object-cover"
                  />
                </span>
                <div className="text-xs text-neutral-400">
                  <p>
                    معرف الفيديو:{" "}
                    <b dir="ltr" className="text-accent-gold">
                      {youtubeId}
                    </b>
                  </p>
                  <p className="mt-1">تم الاستخراج تلقائيًا من الرابط.</p>
                </div>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-violet-400/20 bg-violet-500/5 p-4">
            <p className="mb-3 flex items-center gap-1.5 text-xs font-bold text-neutral-300">
              English Video
              <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-1.5 py-0.5 text-[9px] font-black text-violet-300">
                EN
              </span>
              <span className="font-normal text-neutral-500">
                — optional, provided manually
              </span>
            </p>
            <AdminFieldEn label="YouTube URL">
              <AdminInput
                dir="ltr"
                value={draft.youtube_url_en}
                onChange={(e) => set("youtube_url_en", e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
              />
              {draft.youtube_url_en && !youtubeIdEn && (
                <p className="mt-1 text-xs font-semibold text-red-400">
                  Could not extract a video ID from this link.
                </p>
              )}
            </AdminFieldEn>

            {youtubeIdEn && (
              <div className="mt-3 flex items-center gap-4 rounded-2xl border border-white/10 bg-black/40 p-3">
                <span className="h-20 w-32 shrink-0 overflow-hidden rounded-lg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={youTubeThumbnail(youtubeIdEn)}
                    alt="English video preview"
                    className="h-full w-full object-cover"
                  />
                </span>
                <div className="text-xs text-neutral-400">
                  <p>
                    Video ID:{" "}
                    <b dir="ltr" className="text-accent-gold">
                      {youtubeIdEn}
                    </b>
                  </p>
                  <p className="mt-1">Extracted automatically from the link.</p>
                </div>
              </div>
            )}
          </div>

          {/* Chapters editor */}
          <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-foreground">فصول الفيديو</p>
              <GhostButton
                onClick={() =>
                  set("chapters", [...draft.chapters, { time: "", label: "" }])
                }
              >
                + إضافة فصل
              </GhostButton>
            </div>
            {draft.chapters.length === 0 ? (
              <p className="mt-3 text-xs text-neutral-500">
                لا توجد فصول. مثال: 01:20 — بداية المعركة
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                {draft.chapters.map((chapter, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <ReorderControls
                      index={index}
                      total={draft.chapters.length}
                      onMove={(from, to) =>
                        set("chapters", moveItem(draft.chapters, from, to))
                      }
                    />
                    <AdminInput
                      dir="ltr"
                      value={chapter.time}
                      onChange={(e) => setChapter(index, { time: e.target.value })}
                      placeholder="01:20"
                      className={`!w-24 shrink-0 text-center ${
                        chapter.time && !isValidTimestamp(chapter.time)
                          ? "border-red-500/60"
                          : ""
                      }`}
                    />
                    <AdminInput
                      value={chapter.label}
                      onChange={(e) => setChapter(index, { label: e.target.value })}
                      placeholder="بداية المعركة"
                    />
                    <DangerButton
                      onClick={() =>
                        set(
                          "chapters",
                          draft.chapters.filter((_, i) => i !== index)
                        )
                      }
                      className="shrink-0 !px-3"
                      aria-label="حذف الفصل"
                    >
                      ✕
                    </DangerButton>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          {editingId && (
            <GhostButton onClick={startCreate}>إلغاء التعديل</GhostButton>
          )}
          <GoldButton
            onClick={() => void save()}
            disabled={!canSave || saving || localizing}
          >
            {saving ? "جارٍ الحفظ..." : editingId ? "حفظ التعديلات" : "إضافة الفيديو"}
          </GoldButton>
        </div>
      </GlassPanel>

      <ConfirmDialog
        open={deleteTarget !== null}
        title="حذف الفيديو"
        message={`سيتم حذف "${deleteTarget?.title ?? ""}" نهائيًا. هل أنت متأكد؟`}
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
