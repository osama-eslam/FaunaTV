"use client";

import { useMemo, useState } from "react";
import {
  VIDEO_TYPES,
  VIDEO_LICENSE_TYPES,
  normalizeChapters,
  type LegendRow,
  type LegendVideoInsert,
  type LegendVideoRow,
  type VideoChapter,
  type VideoLicenseType,
  type VideoType,
} from "@/lib/supabase";
import { extractYouTubeId, isValidTimestamp } from "@/lib/youtube";
import { resolveVideoSource, videoThumbnail } from "@/lib/videoSource";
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
  ToggleSwitch,
} from "./fields";
import ImageUploadField from "./ImageUploadField";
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

/** Above this, a single-rendition direct file stalls for most viewers. */
const LARGE_FILE_BYTES = 50 * 1024 * 1024;

type ProbeResult =
  | { state: "loading" }
  | { state: "error"; message: string }
  | { state: "ok"; bytes: number | null; contentType: string; acceptsRanges: boolean };

function formatMb(bytes: number): string {
  return bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

/**
 * Weighs a direct media file before it is published.
 *
 * A direct file has no adaptive streaming — the browser pulls the one
 * rendition that exists. A 147 MB 1080p source is a perfectly valid link that
 * plays terribly, and nothing about the URL says so. This is the only place
 * that fact can be surfaced while it is still cheap to act on.
 */
function FileWeightNotice({ probe }: { probe: ProbeResult }) {
  if (probe.state === "loading") {
    return <p className="mt-2 text-[11px] text-neutral-500">جارٍ فحص حجم الملف…</p>;
  }
  if (probe.state === "error") {
    return <p className="mt-2 text-[11px] text-amber-300/90">{probe.message}</p>;
  }

  const heavy = probe.bytes !== null && probe.bytes > LARGE_FILE_BYTES;
  return (
    <div
      className={`mt-2 rounded-xl border p-2.5 text-[11px] leading-relaxed ${
        heavy
          ? "border-amber-400/30 bg-amber-500/[0.06] text-amber-200"
          : "border-white/10 bg-black/30 text-neutral-400"
      }`}
    >
      <p>
        نوع الملف: <b dir="ltr">{probe.contentType || "غير معروف"}</b>
        {probe.bytes !== null && (
          <>
            {" · "}الحجم: <b dir="ltr">{formatMb(probe.bytes)}</b>
          </>
        )}
      </p>
      {heavy && (
        <p className="mt-1">
          هذا الملف كبير. الملفات المباشرة لا تملك جودات متعددة، فالمتصفح يحمّل هذه النسخة
          وحدها — وستتقطّع لدى معظم المشاهدين. استخدم نسخة أصغر (‎480p أو ‎720p) إن توفّرت،
          أو ارفع الفيلم على منصة بث.
        </p>
      )}
      {!probe.acceptsRanges && (
        <p className="mt-1">
          هذا الخادم لا يدعم طلبات النطاق، ولن يستطيع المشاهد التنقّل داخل الفيلم دون إعادة
          تحميله من البداية.
        </p>
      )}
    </div>
  );
}

/**
 * What the site will actually do with the pasted link, shown before saving.
 *
 * The editor's real question is "did this work?", and the honest answer has
 * three parts: which platform was recognised, whether it will play framed or
 * as a file, and whether chapter timestamps will do anything. Showing the
 * resolver's own output means the preview cannot drift from the live page —
 * it is the same function the theatre calls.
 */
function SourcePreview({
  source,
  poster,
}: {
  source: NonNullable<ReturnType<typeof resolveVideoSource>>;
  poster: string | null;
}) {
  const unrecognised = source.provider === "generic";
  return (
    <div
      className={`mt-3 flex items-start gap-4 rounded-2xl border p-3 ${
        unrecognised ? "border-amber-400/30 bg-amber-500/[0.05]" : "border-white/10 bg-black/40"
      }`}
    >
      <span className="flex h-20 w-32 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-black/60">
        {poster ? (
          /* A plain <img>: the preview must render any host, and next/image
             refuses the ones missing from remotePatterns. */
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={poster} alt="معاينة الفيديو" className="h-full w-full object-cover" />
        ) : (
          <span className="text-[10px] text-neutral-600">لا يوجد غلاف</span>
        )}
      </span>
      <div className="min-w-0 text-xs text-neutral-400">
        <p>
          المنصة:{" "}
          <b dir="ltr" className={unrecognised ? "text-amber-300" : "text-accent-gold"}>
            {source.label}
          </b>
        </p>
        <p className="mt-1">
          {source.kind === "file" ? "سيُشغَّل كملف فيديو مباشر." : "سيُعرض داخل مشغّل المنصة."}
          {source.supportsSeek
            ? " الانتقال إلى الفصول مدعوم."
            : " الانتقال إلى الفصول غير مدعوم على هذه المنصة، ولن تظهر قائمة الفصول."}
        </p>
        {unrecognised && (
          <p className="mt-1 text-amber-300/90">
            لم نتعرّف على هذه المنصة. سنعرض الرابط كما هو — احفظ ثم تحقّق من الصفحة، فبعض
            المواقع تمنع العرض داخل إطار.
          </p>
        )}
      </div>
    </div>
  );
}

/** Arabic labels for the rights basis an editor can assert. */
const LICENSE_TYPE_LABELS: Record<VideoLicenseType, string> = {
  owned: "إنتاج خاص بنا — نملك الحقوق كاملة",
  licensed: "مرخّص تجاريًا — لدينا ترخيص بيع/عرض",
  public_domain: "ملكية عامة (Public Domain)",
  creative_commons: "المشاع الإبداعي (Creative Commons)",
  permission: "إذن كتابي من صاحب الحق",
  fair_use: "استخدام مشروع/عادل — مقتطف قصير مع نسبة",
};

type VideoDraft = {
  legend_id: string;
  title: string;
  title_en: string;
  video_type: VideoType;
  source_url: string;
  source_url_en: string;
  poster_url: string;
  poster_url_en: string;
  duration: string;
  audio_lang: "" | "ar" | "en" | "both";
  chapters: VideoChapter[];
  license_cleared: boolean;
  license_type: "" | VideoLicenseType;
  license_source: string;
  license_note: string;
};

const emptyDraft: VideoDraft = {
  legend_id: "",
  title: "",
  title_en: "",
  video_type: "وثائقي",
  audio_lang: "",
  source_url: "",
  source_url_en: "",
  poster_url: "",
  poster_url_en: "",
  duration: "",
  chapters: [],
  // Off by default, deliberately: the rights assertion has to be a decision
  // somebody makes about this specific film, never a box that arrives ticked.
  license_cleared: false,
  license_type: "",
  license_source: "",
  license_note: "",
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

  // The resolver is what the public site will use, so previewing through it
  // means the editor sees exactly what a reader will get — including which
  // platform was detected and whether chapter seeking will work.
  const source = useMemo(() => resolveVideoSource(draft.source_url), [draft.source_url]);
  const sourceEn = useMemo(
    () => resolveVideoSource(draft.source_url_en),
    [draft.source_url_en]
  );
  const previewPoster = videoThumbnail(draft.source_url, draft.poster_url);

  /**
   * Probed on blur rather than per keystroke: a half-typed URL is not a URL,
   * and probing one would fire a request per character. Only direct files are
   * probed — a platform embed's weight is the platform's problem, not ours.
   */
  const [probe, setProbe] = useState<ProbeResult | null>(null);
  const probeFile = async () => {
    const url = draft.source_url.trim();
    const resolved = resolveVideoSource(url);
    if (!url || resolved?.kind !== "file") {
      setProbe(null);
      return;
    }
    setProbe({ state: "loading" });
    try {
      const res = await fetch("/api/video-probe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) {
        setProbe({ state: "error", message: data.error ?? "تعذر فحص الملف." });
        return;
      }
      setProbe({
        state: "ok",
        bytes: data.bytes ?? null,
        contentType: data.contentType ?? "",
        acceptsRanges: Boolean(data.acceptsRanges),
      });
    } catch {
      setProbe({ state: "error", message: "تعذر فحص الملف." });
    }
  };
  const previewPosterEn = videoThumbnail(draft.source_url_en, draft.poster_url_en);

  const chaptersValid = draft.chapters.every(
    (c) => isValidTimestamp(c.time) && c.label.trim()
  );
  const durationValid = !draft.duration.trim() || isValidTimestamp(draft.duration);
  // The English cut is optional — only block save when something was typed
  // that is not a URL at all.
  const englishVideoValid = !draft.source_url_en.trim() || Boolean(sourceEn);
  // A rights basis has to accompany the assertion; a bare "yes, it's cleared"
  // with nothing recorded is not a record of anything.
  const licenseValid = !draft.license_cleared || Boolean(draft.license_type);
  const canSave = Boolean(
    draft.title.trim() && source && chaptersValid && durationValid && englishVideoValid && licenseValid
  );

  const save = async () => {
    if (!canSave || !source || saving || localizing) return;
    setSaving(true);
    const sourceUrl = draft.source_url.trim();
    const sourceUrlEn = draft.source_url_en.trim();
    const values: LegendVideoInsert = {
      legend_id: draft.legend_id || null,
      title: draft.title.trim(),
      title_en: draft.title_en.trim() || null,
      video_type: draft.video_type,
      source_url: sourceUrl,
      source_url_en: sourceUrlEn || null,
      poster_url: draft.poster_url.trim() || null,
      poster_url_en: draft.poster_url_en.trim() || null,
      // The pre-multi-platform columns, still written so a YouTube row stays
      // readable by anything that predates `source_url`, and left null for
      // every other platform rather than filled with a lie.
      youtube_url: source.provider === "youtube" ? sourceUrl : null,
      youtube_id: extractYouTubeId(sourceUrl),
      youtube_url_en: sourceEn?.provider === "youtube" ? sourceUrlEn : null,
      youtube_id_en: sourceUrlEn ? extractYouTubeId(sourceUrlEn) : null,
      license_cleared: draft.license_cleared,
      // Cleared fields when the switch is off, so a rescinded assertion does
      // not leave its justification behind looking current.
      license_type: draft.license_cleared ? draft.license_type || null : null,
      license_source: draft.license_cleared ? draft.license_source.trim() || null : null,
      license_note: draft.license_cleared ? draft.license_note.trim() || null : null,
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
      // Falls back to the YouTube column for rows written before the
      // multi-platform migration backfilled `source_url`.
      source_url: row.source_url ?? row.youtube_url ?? "",
      source_url_en: row.source_url_en ?? row.youtube_url_en ?? "",
      poster_url: row.poster_url ?? "",
      poster_url_en: row.poster_url_en ?? "",
      duration: meta.duration ?? "",
      chapters: meta.items,
      license_cleared: row.license_cleared ?? false,
      license_type: (row.license_type as VideoLicenseType) ?? "",
      license_source: row.license_source ?? "",
      license_note: row.license_note ?? "",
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
                  {(() => {
                    const thumb = videoThumbnail(
                      row.source_url ?? row.youtube_url,
                      row.poster_url
                    );
                    if (!thumb) return null;
                    /* eslint-disable-next-line @next/next/no-img-element */
                    return <img src={thumb} alt="" className="h-full w-full object-cover" />;
                  })()}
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
                {/* Which films still have no rights basis recorded is the one
                    thing worth surfacing on every row — it is the backlog. */}
                <span
                  title={
                    row.license_cleared
                      ? "الحقوق مُقرّة"
                      : "لم يُسجَّل أساس الحقوق لهذا الفيلم بعد"
                  }
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                    row.license_cleared
                      ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                      : "border-amber-400/30 bg-amber-500/10 text-amber-300"
                  }`}
                >
                  {row.license_cleared ? "مُرخّص" : "بلا إقرار"}
                </span>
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
            <p className="mb-1 text-xs font-bold text-neutral-300">الفيديو العربي</p>
            <p className="mb-3 text-[11px] leading-relaxed text-neutral-500">
              أي منصة أو أي رابط: يوتيوب، فيميو، ديلي موشن، فيسبوك، إنستغرام، تيك توك،
              أرشيف الإنترنت، Bunny، Cloudflare — أو رابط مباشر لملف
              <span dir="ltr"> (.mp4 / .webm / .m3u8)</span>. نتعرّف على المنصة تلقائيًا،
              وأي منصة غير معروفة تُعرض كما هي.
            </p>
            <AdminField label="رابط الفيديو">
              <AdminInput
                dir="ltr"
                value={draft.source_url}
                onChange={(e) => {
                  set("source_url", e.target.value);
                  setProbe(null);
                }}
                onBlur={() => void probeFile()}
                placeholder="https://... أو https://cdn.example.com/film.mp4"
              />
              {draft.source_url.trim() && !source && (
                <p className="mt-1 text-xs font-semibold text-red-400">
                  هذا ليس رابطًا صالحًا.
                </p>
              )}
            </AdminField>

            {source && <SourcePreview source={source} poster={previewPoster} />}
            {source?.kind === "file" && probe && <FileWeightNotice probe={probe} />}

            <div className="mt-3">
              <ImageUploadField
                label="صورة الغلاف (اختياري)"
                value={draft.poster_url}
                onChange={(url) => set("poster_url", url)}
              />
              <p className="mt-1 text-[11px] text-neutral-500">
                {source?.thumbnail
                  ? "تُستخرج الصورة تلقائيًا من المنصة — املأ هذا الحقل فقط إن أردت غلافًا مختلفًا."
                  : "هذه المنصة لا توفّر صورة غلاف. بدون غلاف ستُستخدم صورة الأسطورة."}
              </p>
            </div>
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
            <AdminFieldEn label="Video URL (any platform or direct file)">
              <AdminInput
                dir="ltr"
                value={draft.source_url_en}
                onChange={(e) => set("source_url_en", e.target.value)}
                placeholder="https://..."
              />
              {draft.source_url_en.trim() && !sourceEn && (
                <p className="mt-1 text-xs font-semibold text-red-400">
                  This is not a valid URL.
                </p>
              )}
            </AdminFieldEn>

            {sourceEn && <SourcePreview source={sourceEn} poster={previewPosterEn} />}

            {sourceEn && (
              <div className="mt-3">
                <ImageUploadField
                  label="Cover image (optional)"
                  value={draft.poster_url_en}
                  onChange={(url) => set("poster_url_en", url)}
                />
              </div>
            )}
          </div>

          {/* ---------------------------------------------------------------
              Rights declaration.

              Recording the basis per film is what makes it possible to answer
              a rights holder, a payment processor or a platform review about
              one specific film rather than about the archive in general.

              The switch changes no permission and unlocks nothing — it writes
              down a claim, and the fields below say what the claim rests on.
              --------------------------------------------------------------- */}
          <div
            className={`rounded-2xl border p-4 transition-colors duration-300 ${
              draft.license_cleared
                ? "border-emerald-400/30 bg-emerald-500/[0.06]"
                : "border-amber-400/25 bg-amber-500/[0.05]"
            }`}
          >
            <p className="mb-1 text-xs font-bold text-neutral-200">حقوق النشر والترخيص</p>
            <p className="mb-3 text-[11px] leading-relaxed text-neutral-400">
              فعّل هذا المفتاح إذا كان لديك ترخيص بيع/عرض تجاري لهذا الفيلم، أو كان
              الفيلم ملكية عامة. هذا إقرار منك يُحفظ مع الفيلم في السجل — لا يفتح
              محتوى ولا يغيّر أي صلاحية.
            </p>

            <ToggleSwitch
              label="لديّ ترخيص تجاري لهذا الفيلم أو أنه ملكية عامة"
              checked={draft.license_cleared}
              onChange={(checked) => set("license_cleared", checked)}
            />

            {draft.license_cleared && (
              <div className="mt-4 space-y-3">
                <AdminField label="أساس الحق">
                  <AdminSelect
                    value={draft.license_type}
                    onChange={(e) =>
                      set("license_type", e.target.value as VideoDraft["license_type"])
                    }
                  >
                    <option value="">— اختر الأساس —</option>
                    {VIDEO_LICENSE_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {LICENSE_TYPE_LABELS[type]}
                      </option>
                    ))}
                  </AdminSelect>
                  {!draft.license_type && (
                    <p className="mt-1 text-xs font-semibold text-amber-400">
                      اختر الأساس قبل الحفظ — إقرار بلا أساس ليس سجلًا.
                    </p>
                  )}
                </AdminField>

                <AdminField label="صاحب الحق أو مرجع الترخيص">
                  <AdminInput
                    value={draft.license_source}
                    onChange={(e) => set("license_source", e.target.value)}
                    placeholder="اسم المالك، رقم الترخيص، رابط رخصة المشاع الإبداعي، أو الأرشيف المصدر"
                  />
                </AdminField>

                <AdminField label="ملاحظات (نطاق الترخيص، مدته، صيغة النسبة المطلوبة)">
                  <AdminInput
                    value={draft.license_note}
                    onChange={(e) => set("license_note", e.target.value)}
                    placeholder="اختياري"
                  />
                </AdminField>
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
