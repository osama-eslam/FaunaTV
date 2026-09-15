/**
 * The two sitemap shapes every knowledge section reduces to.
 *
 * There are exactly two kinds of corpus on this site:
 *
 *   - **Article-shaped** (blog, events, legends, extinct, endangered) — rows of
 *     `blog_articles` discriminated by `content_kind`, one row per language,
 *     paired by `translation_group_id`.
 *   - **Entity-shaped** (animals, comparisons) — language-neutral fact rows
 *     with a translation table hanging off them, paired by the fact row's id.
 *
 * Seven route handlers used to spell one of those two algorithms out by hand,
 * along with their own XML escaping. They are now seven calls to the two
 * functions below, which means a pairing fix or a new sitemap extension lands
 * everywhere at once instead of in whichever section someone remembered.
 */

import {
  buildSitemap,
  groupByTranslation,
  pairedEntries,
  sharedPathEntries,
  sitemapResponse,
  type SitemapEntry,
} from "@/lib/seo/sitemapXml";
import { getAllPublished, type ContentKind, type Language } from "./blog";
import type { SitemapEntityRow } from "./knowledge";

/** What a corpus row contributes to its URL beyond the path itself. */
function articleRest(row: {
  updated_at: string;
  image: { loc: string; title: string | null; caption: string | null } | null;
}): Omit<SitemapEntry, "path" | "alternates"> {
  return {
    lastModified: row.updated_at,
    changeFrequency: "weekly",
    priority: 0.8,
    images: row.image ? [row.image] : undefined,
  };
}

/**
 * A section sitemap for one `content_kind` of `blog_articles`.
 *
 * Both languages of every article are emitted — the index pages too — each
 * with the full reciprocal hreflang set, and each carrying its featured image
 * as an `<image:image>` block.
 */
export async function articleSectionSitemap(options: {
  kind: ContentKind;
  indexPath: (language: Language) => string;
  articlePath: (language: Language, slug: string) => string;
  /** Extra URLs to append — only /blog has any (its tag archives). */
  extraEntries?: SitemapEntry[];
}): Promise<Response> {
  const [arabic, english] = await Promise.all([
    getAllPublished("ar", options.kind),
    getAllPublished("en", options.kind),
  ]);

  const entries: SitemapEntry[] = [
    // `indexPath("ar")` is the unprefixed path; sharedPathEntries derives the
    // /en form itself, so the index is declared once and emitted twice.
    ...sharedPathEntries(options.indexPath("ar"), {
      changeFrequency: options.kind === "article" ? "daily" : "weekly",
      priority: 0.9,
    }),
  ];

  for (const { ar, en } of groupByTranslation(arabic, english, (row) => row.translation_group_id)) {
    entries.push(
      ...pairedEntries(
        ar ? { path: options.articlePath("ar", ar.slug), rest: articleRest(ar) } : null,
        en ? { path: options.articlePath("en", en.slug), rest: articleRest(en) } : null
      )
    );
  }

  entries.push(...(options.extraEntries ?? []));

  return sitemapResponse(buildSitemap(entries));
}

/**
 * A section sitemap for a fact-row corpus (animals, comparisons).
 *
 * Unlike the version this replaced, the Arabic URL of a paired row is emitted
 * as a `<loc>` of its own rather than only as an alternate of the English one.
 */
export async function entitySectionSitemap(options: {
  indexPath: (language: Language) => string;
  entityPath: (language: Language, slug: string) => string;
  read: (language: Language) => Promise<SitemapEntityRow[]>;
}): Promise<Response> {
  const [arabic, english] = await Promise.all([options.read("ar"), options.read("en")]);

  const entries: SitemapEntry[] = [
    ...sharedPathEntries(options.indexPath("ar"), { changeFrequency: "weekly", priority: 0.9 }),
  ];

  for (const { ar, en } of groupByTranslation(arabic, english, (row) => row.id)) {
    entries.push(
      ...pairedEntries(
        ar ? { path: options.entityPath("ar", ar.slug), rest: articleRest(ar) } : null,
        en ? { path: options.entityPath("en", en.slug), rest: articleRest(en) } : null
      )
    );
  }

  return sitemapResponse(buildSitemap(entries));
}
