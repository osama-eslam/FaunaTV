import { entitySectionSitemap } from "../../blog/lib/sectionSitemap";
import {
  animalPath,
  animalsIndexPath,
  getAllPublishedAnimalSlugs,
} from "../../blog/lib/knowledge";

/**
 * The Animals sitemap, at /animals/sitemap.xml.
 *
 * An animal is one language-neutral fact row with a translation per language,
 * so the two languages are paired by the fact row's id — never by slug, which
 * they do not share, and never by position, which is not stable.
 *
 * This file previously emitted a `<loc>` for the English URL of a paired
 * animal and mentioned the Arabic one only as an `<xhtml:link>`, which left
 * the entire Arabic half of the corpus — the site's default language —
 * unsubmitted. `entitySectionSitemap` emits both sides.
 */

/**
 * Regenerated at most hourly: crawlers fetch sitemaps far more often than
 * articles are published. Literal, per Next 16 static segment-config analysis.
 */
export const revalidate = 3600;

export function GET(): Promise<Response> {
  return entitySectionSitemap({
    indexPath: animalsIndexPath,
    entityPath: animalPath,
    read: getAllPublishedAnimalSlugs,
  });
}
