"use client";

import { useMemo, useState } from "react";
import { useCategories } from "@/lib/useCategories";
import {
  type LegendInsert,
  type LegendRow,
  type LegendStats,
  type LegendVideoRow,
  type StoryChapterRow,
  type WorldInsert,
  type WorldRow,
} from "@/lib/supabase";
import { BRAND_ACCENT } from "@/lib/constants";
import {
  useUnsavedWarning,
  type AdminCollection,
} from "@/lib/useAdminCollection";
import { useAiLocalize, type LocalizeField } from "@/lib/useAiLocalize";
import {
  getLocalizationStatus,
  sumLocalizationCounts,
} from "@/lib/localizationStatus";
import type { useLegendWorldLinks } from "@/lib/useLegendWorldLinks";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import ImageUploadField from "./ImageUploadField";
import WorldMultiSelect from "./WorldMultiSelect";
import {
  AdminField,
  AdminFieldEn,
  AdminInput,
  AdminPremiumTag,
  AdminSelect,
  AdminTextarea,
  AiGenerateButton,
  DangerButton,
  EmptyState,
  GhostButton,
  GlassPanel,
  GoldButton,
  IncompleteBadge,
  LoadErrorState,
  LoadingRows,
  LocalizationBadge,
  LocalizationProgressBar,
  TierChip,
  ToggleSwitch,
} from "./fields";

/** Arabic/English field pairs that define a legend's localization completeness. */
function legendLocalizationPairs(row: LegendRow) {
  return [
    [row.name, row.name_en],
    [row.title, row.title_en],
    [row.sub_category, row.sub_category_en],
    [row.quote, row.quote_en],
    [row.badge, row.badge_en],
    [row.desc_text, row.desc_text_en],
    [row.stats, row.stats_en],
  ] as const;
}

/** What a legend is still missing before it counts as publish-ready: a story chapter and a video. */
function legendMissingParts(
  legendId: string,
  chapters: StoryChapterRow[],
  videos: LegendVideoRow[]
): string[] {
  const missing: string[] = [];
  if (!chapters.some((c) => c.legend_id === legendId)) missing.push("فصل روائي");
  if (!videos.some((v) => v.legend_id === legendId)) missing.push("فيديو");
  return missing;
}

type LegendDraft = {
  slug: string;
  name: string;
  title: string;
  category: LegendInsert["category"];
  sub_category: string;
  world_ids: string[];
  quote: string;
  badge: string;
  desc_text: string;
  card_image_url: string;
  backdrop_image_url: string;
  statsText: string;
  is_featured: boolean;
  is_premium: boolean;
  name_en: string;
  title_en: string;
  sub_category_en: string;
  quote_en: string;
  badge_en: string;
  desc_text_en: string;
  statsTextEn: string;
};

const emptyDraft: LegendDraft = {
  slug: "",
  name: "",
  title: "",
  category: "predators",
  sub_category: "",
  world_ids: [],
  quote: "",
  badge: "",
  desc_text: "",
  card_image_url: "",
  backdrop_image_url: "",
  statsText: "{}",
  is_featured: true,
  // New legends are free unless the editor says otherwise. Defaulting to
  // premium would silently paywall content on the next upload.
  is_premium: false,
  name_en: "",
  title_en: "",
  sub_category_en: "",
  quote_en: "",
  badge_en: "",
  desc_text_en: "",
  statsTextEn: "{}",
};

/**
 * Fallback labels for the four categories that predate `content_categories`.
 *
 * The dropdown and the row list read the database through `useCategories()`
 * now. This map only fills the gap between mount and first response, and
 * covers a category whose row has been deleted out from under an existing
 * legend. Do not add to it when adding a section — that is the admin panel's
 * job, not this file's.
 */
const CATEGORY_LABELS: Record<string, string> = {
  predators: "المفترسون",
  battles: "المعارك",
  survival: "الصمود",
  ocean: "المحيطات",
};

/** Arabic label for a slug, preferring the database row over the fallback. */
function labelFor(categories: { slug: string; nameAr: string }[], slug: string): string {
  return categories.find((c) => c.slug === slug)?.nameAr ?? CATEGORY_LABELS[slug] ?? slug;
}

function draftFromRow(row: LegendRow, worldIds: string[]): LegendDraft {
  return {
    slug: row.slug,
    name: row.name,
    title: row.title,
    category: row.category,
    sub_category: row.sub_category ?? "",
    world_ids: worldIds,
    quote: row.quote ?? "",
    badge: row.badge ?? "",
    desc_text: row.desc_text ?? "",
    card_image_url: row.card_image_url,
    backdrop_image_url: row.backdrop_image_url ?? "",
    statsText: JSON.stringify(row.stats ?? {}, null, 2),
    is_featured: row.is_featured,
    is_premium: row.is_premium,
    name_en: row.name_en ?? "",
    title_en: row.title_en ?? "",
    sub_category_en: row.sub_category_en ?? "",
    quote_en: row.quote_en ?? "",
    badge_en: row.badge_en ?? "",
    desc_text_en: row.desc_text_en ?? "",
    statsTextEn: JSON.stringify(row.stats_en ?? {}, null, 2),
  };
}

export default function LegendsTab({
  collection,
  worlds,
  legendWorldLinks,
  chapters,
  videos,
}: {
  collection: AdminCollection<LegendRow, LegendInsert>;
  worlds: AdminCollection<WorldRow, WorldInsert>;
  legendWorldLinks: ReturnType<typeof useLegendWorldLinks>;
  chapters: StoryChapterRow[];
  videos: LegendVideoRow[];
}) {
  const { rows, loading, loadError, load, create, update, remove } = collection;
  // Sections, from the database rather than a constant — so a category added
  // in Supabase appears here without a deploy.
  const { categories } = useCategories();
  const selectableCategories = categories.filter((c) => c.isActive !== false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<LegendDraft>(emptyDraft);
  const [dirty, setDirty] = useState(false);
  const [statsError, setStatsError] = useState(false);
  const [statsErrorEn, setStatsErrorEn] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<LegendRow | null>(null);
  const [saving, setSaving] = useState(false);
  /**
   * Which tier the list is showing. Purely a view filter — it never touches
   * what is saved, and the counts are drawn from the unfiltered rows so
   * switching to a tier with nothing in it still reports an honest zero
   * rather than hiding the chip.
   */
  const [tierFilter, setTierFilter] = useState<"all" | "premium" | "free">("all");
  const { generate: generateLocalization, loading: localizing } = useAiLocalize();

  useUnsavedWarning(dirty);

  const set = <K extends keyof LegendDraft>(key: K, value: LegendDraft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setDirty(true);
    if (key === "statsText") setStatsError(false);
    if (key === "statsTextEn") setStatsErrorEn(false);
  };

  const parseStats = (text: string): LegendStats | null => {
    try {
      const parsed: unknown = JSON.parse(text || "{}");
      if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed))
        return null;
      return Object.fromEntries(
        Object.entries(parsed as Record<string, unknown>).map(([k, v]) => [
          k,
          String(v),
        ])
      );
    } catch {
      return null;
    }
  };

  const parsedStats = useMemo(() => parseStats(draft.statsText), [draft.statsText]);
  const parsedStatsEn = useMemo(
    () => parseStats(draft.statsTextEn),
    [draft.statsTextEn]
  );

  const localizationProgress = useMemo(
    () => sumLocalizationCounts(rows.map(legendLocalizationPairs)),
    [rows]
  );
  const draftLocalizationStatus = useMemo(
    () =>
      getLocalizationStatus([
        [draft.name, draft.name_en],
        [draft.title, draft.title_en],
        [draft.sub_category, draft.sub_category_en],
        [draft.quote, draft.quote_en],
        [draft.badge, draft.badge_en],
        [draft.desc_text, draft.desc_text_en],
        [parsedStats, parsedStatsEn],
      ] as const),
    [
      draft.name,
      draft.name_en,
      draft.title,
      draft.title_en,
      draft.sub_category,
      draft.sub_category_en,
      draft.quote,
      draft.quote_en,
      draft.badge,
      draft.badge_en,
      draft.desc_text,
      draft.desc_text_en,
      parsedStats,
      parsedStatsEn,
    ]
  );

  const generateByAi = async () => {
    const texts: LocalizeField[] = (
      [
        ["name", draft.name],
        ["title", draft.title],
        ["sub_category", draft.sub_category],
        ["quote", draft.quote],
        ["badge", draft.badge],
        ["desc_text", draft.desc_text],
      ] as const
    )
      .filter(([, value]) => value.trim())
      .map(([key, value]) => ({ key, value }));
    const pairs: LocalizeField[] = parsedStats
      ? Object.entries(parsedStats).map(([key, value]) => ({ key, value }))
      : [];
    if (texts.length === 0 && pairs.length === 0) return;

    const result = await generateLocalization({ texts, pairs });
    if (!result) return;

    setDraft((d) => ({
      ...d,
      name_en: result.texts.name ?? d.name_en,
      title_en: result.texts.title ?? d.title_en,
      sub_category_en: result.texts.sub_category ?? d.sub_category_en,
      quote_en: result.texts.quote ?? d.quote_en,
      badge_en: result.texts.badge ?? d.badge_en,
      desc_text_en: result.texts.desc_text ?? d.desc_text_en,
      statsTextEn:
        Object.keys(result.pairs).length > 0
          ? JSON.stringify(result.pairs, null, 2)
          : d.statsTextEn,
    }));
    setDirty(true);
    setStatsErrorEn(false);
  };

  const canSave =
    draft.slug.trim() &&
    draft.name.trim() &&
    draft.title.trim() &&
    draft.card_image_url.trim();

  const save = async () => {
    if (!canSave || saving || localizing) return;
    if (parsedStats === null) {
      setStatsError(true);
      return;
    }
    if (parsedStatsEn === null) {
      setStatsErrorEn(true);
      return;
    }
    setSaving(true);
    const values: LegendInsert = {
      slug: draft.slug.trim(),
      name: draft.name.trim(),
      title: draft.title.trim(),
      category: draft.category,
      sub_category: draft.sub_category.trim() || null,
      quote: draft.quote.trim() || null,
      badge: draft.badge.trim() || null,
      desc_text: draft.desc_text.trim() || null,
      card_image_url: draft.card_image_url.trim(),
      backdrop_image_url: draft.backdrop_image_url.trim() || null,
      accent_color: BRAND_ACCENT,
      stats: parsedStats,
      is_featured: draft.is_featured,
      is_premium: draft.is_premium,
      name_en: draft.name_en.trim() || null,
      title_en: draft.title_en.trim() || null,
      sub_category_en: draft.sub_category_en.trim() || null,
      quote_en: draft.quote_en.trim() || null,
      badge_en: draft.badge_en.trim() || null,
      desc_text_en: draft.desc_text_en.trim() || null,
      stats_en: Object.keys(parsedStatsEn).length > 0 ? parsedStatsEn : null,
    };

    let legendId: string | null = editingId;
    let ok: boolean;
    if (editingId) {
      ok = await update(editingId, values);
    } else {
      const created = await create(values);
      ok = created !== null;
      legendId = created?.id ?? null;
    }
    if (ok && legendId) {
      ok = await legendWorldLinks.replaceForLegend(legendId, draft.world_ids);
    }

    setSaving(false);
    if (ok) {
      setDirty(false);
      if (!editingId) setDraft(emptyDraft);
    }
  };

  const startEdit = (row: LegendRow) => {
    setEditingId(row.id);
    setDraft(
      draftFromRow(
        row,
        legendWorldLinks.rows
          .filter((link) => link.legend_id === row.id)
          .map((link) => link.world_id)
      )
    );
    setDirty(false);
    setStatsError(false);
    setStatsErrorEn(false);
  };

  /**
   * Counted over every row, not the filtered view, so the chips keep reading
   * as a summary of the whole collection while one of them is active.
   */
  const tierCounts = useMemo(
    () => ({
      all: rows.length,
      premium: rows.filter((row) => row.is_premium).length,
      free: rows.filter((row) => !row.is_premium).length,
    }),
    [rows]
  );

  const visibleRows = useMemo(() => {
    if (tierFilter === "premium") return rows.filter((row) => row.is_premium);
    if (tierFilter === "free") return rows.filter((row) => !row.is_premium);
    return rows;
  }, [rows, tierFilter]);

  const startCreate = () => {
    setEditingId(null);
    setDraft(emptyDraft);
    setDirty(false);
    setStatsError(false);
    setStatsErrorEn(false);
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
            الأساطير المسجلة
          </h3>
          <GoldButton onClick={startCreate}>+ أسطورة جديدة</GoldButton>
        </div>
        {/* Tier filter. Premium content is otherwise indistinguishable from
            free in this list — `is_premium` lives on the edit form, so the
            only way to audit which items are actually paywalled was to open
            them one at a time. */}
        <div className="mt-4 flex flex-wrap gap-2">
          <TierChip
            label="الكل"
            count={tierCounts.all}
            active={tierFilter === "all"}
            onClick={() => setTierFilter("all")}
          />
          <TierChip
            label="مميز"
            count={tierCounts.premium}
            active={tierFilter === "premium"}
            onClick={() => setTierFilter("premium")}
            tone="gold"
          />
          <TierChip
            label="مجاني"
            count={tierCounts.free}
            active={tierFilter === "free"}
            onClick={() => setTierFilter("free")}
          />
        </div>

        <div className="mt-5 space-y-3">
          {loading ? (
            <LoadingRows />
          ) : loadError ? (
            <LoadErrorState message={loadError} onRetry={() => void load()} />
          ) : rows.length === 0 ? (
            <EmptyState message="لا توجد أساطير بعد. أنشئ أول أسطورة من النموذج المجاور." />
          ) : visibleRows.length === 0 ? (
            <EmptyState
              message={
                tierFilter === "premium"
                  ? "لا يوجد محتوى مميز بعد. فعّل «محتوى مميز» على أي أسطورة لتظهر هنا."
                  : "كل المحتوى مميز حاليًا — لا توجد أساطير مجانية."
              }
            />
          ) : (
            visibleRows.map((row) => (
              <div
                key={row.id}
                className={`flex items-center gap-4 rounded-2xl border p-3 transition-colors duration-300 ${
                  editingId === row.id
                    ? "border-accent-gold/50 bg-accent-gold/5"
                    : row.is_premium
                      ? // Tinted, but well short of the editing state above —
                        // this marks a tier, it does not mean "selected".
                        "border-accent-gold/25 bg-accent-gold/[0.04] hover:border-accent-gold/45"
                      : "border-white/10 bg-white/[0.03] hover:border-white/20"
                }`}
              >
                <span
                  className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/10 bg-black/40"
                  aria-hidden="true"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={row.card_image_url}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-foreground">
                    {row.name}
                  </p>
                  <p className="truncate text-xs text-neutral-500">
                    {labelFor(categories, row.category)} · {row.slug}
                  </p>
                </div>
                {row.is_premium && <AdminPremiumTag />}
                <IncompleteBadge
                  missing={legendMissingParts(row.id, chapters, videos)}
                />
                <LocalizationBadge
                  status={getLocalizationStatus(legendLocalizationPairs(row))}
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

      {/* Editor + live preview */}
      <GlassPanel>
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-heading text-lg font-black text-foreground">
            {editingId ? "تعديل الأسطورة" : "إنشاء أسطورة جديدة"}
            {dirty && (
              <span className="mr-2 text-xs font-semibold text-amber-400">
                • تغييرات غير محفوظة
              </span>
            )}
          </h3>
          <LocalizationBadge status={draftLocalizationStatus} />
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <AdminField label="القسم">
            <AdminSelect
              value={draft.category}
              onChange={(e) => {
                const slug = e.target.value;
                set("category", slug as LegendInsert["category"]);
                // Mirror the database trigger so the form shows the truth
                // before saving rather than after. Only ever turns the flag
                // ON: moving an item into a premium section marks it premium,
                // moving it out leaves an editor's explicit choice alone.
                const picked = selectableCategories.find((c) => c.slug === slug);
                if (picked?.isPremiumByDefault) set("is_premium", true);
              }}
            >
              {selectableCategories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.nameAr} ({c.slug}){c.isPremiumByDefault ? " — بريميوم" : ""}
                </option>
              ))}
              {/* A legend filed under a retired section keeps showing it,
                  rather than silently snapping to the first active option
                  the moment someone opens the form. */}
              {draft.category &&
                !selectableCategories.some((c) => c.slug === draft.category) && (
                  <option value={draft.category}>
                    {labelFor(categories, draft.category)} ({draft.category}) — غير مفعّل
                  </option>
                )}
            </AdminSelect>
          </AdminField>
          <AdminField label="المعرف (Slug)">
            <AdminInput
              dir="ltr"
              value={draft.slug}
              onChange={(e) => set("slug", e.target.value)}
              placeholder="scarface"
            />
          </AdminField>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-violet-400/20 bg-violet-500/5 p-4">
          <div>
            <p className="text-sm font-bold text-foreground">
              الترجمة إلى الإنجليزية بالذكاء الاصطناعي
            </p>
            <p className="mt-1 text-xs text-neutral-400">
              {localizing
                ? "جارٍ توليد الترجمة الإنجليزية..."
                : "اكتب الحقول العربية ثم اضغط الزر لتوليد نظيرها الإنجليزي السينمائي، ثم عدّله كما تشاء."}
            </p>
          </div>
          <AiGenerateButton
            loading={localizing}
            onClick={() => void generateByAi()}
            className="shrink-0"
          />
        </div>

        <div className="mt-4 space-y-4">
          <div className="grid gap-2 sm:grid-cols-2">
            <AdminField label="الاسم">
              <AdminInput
                value={draft.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="Scarface"
              />
            </AdminField>
            <AdminFieldEn label="Name">
              <AdminInput
                dir="ltr"
                value={draft.name_en}
                onChange={(e) => set("name_en", e.target.value)}
              />
            </AdminFieldEn>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <AdminField label="العنوان الرئيسي">
              <AdminInput
                value={draft.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="ملك ماساي مارا بلا منازع"
              />
            </AdminField>
            <AdminFieldEn label="Title">
              <AdminInput
                dir="ltr"
                value={draft.title_en}
                onChange={(e) => set("title_en", e.target.value)}
              />
            </AdminFieldEn>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <AdminField label="الشارة (Badge)">
              <AdminInput
                value={draft.badge}
                onChange={(e) => set("badge", e.target.value)}
                placeholder="🏅 THE UNDISPUTED KING"
              />
            </AdminField>
            <AdminFieldEn label="Badge">
              <AdminInput
                dir="ltr"
                value={draft.badge_en}
                onChange={(e) => set("badge_en", e.target.value)}
              />
            </AdminFieldEn>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <AdminField label="التصنيف الفرعي (اختياري)">
              <AdminInput
                value={draft.sub_category}
                onChange={(e) => set("sub_category", e.target.value)}
                placeholder="الأسود"
              />
            </AdminField>
            <AdminFieldEn label="Sub-category">
              <AdminInput
                dir="ltr"
                value={draft.sub_category_en}
                onChange={(e) => set("sub_category_en", e.target.value)}
              />
            </AdminFieldEn>
          </div>
          <WorldMultiSelect
            worlds={worlds}
            value={draft.world_ids}
            onChange={(ids) => set("world_ids", ids)}
          />
          <ToggleSwitch
            label="عرض الأسطورة في تبويب 'الكل' الرئيسي للقسم"
            checked={draft.is_featured}
            onChange={(checked) => set("is_featured", checked)}
          />
          {/* Premium gate. This flag only marks the legend as paid content —
              access itself is decided server-side by has_legend_access(), so
              flipping it here can never by itself unlock or leak anything.
              Wired exactly like is_featured above, which is what keeps the
              Create and Edit forms identical with no extra branch. */}
          <ToggleSwitch
            label="محتوى مميز — يتطلب اشتراكًا أو شراءً لعرض الفصول والفيديوهات"
            checked={draft.is_premium}
            onChange={(checked) => set("is_premium", checked)}
          />
          <div className="grid gap-2 sm:grid-cols-2">
            <AdminField label="الاقتباس السينمائي">
              <AdminTextarea
                value={draft.quote}
                onChange={(e) => set("quote", e.target.value)}
                className="min-h-16"
              />
            </AdminField>
            <AdminFieldEn label="Cinematic quote">
              <AdminTextarea
                dir="ltr"
                value={draft.quote_en}
                onChange={(e) => set("quote_en", e.target.value)}
                className="min-h-16"
              />
            </AdminFieldEn>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <AdminField label="الوصف">
              <AdminTextarea
                value={draft.desc_text}
                onChange={(e) => set("desc_text", e.target.value)}
              />
            </AdminField>
            <AdminFieldEn label="Description">
              <AdminTextarea
                dir="ltr"
                value={draft.desc_text_en}
                onChange={(e) => set("desc_text_en", e.target.value)}
              />
            </AdminFieldEn>
          </div>
          <ImageUploadField
            label="صورة البطاقة (PNG)"
            value={draft.card_image_url}
            onChange={(url) => set("card_image_url", url)}
          />
          <ImageUploadField
            label="صورة الخلفية (اختياري)"
            value={draft.backdrop_image_url}
            onChange={(url) => set("backdrop_image_url", url)}
          />
          <div className="grid gap-2 sm:grid-cols-2">
            <AdminField label="الإحصائيات (JSON)">
              <AdminTextarea
                dir="ltr"
                value={draft.statsText}
                onChange={(e) => set("statsText", e.target.value)}
                className={`min-h-20 font-mono text-xs ${statsError ? "border-red-500/60" : ""}`}
                placeholder='{"سنوات الهيمنة": "14"}'
              />
              {statsError && (
                <p className="mt-1 text-xs font-semibold text-red-400">
                  صيغة JSON غير صحيحة — يجب أن تكون كائنًا مثل {"{"}&quot;المفتاح&quot;:
                  &quot;القيمة&quot;{"}"}.
                </p>
              )}
            </AdminField>
            <AdminFieldEn label="Stats (JSON)">
              <AdminTextarea
                dir="ltr"
                value={draft.statsTextEn}
                onChange={(e) => set("statsTextEn", e.target.value)}
                className={`min-h-20 font-mono text-xs ${statsErrorEn ? "border-red-500/60" : ""}`}
                placeholder='{"Years of dominance": "14"}'
              />
              {statsErrorEn && (
                <p className="mt-1 text-xs font-semibold text-red-400">
                  Invalid JSON — must be an object like {"{"}&quot;Key&quot;:
                  &quot;Value&quot;{"}"}.
                </p>
              )}
            </AdminFieldEn>
          </div>
        </div>

        {/* Live preview */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-background/80 p-5">
          <p className="mb-3 text-xs font-bold text-neutral-500">معاينة حية</p>
          <div
            className="rounded-2xl border p-5 transition-colors duration-300"
            style={{ borderColor: `${BRAND_ACCENT}66` }}
          >
            <div className="flex items-center justify-between gap-3">
              {draft.badge && (
                <span
                  dir="ltr"
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-heading text-[11px] font-bold text-neutral-200"
                >
                  {draft.badge}
                </span>
              )}
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-neutral-400">
                {labelFor(categories, draft.category)}
              </span>
            </div>
            {draft.card_image_url && (
              <div className="relative mx-auto mt-4 h-36 overflow-hidden rounded-xl border border-white/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={draft.card_image_url}
                  alt="معاينة البطاقة"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <h4 className="mt-4 font-heading text-xl font-black text-foreground">
              {draft.name || "اسم الأسطورة"}
            </h4>
            <p
              className="mt-1 text-sm font-semibold"
              style={{ color: BRAND_ACCENT }}
            >
              {draft.title || "العنوان الرئيسي"}
            </p>
            {draft.quote && (
              <blockquote
                className="mt-3 border-s-2 border-white/15 ps-3 text-sm leading-relaxed italic"
                style={{ color: BRAND_ACCENT }}
              >
                &laquo;{draft.quote}&raquo;
              </blockquote>
            )}
            {draft.desc_text && (
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                {draft.desc_text}
              </p>
            )}
            {parsedStats && Object.keys(parsedStats).length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {Object.entries(parsedStats).map(([key, val]) => (
                  <span
                    key={key}
                    className="rounded-full bg-white/5 px-3 py-1 text-xs text-neutral-300"
                  >
                    {key}: <b style={{ color: BRAND_ACCENT }}>{val}</b>
                  </span>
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
            {saving ? "جارٍ الحفظ..." : editingId ? "حفظ التعديلات" : "إنشاء الأسطورة"}
          </GoldButton>
        </div>
      </GlassPanel>

      <ConfirmDialog
        open={deleteTarget !== null}
        title="حذف الأسطورة"
        message={`سيتم حذف "${deleteTarget?.name ?? ""}" نهائيًا مع تعذر التراجع. هل أنت متأكد؟`}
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
