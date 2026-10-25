import { articleSectionSitemap } from "../../blog/lib/sectionSitemap";
import { endangeredPath, endangeredIndexPath } from "../../blog/lib/knowledge";

/**
 * The Endangered Animals sitemap, at /endangered/sitemap.xml —
 * `blog_articles` rows with content_kind='endangered'. Serialization is
 * shared; see lib/sectionSitemap.ts.
 */

/**
 * Regenerated at most hourly: crawlers fetch sitemaps far more often than
 * articles are published. Literal, per Next 16 static segment-config analysis.
 */
export const revalidate = 3600;

export function GET(): Promise<Response> {
  return articleSectionSitemap({
    kind: "endangered",
    indexPath: endangeredIndexPath,
    articlePath: endangeredPath,
  });
}
