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

/**
 * The site's own description of itself — the sentence that ends up in a search
 * snippet, in an OG preview card, and quoted back by an AI answer engine when
 * someone asks "what is FaunaTV?".
 *
 * Rewritten to describe what the platform ACTUALLY holds. The previous text
 * ("a cinematic archive documenting … wild legends") described one of seven
 * sections, and the keyword list narrowed it further to lions in the Maasai
 * Mara. Both are real parts of the site, but a site that also publishes a
 * species encyclopedia, head-to-head comparisons, endangered and extinct
 * species files, documented wildlife events and long-form articles was
 * declaring roughly a seventh of itself — which is why it was being
 * summarised as a narrow niche archive.
 *
 * Both languages now state the bilingual fact outright. That is not a keyword
 * play: it is the single most-missed fact about this site, and prose is where
 * an answer engine reads it.
 */
export const SITE_DESCRIPTION = {
  ar: "فاونا تيفي منصة ثنائية اللغة (عربي/إنجليزي) للحياة البرية: موسوعة للحيوانات والأنواع، وأفلام وثائقية، وسير حيوانات بعينها عُرفت بالاسم، ومقارنات بين الأنواع، وملفات للحيوانات المهددة بالانقراض والمنقرضة، ومقالات موثّقة بمصادرها.",
  en: "FaunaTV is a bilingual (English/Arabic) wildlife platform: an animal and species encyclopedia, wildlife documentaries, biographies of individual named animals, species comparisons, endangered and extinct species files, and sourced long-form articles.",
} as const;

/**
 * A one-line form of the above, for places with a hard character budget — the
 * `<meta name="description">` floor in `describe()`, and the llms.txt header.
 * Kept under 160 characters in both languages so it is never truncated.
 */
export const SITE_SHORT_DESCRIPTION = {
  ar: "منصة ثنائية اللغة للحياة البرية: موسوعة حيوانات وأنواع، أفلام وثائقية، أساطير برية، مقارنات، وأنواع مهددة ومنقرضة.",
  en: "A bilingual wildlife platform: animal and species encyclopedia, documentaries, wildlife legends, comparisons, and endangered and extinct species.",
} as const;

/**
 * Topic terms for `<meta name="keywords">`.
 *
 * Google has ignored this tag since 2009, so its only real readers are Bing,
 * Yandex and text-extracting AI pipelines — which is precisely why it should
 * be an honest topical summary rather than a ranking attempt. Every term below
 * names a section or a subject the site genuinely publishes, and the list is
 * kept short on purpose: a forty-term list reads as stuffing to the consumers
 * that still parse it at all.
 *
 * The English list previously named one park and one species. It now describes
 * the platform's real breadth, which is the whole point of the exercise.
 */
export const SITE_KEYWORDS = {
  ar: [
    "فاونا تيفي",
    "الحياة البرية",
    "أفلام وثائقية عن الحيوانات",
    "معلومات عن الحيوانات",
    "موسوعة الحيوانات",
    "حيوانات مفترسة",
    "أساطير برية",
    "حيوانات مهددة بالانقراض",
    "حيوانات منقرضة",
    "مقارنة بين الحيوانات",
  ],
  en: [
    "FaunaTV",
    "wildlife",
    "wildlife documentaries",
    "animal documentaries",
    "animal encyclopedia",
    "animal facts",
    "predators",
    "wildlife legends",
    "endangered species",
    "extinct animals",
    "animal comparisons",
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
 * Which URL `x-default` points at, given the language versions that exist.
 *
 * ---------------------------------------------------------------------------
 * WHY ENGLISH, AND WHY THIS DOES NOT COST ARABIC ANYTHING
 * ---------------------------------------------------------------------------
 * `x-default` does not mean "the main version" and it does not mean "the
 * canonical". It answers exactly one question: which URL should be served to a
 * user whose language matches NONE of the declared alternates. On this site
 * that bucket is everyone who is not an Arabic or an English speaker — a
 * French, Spanish, German, Indonesian or Hindi speaker — and it previously
 * sent every one of them to a right-to-left Arabic page.
 *
 * English is the correct answer for that bucket, and choosing it is
 * *strictly* additive:
 *
 *   - `hreflang="ar"` still points at the Arabic URL, so an Arabic-language
 *     query still resolves to the Arabic page. Arabic targeting is untouched.
 *   - `<link rel="canonical">` is unchanged: the Arabic page still claims the
 *     unprefixed URL and the English page still claims /en.
 *   - The only traffic that moves is traffic that could not read the page it
 *     was being sent to.
 *
 * When no English translation exists the Arabic URL is the fallback, because
 * the alternative is pointing `x-default` at a page that does not exist. That
 * is the "do not create fake alternate relationships" rule applied to the
 * default itself.
 *
 * Changed here and in exactly two other places — `app/sitemap.ts` and
 * `lib/seo/sitemapXml.ts` — because an `x-default` in a sitemap that
 * disagrees with the one in the page's `<head>` is a conflict Google resolves
 * by distrusting both.
 */
export function xDefaultUrl(urls: { ar?: string; en?: string }): string | undefined {
  return urls.en ?? urls.ar;
}

/**
 * hreflang set for a page that exists in both languages at the same path —
 * home, section indexes, category hubs, legends, worlds, legal notices.
 *
 * Absolute URLs, not paths: Google requires fully-qualified hrefs in hreflang
 * annotations, and a relative value there is silently ignored.
 */
export function languageAlternates(path: string): Record<string, string> {
  const ar = localizedUrl(path, "ar");
  const en = localizedUrl(path, "en");
  return { ar, en, "x-default": xDefaultUrl({ ar, en })! };
}

/**
 * hreflang set for a page whose two languages live at genuinely different
 * slugs — every article, animal, comparison and tag archive.
 *
 * Pass only the URLs that really resolve. A language with no translation is
 * left out of the set entirely rather than pointed at a 404, and `x-default`
 * then falls back to whichever side does exist.
 *
 * This replaces the same six lines copied into all seven detail routes, where
 * each one also hard-coded `x-default` to Arabic.
 */
export function pairAlternates(urls: { ar?: string; en?: string }): Record<string, string> {
  const languages: Record<string, string> = {};
  if (urls.ar) languages.ar = urls.ar;
  if (urls.en) languages.en = urls.en;
  const fallback = xDefaultUrl(urls);
  if (fallback) languages["x-default"] = fallback;
  return languages;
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

/** One image for an OG/Twitter card, with the alt text a crawler reads for it. */
export interface SocialImage {
  url: string;
  alt?: string | null;
}

/**
 * The fallback preview image for a page that names none of its own.
 *
 * `app/opengraph-image.jpg` and `app/twitter-image.jpg` are picked up by the
 * Next.js file convention and served at these paths — but ONLY onto pages
 * that do not declare an `openGraph`/`twitter` object of their own, because
 * the merge is shallow (see the note below). Every public page here declares
 * one, so in practice the convention reached none of them: the home page, the
 * listings, the legal documents and the about/contact pages were all shared
 * on WhatsApp, Facebook and X with no preview image at all.
 *
 * Naming the file explicitly is what puts it back. A page with real artwork
 * of its own — a legend, an article, an animal — still overrides it.
 */
export const DEFAULT_SOCIAL_IMAGE: SocialImage = {
  url: `${SITE_URL}/opengraph-image.jpg`,
  alt: null,
};

/**
 * The same image in the shape Next's `openGraph.images` / `twitter.images`
 * take, for the pages that build their metadata object inline rather than
 * through the two helpers below. The dimensions are the file's own (1200x630)
 * and are worth stating: a scraper that is told them can lay the card out
 * before it has finished downloading the picture.
 */
export const SOCIAL_IMAGES = [
  { url: DEFAULT_SOCIAL_IMAGE.url, width: 1200, height: 630 },
];

/**
 * The Open Graph block for any page, with the four fields that are NOT
 * optional for a bilingual site and were missing from most of the site.
 *
 * ---------------------------------------------------------------------------
 * THE BUG THIS EXISTS TO FIX
 * ---------------------------------------------------------------------------
 * Next.js merges metadata between segments **shallowly**: a page that exports
 * an `openGraph` object REPLACES the layout's entirely rather than merging
 * field by field (see the "Overwriting fields" section of
 * node_modules/next/dist/docs/01-app/03-api-reference/04-functions/generate-metadata.md).
 *
 * All seven detail routes — animals, blog, compare, events, legends, extinct,
 * endangered, i.e. the large majority of the site's URLs — set `openGraph`
 * without `locale`, `alternateLocale` or `siteName`. So every article and
 * every animal page on the site silently dropped the root layout's
 * `og:locale`, which is the language signal a social scraper and several AI
 * crawlers read, and dropped `og:site_name`, which is a brand signal.
 *
 * Routing every page through this helper is what makes that structurally
 * impossible to reintroduce: the language fields are not the caller's to
 * forget.
 */
export function openGraphFor(options: {
  lang: MetadataLang;
  title: string;
  description: string;
  /** Absolute URL of this page as served in `lang`. */
  url: string;
  type?: "website" | "article";
  images?: SocialImage[] | null;
  publishedTime?: string | null;
  modifiedTime?: string | null;
}) {
  const named = (options.images ?? []).filter((image) => Boolean(image?.url));
  const images = named.length ? named : [DEFAULT_SOCIAL_IMAGE];

  return {
    title: options.title,
    description: options.description,
    url: options.url,
    siteName: SITE_NAME[options.lang],
    type: options.type ?? "website",
    locale: OG_LOCALE[options.lang],
    alternateLocale: OG_LOCALE_ALTERNATE[options.lang],
    ...(images.length
      ? { images: images.map((image) => ({ url: image.url, alt: image.alt ?? undefined })) }
      : {}),
    ...(options.publishedTime ? { publishedTime: options.publishedTime } : {}),
    ...(options.modifiedTime ? { modifiedTime: options.modifiedTime } : {}),
  };
}

/**
 * The Twitter/X card for any page.
 *
 * `images` carried no `alt` anywhere on the site before this. X renders that
 * alt text for screen-reader users and it is the only description of the
 * picture a crawler that cannot see it ever receives.
 */
export function twitterFor(options: {
  title: string;
  description: string;
  images?: SocialImage[] | null;
}) {
  const named = (options.images ?? []).filter((image) => Boolean(image?.url));
  const images = named.length ? named : [DEFAULT_SOCIAL_IMAGE];

  return {
    card: "summary_large_image" as const,
    title: options.title,
    description: options.description,
    ...(images.length
      ? { images: images.map((image) => ({ url: image.url, alt: image.alt ?? undefined })) }
      : {}),
  };
}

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
  // The short form, not SITE_DESCRIPTION: the full one is deliberately longer
  // than a snippet budget and would arrive here already truncated mid-clause.
  return clampDescription(SITE_SHORT_DESCRIPTION[lang]);
}
