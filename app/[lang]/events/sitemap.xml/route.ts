import { articleSectionSitemap } from "../../blog/lib/sectionSitemap";
import { eventPath, eventsIndexPath } from "../../blog/lib/knowledge";

/**
 * The Events sitemap, at /events/sitemap.xml.
 *
 * Events are `blog_articles` rows with content_kind='event'. Everything about
 * how that becomes XML — pairing by translation_group_id, the reciprocal
 * hreflang set, percent-encoded Arabic slugs, the featured image — lives in
 * lib/sectionSitemap.ts and is shared with the other six section sitemaps.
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

export function GET(): Promise<Response> {
  return articleSectionSitemap({
    kind: "event",
    indexPath: eventsIndexPath,
    articlePath: eventPath,
  });
}
