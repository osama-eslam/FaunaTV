import { articleSectionSitemap } from "../../blog/lib/sectionSitemap";
import { legendPath, legendsIndexPath } from "../../blog/lib/knowledge";

/**
 * The Legends sitemap, at /legends/sitemap.xml — `blog_articles` rows with
 * content_kind='legend'. Serialization is shared; see lib/sectionSitemap.ts.
 *
 * Note this is the knowledge project's /legends corpus, not the archive's
 * /legend/<slug> video pages. Those are in the root sitemap.
 */

/**
 * Regenerated at most hourly: crawlers fetch sitemaps far more often than
 * articles are published. Literal, per Next 16 static segment-config analysis.
 */
export const revalidate = 3600;

export function GET(): Promise<Response> {
  return articleSectionSitemap({
    kind: "legend",
    indexPath: legendsIndexPath,
    articlePath: legendPath,
  });
}
