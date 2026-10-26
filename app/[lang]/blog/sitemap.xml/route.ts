import { articlePath, blogBasePath, getPublishedTagSlugs } from "../lib/blog";
import { articleSectionSitemap } from "../lib/sectionSitemap";
import { localizedPath } from "@/lib/seo/site";
import { pairedEntries, type SitemapEntry } from "@/lib/seo/sitemapXml";
import { safeOr } from "@/lib/data/safe";

/**
 * The blog's own sitemap, at /blog/sitemap.xml.
 *
 * A hand-built Route Handler rather than app/sitemap.ts: the site already has
 * a root sitemap covering everything, Next allows only one `sitemap.ts` per
 * segment, and the blog is a separate corpus worth submitting to Search
 * Console on its own.
 *
 * The articles go through the shared `articleSectionSitemap`, which fixed this
 * file's worst bug. It used to pair Arabic to English **by array position** —
 * `english[i]` with `arabic[i]` — on the assumption that the generator always
 * writes both languages together in the same order. One article published in a
 * single language, or one re-publication that moved a row in the
 * `published_at` ordering, shifted every article after it and declared a
 * completely unrelated post as its translation. Pairing is by
 * `translation_group_id` now, which is what the column is for and what the
 * other corpora already used.
 *
 * Tag archives are appended here because no other section has them.
 */

/**
 * Regenerated at most hourly: crawlers fetch sitemaps far more often than
 * articles are published. Literal, per Next 16 static segment-config analysis.
 */
export const revalidate = 3600;

/**
 * Tag archive URLs, per language.
 *
 * A tag slug is one language-neutral ASCII identifier, so both trees use the
 * same slug — but they are still two distinct URLs, and a tag only *exists* in
 * a language once a published article in that language carries it
 * (blog/tag/[slug] answers 404 for an empty pairing). So each language's set
 * is enumerated separately, and a tag live in only one language is emitted
 * solo rather than pointing at a URL that would 404.
 */
async function tagEntries(): Promise<SitemapEntry[]> {
  // Tag archives are an extra, not the sitemap's point: unavailable, they are
  // simply left out this time.
  const [arabic, english] = await Promise.all([
    safeOr("tag sitemap ar", () => getPublishedTagSlugs("ar"), [] as string[]),
    safeOr("tag sitemap en", () => getPublishedTagSlugs("en"), [] as string[]),
  ]);
  const arSet = new Set(arabic);
  const enSet = new Set(english);

  return [...new Set([...arabic, ...english])].sort().flatMap((slug) =>
    pairedEntries(
      arSet.has(slug) ? { path: `/blog/tag/${slug}` } : null,
      enSet.has(slug) ? { path: localizedPath(`/blog/tag/${slug}`, "en") } : null,
      { changeFrequency: "weekly", priority: 0.6 }
    )
  );
}

export async function GET(): Promise<Response> {
  return articleSectionSitemap({
    // Explicit "article" kind: blog_articles also holds events, legends and
    // the two conservation corpora (content_kind discriminator), which live at
    // their own URLs with their own path helpers and their own sitemaps. They
    // must never be listed here under articlePath(), which would produce a URL
    // that 404s.
    kind: "article",
    indexPath: blogBasePath,
    articlePath,
    extraEntries: await tagEntries(),
  });
}
