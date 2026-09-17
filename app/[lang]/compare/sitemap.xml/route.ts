import { entitySectionSitemap } from "../../blog/lib/sectionSitemap";
import {
  comparePath,
  compareIndexPath,
  getAllPublishedComparisonSlugs,
} from "../../blog/lib/knowledge";

/**
 * The Comparisons sitemap, at /compare/sitemap.xml — the same entity shape as
 * /animals: fact rows paired across languages by id. Like /animals, this used
 * to submit the English URL only; both sides are now emitted.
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
  return entitySectionSitemap({
    indexPath: compareIndexPath,
    entityPath: comparePath,
    read: getAllPublishedComparisonSlugs,
  });
}
