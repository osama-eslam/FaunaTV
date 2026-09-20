/**
 * The one XML sitemap serializer for the whole site.
 *
 * Seven section sitemaps (/blog, /animals, /compare, /events, /legends,
 * /extinct, /endangered) each used to hand-roll their own escaping, their own
 * percent-encoding and their own hreflang block. Seven copies of the same
 * ~110 lines is how they drifted apart, and they had drifted in ways that cost
 * real indexing:
 *
 *   - /blog paired Arabic to English **by array position**, so any topic
 *     published in one language only — or simply published out of order —
 *     shifted every article after it and declared the wrong translation as its
 *     hreflang counterpart.
 *   - /animals and /compare emitted a `<loc>` for the English URL only. The
 *     Arabic URL of every paired row was referenced as an `<xhtml:link>` but
 *     never submitted as a URL of its own, which is exactly the
 *     non-reciprocity that makes Google drop an hreflang cluster — and Arabic
 *     is the site's default language.
 *   - None of them carried `<image:image>`, on a site whose entire subject is
 *     photography of animals.
 *
 * Everything here is pure: callers hand over already-resolved paths and this
 * module decides how a URL is escaped, encoded, paired and serialized. That is
 * deliberate — pairing correctness is the part that was getting re-invented.
 */

import {
  LANGS,
  SITE_URL,
  localizedPath,
  xDefaultUrl,
  type MetadataLang,
} from "@/lib/seo/site";

export type ChangeFrequency =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

/**
 * One image attached to a page, per Google's image-sitemap extension.
 *
 * `loc` is an absolute URL (Supabase storage, or an external media host).
 * `title` and `caption` are optional and omitted entirely when blank — an
 * empty `<image:title/>` is noise, not a signal.
 */
export interface SitemapImage {
  loc: string;
  title?: string | null;
  caption?: string | null;
}

export interface SitemapEntry {
  /** Site-relative path, already localized (`/en/blog/x`), unencoded. */
  path: string;
  lastModified?: string | Date | null;
  changeFrequency?: ChangeFrequency;
  priority?: number;
  /**
   * The full reciprocal hreflang set as site-relative paths, keyed by language.
   * Always include this entry's own language — a self-reference is required,
   * not optional, and its absence is what invalidates a cluster.
   */
  alternates?: Partial<Record<MetadataLang, string>>;
  images?: SitemapImage[];
}

/** The five characters that are not legal as-is in XML character data. */
export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Percent-encode each path segment while leaving the separators alone.
 *
 * Arabic slugs are stored as real Arabic characters, and a raw non-ASCII
 * `<loc>` is invalid in a sitemap. Encoding per segment keeps the `/`
 * structure intact. A query string, if the path carries one, is left alone
 * past the first `?` — its own separators (`=`, `&`) must survive, and the
 * XML escape above handles the `&`.
 */
export function encodePath(path: string): string {
  const [pathname, query] = splitQuery(path);
  const encoded = pathname
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return query ? `${encoded}?${query}` : encoded;
}

function splitQuery(path: string): [string, string | null] {
  const index = path.indexOf("?");
  return index === -1 ? [path, null] : [path.slice(0, index), path.slice(index + 1)];
}

/** Absolute, percent-encoded URL for a site-relative path. */
export function sitemapUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${encodePath(path)}`;
}

/**
 * An already-absolute media URL, made safe for an XML `<image:loc>`.
 *
 * Storage URLs usually arrive already percent-encoded, and running `encodeURI`
 * over one of those would turn every `%20` into `%2520`. So encode only when
 * the URL contains no percent escape at all and actually needs it.
 */
function encodeAbsoluteUrl(url: string): string {
  const trimmed = url.trim();
  if (/%[0-9A-Fa-f]{2}/.test(trimmed)) return trimmed;
  try {
    return encodeURI(trimmed);
  } catch {
    return trimmed;
  }
}

/**
 * An absolute media URL ready to sit inside an XML element: percent-encoded
 * where needed, then XML-escaped so a query string's `&` becomes `&amp;`.
 *
 * Exported for app/sitemap.ts. Next's built-in sitemap serializer writes every
 * value verbatim, so a hotlinked artwork URL like `…?resize=770&quality=80`
 * produced invalid XML ("EntityRef: expecting ';'") and Search Console
 * rejected the whole root sitemap.
 */
export function xmlMediaUrl(url: string): string {
  return escapeXml(encodeAbsoluteUrl(url));
}

/** ISO 8601 `lastmod`, or null for a value that is missing or unparseable. */
function isoDate(value: string | Date | null | undefined): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function imageXml(image: SitemapImage): string | null {
  const loc = image.loc?.trim();
  if (!loc) return null;
  const lines = [
    "    <image:image>",
    `      <image:loc>${escapeXml(encodeAbsoluteUrl(loc))}</image:loc>`,
  ];
  const title = image.title?.trim();
  if (title) lines.push(`      <image:title>${escapeXml(title)}</image:title>`);
  const caption = image.caption?.trim();
  if (caption) lines.push(`      <image:caption>${escapeXml(caption)}</image:caption>`);
  lines.push("    </image:image>");
  return lines.join("\n");
}

function entryXml(entry: SitemapEntry): string {
  const lines = ["  <url>", `    <loc>${escapeXml(sitemapUrl(entry.path))}</loc>`];

  const lastmod = isoDate(entry.lastModified);
  if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`);
  if (entry.changeFrequency) lines.push(`    <changefreq>${entry.changeFrequency}</changefreq>`);
  if (entry.priority !== undefined) lines.push(`    <priority>${entry.priority}</priority>`);

  // hreflang. Emitted in a fixed language order so the output of two identical
  // crawls is byte-identical. A single-language entry still gets its
  // self-reference plus an x-default pointing at itself, which is the correct
  // annotation for a page with no translation rather than a dangling
  // reference to a 404.
  //
  // x-default resolution is delegated to xDefaultUrl() rather than decided
  // here. It has to be: an x-default in a sitemap that disagrees with the one
  // in the page's own <head> is a conflict Google resolves by distrusting
  // both annotations, so the rule lives in exactly one function and all three
  // emitters call it. See lib/seo/site.ts for why English is the default.
  const alternates = entry.alternates;
  if (alternates) {
    for (const lang of LANGS) {
      const path = alternates[lang];
      if (!path) continue;
      lines.push(
        `    <xhtml:link rel="alternate" hreflang="${lang}" href="${escapeXml(sitemapUrl(path))}"/>`
      );
    }
    const xDefault = xDefaultUrl({ ar: alternates.ar, en: alternates.en });
    if (xDefault) {
      lines.push(
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(sitemapUrl(xDefault))}"/>`
      );
    }
  }

  for (const image of entry.images ?? []) {
    const xml = imageXml(image);
    if (xml) lines.push(xml);
  }

  lines.push("  </url>");
  return lines.join("\n");
}

/**
 * Serialize entries into a `<urlset>`.
 *
 * The image namespace is declared only when at least one entry actually
 * carries an image — an unused namespace declaration on every sitemap is
 * harmless but misleading, and its presence is a useful signal when eyeballing
 * the output that the image data really made it through.
 *
 * Duplicate `<loc>`s are collapsed, keeping the first occurrence. A repeated
 * URL in one sitemap is not an error a crawler reports; it just quietly halves
 * the meaning of the file's URL count, so it is better prevented here than
 * guarded against in seven callers.
 */
export function buildSitemap(entries: SitemapEntry[]): string {
  const seen = new Set<string>();
  const unique: SitemapEntry[] = [];
  for (const entry of entries) {
    const url = sitemapUrl(entry.path);
    if (seen.has(url)) continue;
    seen.add(url);
    unique.push(entry);
  }

  const hasImages = unique.some((entry) => entry.images?.some((image) => image.loc?.trim()));
  const namespaces = [
    'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    'xmlns:xhtml="http://www.w3.org/1999/xhtml"',
    ...(hasImages ? ['xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'] : []),
  ].join("\n        ");

  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    `<urlset ${namespaces}>\n` +
    unique.map(entryXml).join("\n") +
    "\n</urlset>\n"
  );
}

/**
 * The HTTP response every section sitemap returns.
 *
 * The routes render dynamically (`revalidate = 0`) so an article published
 * minutes ago is in the file, but they used to also send `no-store`, which
 * meant every single crawler fetch of every section sitemap ran its Supabase
 * queries again. A shared CDN cache with `stale-while-revalidate` keeps the
 * freshness — the first fetch after an hour still re-renders — while a crawl
 * that walks all seven sitemaps in one pass no longer multiplies into dozens
 * of database round-trips.
 */
export function sitemapResponse(xml: string): Response {
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      "X-Robots-Tag": "noindex",
    },
  });
}

/* -------------------------------------------------------------------------- */
/* Pairing                                                                     */
/* -------------------------------------------------------------------------- */

/**
 * A page whose Arabic and English forms share one path (section indexes,
 * category hubs, legal notices): one entry per language, each carrying the
 * complete reciprocal set.
 */
export function sharedPathEntries(
  path: string,
  rest: Omit<SitemapEntry, "path" | "alternates"> = {}
): SitemapEntry[] {
  const alternates: Partial<Record<MetadataLang, string>> = {
    ar: localizedPath(path, "ar"),
    en: localizedPath(path, "en"),
  };
  return LANGS.map((lang) => ({ path: localizedPath(path, lang), alternates, ...rest }));
}

/**
 * A page whose two languages have genuinely different slugs (articles,
 * animals, comparisons): **both** sides are emitted, each pointing back at the
 * other through the same shared set.
 *
 * "Both sides" is the fix. The previous /animals and /compare sitemaps listed
 * the English URL and mentioned the Arabic one only as an alternate, so the
 * Arabic half of the corpus — the default language — was never submitted.
 */
export function pairedEntries(
  ar: { path: string; rest?: Omit<SitemapEntry, "path" | "alternates"> } | null,
  en: { path: string; rest?: Omit<SitemapEntry, "path" | "alternates"> } | null,
  shared: Omit<SitemapEntry, "path" | "alternates"> = {}
): SitemapEntry[] {
  const alternates: Partial<Record<MetadataLang, string>> = {};
  if (ar) alternates.ar = ar.path;
  if (en) alternates.en = en.path;

  const entries: SitemapEntry[] = [];
  if (ar) entries.push({ path: ar.path, alternates, ...shared, ...ar.rest });
  if (en) entries.push({ path: en.path, alternates, ...shared, ...en.rest });
  return entries;
}

/**
 * Group rows from both languages by the key that genuinely identifies "the
 * same page in the other language" — `translation_group_id` for the blog
 * corpora, the shared fact-row `id` for animals and comparisons.
 *
 * Insertion order follows the Arabic list and then any English-only rows, so
 * the emitted sitemap is stable between crawls instead of reshuffling
 * whenever the database returns rows in a different order.
 */
export function groupByTranslation<T>(
  arRows: readonly T[],
  enRows: readonly T[],
  keyOf: (row: T) => string
): Array<{ ar: T | null; en: T | null }> {
  const groups = new Map<string, { ar: T | null; en: T | null }>();
  for (const row of arRows) {
    const key = keyOf(row);
    groups.set(key, { ar: row, en: groups.get(key)?.en ?? null });
  }
  for (const row of enRows) {
    const key = keyOf(row);
    const existing = groups.get(key);
    if (existing) existing.en = row;
    else groups.set(key, { ar: null, en: row });
  }
  return [...groups.values()];
}
