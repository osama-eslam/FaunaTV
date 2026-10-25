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
 * Regenerated at most hourly: crawlers fetch sitemaps far more often than
 * articles are published. Literal, per Next 16 static segment-config analysis.
 */
export const revalidate = 3600;

export function GET(): Promise<Response> {
  return articleSectionSitemap({
    kind: "event",
    indexPath: eventsIndexPath,
    articlePath: eventPath,
  });
}
