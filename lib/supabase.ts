import type { SupabaseClient } from "@supabase/supabase-js";
import { createBrowserClient } from "@supabase/ssr";
import { timeoutFetch } from "@/lib/data/timeoutFetch";

/* ------------------------------------------------------------------ */
/* Row types — mirror the EXISTING database schema (do not modify DB) */
/* ------------------------------------------------------------------ */

/**
 * A category slug.
 *
 * Was a closed union of four literals until categories became rows in
 * `content_categories` (supabase/migrations/20260812_content_categories.sql).
 * It is a plain string now because the set is no longer knowable at compile
 * time — that is the entire point of the change: a new section is an INSERT,
 * not a redeploy.
 *
 * The alias is kept rather than replaced with bare `string` so the ten call
 * sites that pass one still say what they mean, and so a future narrowing
 * (say, a generated union from the database) has one place to land.
 */
export type LegendCategory = string;

/**
 * Legacy fallback list.
 *
 * The admin dropdown and the homepage read `content_categories` through
 * lib/categories.ts now. This survives only as the offline default in that
 * module's failure path — do not add to it when adding a section.
 */
export const LEGEND_CATEGORIES: LegendCategory[] = [
  "predators",
  "survival",
  "ocean",
];

/** One row of `content_categories`. See lib/categories.ts for the app-facing shape. */
export type ContentCategoryRow = {
  id: string;
  name_ar: string;
  name_en: string;
  description_ar: string | null;
  description_en: string | null;
  default_is_premium: boolean;
  is_active: boolean;
  sort_order: number;
  theme_tint: string | null;
};

export type LegendStats = Record<string, string>;

export type LegendRow = {
  id: string;
  slug: string;
  name: string;
  title: string;
  category: LegendCategory;
  sub_category: string | null;
  quote: string | null;
  badge: string | null;
  desc_text: string | null;
  card_image_url: string;
  backdrop_image_url: string | null;
  accent_color: string;
  stats: LegendStats;
  is_featured: boolean;
  /**
   * Premium content. The legends row itself stays publicly readable — the
   * card, badge, title and locked state all need it — but the chapters,
   * videos and timeline are gated behind an entitlement by RLS. See
   * supabase/migrations/20260808_premium_entitlements_and_payments.sql.
   */
  is_premium: boolean;
  created_at: string;
  /** AI-generated English localization — sits beside the Arabic fields, never overwrites them. */
  name_en: string | null;
  title_en: string | null;
  sub_category_en: string | null;
  quote_en: string | null;
  badge_en: string | null;
  desc_text_en: string | null;
  stats_en: LegendStats | null;
};

export type LegendInsert = Omit<LegendRow, "id" | "created_at">;

/** An optional, explicit doorway grouping ("World") a legend can opt into. */
export type WorldRow = {
  id: string;
  name: string;
  cover_image_url: string | null;
  created_at: string;
  /** AI-generated English localization — sits beside the Arabic field, never overwrites it. */
  name_en: string | null;
};

export type WorldInsert = Omit<WorldRow, "id" | "created_at">;

/** One row of the `legend_worlds` many-to-many join table — composite PK, no surrogate id. */
export type LegendWorldLink = {
  legend_id: string;
  world_id: string;
};

export type VideoChapter = {
  /** Timestamp in "mm:ss" or "hh:mm:ss" form. */
  time: string;
  label: string;
};

/**
 * Stored shape of the `chapters` jsonb column. The column has no sibling
 * `duration` column in the existing schema (which must not be modified), so
 * the video duration is persisted inside this JSON envelope. Legacy rows that
 * stored a bare chapter array are still readable via `normalizeChapters`.
 */
export type VideoChaptersData = {
  duration: string | null;
  items: VideoChapter[];
};

export function normalizeChapters(
  value: VideoChaptersData | VideoChapter[] | null | undefined
): VideoChaptersData {
  if (!value) return { duration: null, items: [] };
  if (Array.isArray(value)) return { duration: null, items: value };
  return { duration: value.duration ?? null, items: value.items ?? [] };
}

export type VideoType = "وثائقي" | "معركة" | "صيد" | "قصة" | "مقطع";

export const VIDEO_TYPES: VideoType[] = [
  "وثائقي",
  "معركة",
  "صيد",
  "قصة",
  "مقطع",
];

/**
 * What an editor asserts about a film's rights before it is published.
 *
 * Free text in the database (see the migration) so an unanticipated basis
 * needs no schema change; this union is the set the admin panel offers.
 */
export type VideoLicenseType =
  | "owned"
  | "licensed"
  | "public_domain"
  | "creative_commons"
  | "permission"
  | "fair_use";

export const VIDEO_LICENSE_TYPES: VideoLicenseType[] = [
  "owned",
  "licensed",
  "public_domain",
  "creative_commons",
  "permission",
  "fair_use",
];

export type LegendVideoRow = {
  id: string;
  legend_id: string | null;
  title: string;
  video_type: VideoType;
  /**
   * The film's source URL — any platform, or a direct media file.
   *
   * This is the field the app reads. `youtube_url`/`youtube_id` below are the
   * pre-multi-platform columns, still written for YouTube rows and still
   * nullable-for-everything-else; see lib/videoSource.ts and the migration.
   */
  source_url: string | null;
  source_url_en: string | null;
  /**
   * Poster override, for the providers whose thumbnail cannot be derived from
   * the URL alone (Vimeo, Facebook, a direct .mp4). Null means "derive it, or
   * fall back to the legend's artwork".
   */
  poster_url: string | null;
  poster_url_en: string | null;
  youtube_url: string | null;
  youtube_id: string | null;
  chapters: VideoChaptersData | VideoChapter[];
  display_order: number;
  created_at: string;
  /** AI-generated English localization — sits beside the Arabic field, never overwrites it. */
  title_en: string | null;
  /**
   * Manually-provided English documentary cut — never AI-translated (a URL/ID
   * isn't text). Stays null until an editor supplies the English video.
   * Shares the Arabic `chapters` envelope for now (see migration notes).
   */
  youtube_url_en: string | null;
  youtube_id_en: string | null;
  /**
   * The editor's assertion that this film is licensed for commercial use or is
   * public domain. Records a claim for the archive's own rights record — it
   * grants nothing and gates nothing.
   */
  license_cleared: boolean;
  license_type: VideoLicenseType | string | null;
  /** Rights holder, licence reference, CC deed URL, or source archive. */
  license_source: string | null;
  license_note: string | null;
  /**
   * Spoken-audio language of the film. `'en'` drives the "English audio only"
   * notice, shown in both site languages.
   *
   * Null means unspecified, and is rendered as no claim at all rather than as
   * "Arabic": asserting an Arabic track that does not exist is the specific
   * failure this column exists to prevent, and every row predating it is null.
   */
  audio_lang: "ar" | "en" | "both" | null;
};

export type LegendVideoInsert = Omit<LegendVideoRow, "id" | "created_at">;

export type StoryChapterRow = {
  id: string;
  legend_id: string | null;
  chapter_number: number;
  title: string;
  content: string;
  quote: string | null;
  image_url: string | null;
  display_order: number;
  title_en: string | null;
  content_en: string | null;
  quote_en: string | null;
};

export type StoryChapterInsert = Omit<StoryChapterRow, "id">;

export type TimelineRow = {
  id: string;
  legend_id: string | null;
  year: string;
  title: string;
  description: string;
  badge: string | null;
  display_order: number;
  title_en: string | null;
  description_en: string | null;
  badge_en: string | null;
};

export type TimelineInsert = Omit<TimelineRow, "id">;

export type AdminTableName =
  | "legends"
  | "legend_videos"
  | "story_chapters"
  | "legend_timelines"
  | "worlds";

/* ------------------------------------------------------------------ */
/* Singleton client                                                    */
/* ------------------------------------------------------------------ */

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY environment variables."
  );
}

// Browser client, session stored in cookies (not just localStorage) — this is
// what makes the session readable server-side (proxy.ts, server components)
// for real route protection, not just a client-side redirect after mount.
// Client-only: importing this from server code (route handlers, sitemap,
// etc.) that never touches `.auth.*` still works for plain `.from()`/`.rpc()`
// calls, but anything needing the real session belongs in
// lib/supabase/server.ts instead.
//
// Server-side reads through this client (categories, category listings, the
// ocean aggregate) get the shared timeout so an unreachable project fails fast
// instead of stalling a render; the browser keeps its native fetch.
export const supabase: SupabaseClient = createBrowserClient(
  supabaseUrl,
  supabaseAnonKey,
  typeof window === "undefined" ? { global: { fetch: timeoutFetch } } : undefined
);

/* ------------------------------------------------------------------ */
/* Storage upload helper                                               */
/* ------------------------------------------------------------------ */

/**
 * The storage bucket holding every image on the site.
 *
 * The name is pre-rebrand and stays that way deliberately. This was
 * "faunatv-media" from the FaunaTV rename (2a98294) until it was found that no
 * such bucket had ever been created — the rename moved the constant and left
 * storage behind, so every upload since had failed with "Bucket not found".
 *
 * Renaming the bucket to match the app was the other option and is the wrong
 * one: every legend row stores a fully-qualified public URL containing this
 * segment, so a rename breaks all of them at once. The name is data, not
 * branding, and no user ever sees it.
 */
export const MEDIA_BUCKET = "wild-legends-media";

const ALLOWED_IMAGE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/avif",
];

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export type UploadResult = {
  success: boolean;
  publicUrl: string | null;
  path: string | null;
  error: string | null;
};

/**
 * Uploads an image into the MEDIA_BUCKET bucket and returns its public URL.
 * Validates type and size before touching the network.
 */
export async function uploadLegendMedia(file: File): Promise<UploadResult> {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      success: false,
      publicUrl: null,
      path: null,
      error: "نوع الملف غير مدعوم. المسموح: PNG, JPEG, WebP, AVIF.",
    };
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return {
      success: false,
      publicUrl: null,
      path: null,
      error: "حجم الملف يتجاوز الحد الأقصى (5MB).",
    };
  }

  const extension = file.name.includes(".")
    ? file.name.slice(file.name.lastIndexOf(".") + 1).toLowerCase()
    : "png";
  const path = `${Date.now()}-${crypto.randomUUID()}.${extension}`;

  try {
    const { error } = await supabase.storage
      .from(MEDIA_BUCKET)
      .upload(path, file, { contentType: file.type, upsert: false });

    if (error) {
      return { success: false, publicUrl: null, path: null, error: error.message };
    }

    const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path);
    return { success: true, publicUrl: data.publicUrl, path, error: null };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "فشل رفع الملف لسبب غير معروف.";
    return { success: false, publicUrl: null, path: null, error: message };
  }
}

/** True when a URL already lives in our own storage bucket or /public — no need to import it. */
export function isOwnMediaUrl(url: string): boolean {
  return url.startsWith("/") || url.startsWith(supabaseUrl ?? "");
}

/**
 * Fetches an externally-linked image server-side (via /api/import-image) and
 * re-uploads it into MEDIA_BUCKET, returning the same shape as
 * `uploadLegendMedia` so a pasted URL ends up as a first-class stored asset,
 * identical to a direct file upload.
 */
export async function importImageFromUrl(url: string): Promise<UploadResult> {
  try {
    const res = await fetch("/api/import-image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    const data: { publicUrl?: string; error?: string } = await res.json();
    if (!res.ok || !data.publicUrl) {
      return {
        success: false,
        publicUrl: null,
        path: null,
        error: data.error ?? "فشل استيراد الصورة.",
      };
    }
    return { success: true, publicUrl: data.publicUrl, path: null, error: null };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "تعذّر الاتصال بخدمة استيراد الصور.";
    return { success: false, publicUrl: null, path: null, error: message };
  }
}
