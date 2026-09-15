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

/**
 * Percent-encode each path segment while leaving the separators alone.
 *
 * Arabic slugs are real Arabic characters in the database, and `&` is legal in
 * a slug but not in XML character data. Encoding per segment keeps the `/`
 * structure intact while making the result safe for a sitemap `<loc>`, a
 * `<link rel="canonical">` and a JSON-LD `url` alike.
 */
export function encodePathSegments(path: string): string {
  // A query string is split off first. `listingPath()` produces paths like
  // `/animals?group=birds&page=2`, and running the segment encoder over one of
  // those would turn the `?` into %3F and the `&` into %26 — a single literal
  // path segment rather than a URL with parameters. Everything after the first
  // `?` is already URL-safe (URLSearchParams wrote it), so it is passed
  // through untouched.
  const queryAt = path.indexOf("?");
  const pathname = queryAt === -1 ? path : path.slice(0, queryAt);
  const query = queryAt === -1 ? "" : path.slice(queryAt);

  const encoded = pathname
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");

  return encoded + query;
}

/**
 * The one function that decides what a page's canonical URL is.
 *
 * Everything indexable must go through here rather than building its own
 * absolute URL, because the host is the single thing that must never vary. The
 * knowledge corpora (blog, animals, comparisons, events, legends) each store a
 * `canonical_url` column written by the generator, and those values were
 * hard-coded to `https://www.faunatv.com` while NEXT_PUBLIC_SITE_URL — and so
 * every other canonical, every hreflang and the root sitemap — is the apex
 * `https://faunatv.com`. Serving both tells Google the same page has two
 * canonical hosts, which is how a corpus stops being indexed rather than how
 * it ranks. Those columns are now informational only; the page computes its
 * canonical from its own path helper and this function.
 */
export function canonicalUrl(path: string): string {
  return absoluteUrl(encodePathSegments(path));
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

/** `?page=` is one-based; anything unreadable falls back to the first page. */
export function readPageParam(raw: string | string[] | undefined): number {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

/** A single `?key=value` from a search-params bag, ignoring repeats. */
export function readStringParam(raw: string | string[] | undefined): string | undefined {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return value && value.trim() ? value : undefined;
}

/**
 * A listing URL that includes the query parameters which genuinely change what
 * the page shows — used for the canonical and the hreflang set, never for
 * links.
 *
 * This exists because every listing on the site (/blog, /animals, /compare,
 * /events, /legends, /blog/tag/x) previously emitted the *same* canonical for
 * page 1, page 2 and every filtered view. That is the single most common way a
 * site earns "Duplicate, Google chose different canonical" in Search Console:
 * page 2 is not a duplicate of page 1, so Google rejects the canonical it was
 * given, picks its own, and reports the disagreement. Google's own guidance for
 * paginated sequences is a self-referencing canonical on each page, which is
 * what passing `page` here produces.
 *
 * Undefined and empty values are dropped, so page 1 of an unfiltered listing
 * still yields the bare path — the clean URL stays canonical for the entry
 * point, and only genuinely distinct views get a distinct canonical.
 *
 * Keys are emitted in the order given rather than sorted, so `?group=x&page=2`
 * is stable across renders and cannot produce two canonicals for one view.
 */
export function listingPath(
  path: string,
  query: Record<string, string | number | undefined> = {}
): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === "") continue;
    params.set(key, String(value));
  }
  const qs = params.toString();
  return qs ? `${path}?${qs}` : path;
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
