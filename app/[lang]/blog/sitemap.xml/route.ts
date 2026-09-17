import { articlePath, blogBasePath, getPublishedTagSlugs } from "../lib/blog";
import { articleSectionSitemap } from "../lib/sectionSitemap";
import { localizedPath } from "@/lib/seo/site";
import { pairedEntries, type SitemapEntry } from "@/lib/seo/sitemapXml";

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
 * Cached for an hour — the same window as the root sitemap. It was rebuilt on
 * every fetch, which took seconds and bought nothing: crawlers read a sitemap
 * a few times a day. The literal is required by Next 16's static analysis, and
 * the empty generateStaticParams lets this dynamic segment be cached at all
 * without querying the database during the build.
 */
export const revalidate = 3600;

export function generateStaticParams() {
  return [];
}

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
  const [arabic, english] = await Promise.all([
    getPublishedTagSlugs("ar"),
    getPublishedTagSlugs("en"),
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
