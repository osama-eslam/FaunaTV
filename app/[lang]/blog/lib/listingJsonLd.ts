/**
 * `CollectionPage` markup for the five listings backed by `blog_articles` —
 * /blog, /events, /legends, /extinct and /endangered.
 *
 * They render the same card from the same query with a different
 * `content_kind`, so they get their structured data from one place too. The
 * generic shape (nodes, ids, pagination positions) lives in
 * lib/seo/structuredData.ts; this only maps a `PostSummary` onto it.
 */

import { collectionPageGraph, type Crumb } from "@/lib/seo/structuredData";
import { clampDescription, listingPath, type MetadataLang } from "@/lib/seo/site";
import { postPath, PAGE_SIZE, type PostSummary } from "./blog";

export function postListingGraph(options: {
  lang: MetadataLang;
  /** The listing's unlocalized base path, e.g. "/events". */
  basePath: string;
  page: number;
  title: string;
  lede: string;
  posts: PostSummary[];
  /** Overrides the default Home → <title> trail (the blog's tag archives). */
  trail?: Crumb[];
}): Record<string, unknown> {
  return collectionPageGraph({
    lang: options.lang,
    // Page 1 keeps the bare path, matching the canonical this same view
    // declares — see listingPath() in lib/seo/site.ts.
    path: listingPath(options.basePath, {
      page: options.page > 1 ? options.page : undefined,
    }),
    name: options.title,
    description: clampDescription(options.lede),
    trail: options.trail ?? [{ name: options.title }],
    startPosition: (options.page - 1) * PAGE_SIZE + 1,
    items: options.posts.map((post) => ({
      name: post.title,
      // The same helper the card links with, so the ItemList URL and the
      // anchor on the page can never point at different places.
      path: postPath(options.lang, post.content_kind, post.slug),
      image: post.media?.public_url,
    })),
  });
}
