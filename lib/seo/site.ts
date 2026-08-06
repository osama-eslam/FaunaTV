/** Central SEO constants — single source of truth for the site's public URL and bilingual brand copy. */

function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  if (!url && process.env.NODE_ENV === "production") {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL environment variable is required in production. " +
        "This URL is used for canonical tags, OG images, sitemaps, and structured data."
    );
  }
  return (url ?? "http://localhost:3000").replace(/\/+$/, "");
}

export const SITE_URL = getSiteUrl();

export const SITE_NAME = {
  ar: "فاونا تيفي",
  en: "FaunaTV",
} as const;

export const SITE_TAGLINE = {
  ar: "أرشيف الأساطير البرية",
  en: "Wildlife Documentary Archive",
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

export type MetadataLang = "ar" | "en";

export const LANGS: readonly MetadataLang[] = ["ar", "en"];

/** The site's default language — the one served from unprefixed URLs. */
export const DEFAULT_LANG: MetadataLang = "ar";

/**
 * Arabic is served from the unprefixed URL and English from /en.
 *
 * Arabic stays unprefixed deliberately: it is the site's default, and it is
 * what the sitemap, every canonical tag, and every link already shared points
 * at — moving it would invalidate all of them. English gets a real URL of its
 * own because that is the only way a social scraper can know which language a
 * shared link refers to. A scraper runs no JavaScript and carries none of the
 * reader's localStorage, so a language kept only in browser storage is
 * invisible to it and the preview always falls back to the default.
 */
export function localizedPath(path: string, lang: MetadataLang): string {
  if (lang !== "en") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

/** Absolute URL for a site-relative path — used by canonicals, OG tags and JSON-LD. */
export function absoluteUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/** Absolute URL of `path` as served in `lang`. */
export function localizedUrl(path: string, lang: MetadataLang): string {
  return absoluteUrl(localizedPath(path, lang));
}

/**
 * hreflang set for a page, so a crawler that finds one language can reach the
 * other. x-default points at Arabic, matching the unprefixed canonical.
 *
 * Absolute URLs, not paths: Google requires fully-qualified hrefs in hreflang
 * annotations, and a relative value there is silently ignored.
 */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ar: localizedUrl(path, "ar"),
    en: localizedUrl(path, "en"),
    "x-default": localizedUrl(path, "ar"),
  };
}

/** Narrows a raw [lang] route segment; anything unexpected falls back to Arabic. */
export function resolveRouteLang(param: string | undefined): MetadataLang {
  return param === "en" ? "en" : "ar";
}

/** Open Graph locale codes — WhatsApp, Facebook and Telegram read these. */
export const OG_LOCALE = { ar: "ar_AR", en: "en_US" } as const;

/** The `og:locale:alternate` value for a page — the language it is *not* in. */
export const OG_LOCALE_ALTERNATE = { ar: OG_LOCALE.en, en: OG_LOCALE.ar } as const;

/**
 * Google truncates a search snippet around 150–160 characters, and a
 * description cut mid-word reads as broken. Trim to the last whole word inside
 * the budget instead, and only add an ellipsis when something was actually
 * dropped. Also collapses the newlines and runs of whitespace that come out of
 * editor-entered body copy, which would otherwise land verbatim in a meta tag.
 */
export function clampDescription(text: string, max = 160): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= max) return normalized;
  const cut = normalized.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

/**
 * First non-empty candidate, falling back to the site description — a page
 * that reaches `generateMetadata` with every content field blank would
 * otherwise emit no meta description at all.
 */
export function describe(lang: MetadataLang, ...candidates: (string | null | undefined)[]): string {
  for (const candidate of candidates) {
    const text = candidate?.trim();
    if (text) return clampDescription(text);
  }
  return clampDescription(SITE_DESCRIPTION[lang]);
}
