/** Central SEO constants — single source of truth for the site's public URL and bilingual brand copy. */

function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  if (!url && process.env.NODE_ENV === "production") {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL environment variable is required in production. " +
        "This URL is used for canonical tags, OG images, sitemaps, and structured data."
    );
  }
  return url ?? "http://localhost:3000";
}

export const SITE_URL = getSiteUrl();

export const SITE_NAME = {
  ar: "فاونا تيفي",
  en: "FaunaTV",
} as const;

export const SITE_DESCRIPTION = {
  ar: "فاونا تيفي: منصة سينمائية توثّق القصص الحقيقية الكاملة لأعظم الأساطير البرية في العالم.",
  en: "FaunaTV: a cinematic archive documenting the complete, true stories of the world's greatest wild legends.",
} as const;

export const SITE_KEYWORDS = {
  ar: [
    "أساطير برية",
    "وثائقيات حيوانات",
    "قصص حيوانات مفترسة",
    "أسود إفريقيا",
    "ماساي مارا",
    "الحياة البرية",
    "وثائقي حيوانات",
    "فاونا تيفي",
  ],
  en: [
    "wildlife documentaries",
    "FaunaTV",
    "African predators",
    "Maasai Mara",
    "lion documentaries",
    "wildlife archive",
    "nature storytelling",
  ],
} as const;

/**
 * Best-effort locale signal for server-rendered metadata: this app's actual
 * language toggle is entirely client-side (localStorage, see lib/i18n), so a
 * server request has no reliable way to know a returning visitor's in-app
 * choice. Accept-Language is the closest available signal and is what every
 * crawler/social-preview bot sends — default stays Arabic, matching the
 * site's own hardcoded default (<html lang="ar"> in app/layout.tsx).
 */
export function resolveMetadataLocale(acceptLanguage: string | null): "ar" | "en" {
  if (!acceptLanguage) return "ar";
  return /^\s*en\b/i.test(acceptLanguage) ? "en" : "ar";
}
