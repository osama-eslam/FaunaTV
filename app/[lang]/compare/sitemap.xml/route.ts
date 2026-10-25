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
 * Regenerated at most hourly: crawlers fetch sitemaps far more often than
 * articles are published. Literal, per Next 16 static segment-config analysis.
 */
export const revalidate = 3600;

export function GET(): Promise<Response> {
  return entitySectionSitemap({
    indexPath: compareIndexPath,
    entityPath: comparePath,
    read: getAllPublishedComparisonSlugs,
  });
}
