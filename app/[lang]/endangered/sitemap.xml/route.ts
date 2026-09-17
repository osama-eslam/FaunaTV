import { articleSectionSitemap } from "../../blog/lib/sectionSitemap";
import { endangeredPath, endangeredIndexPath } from "../../blog/lib/knowledge";

/**
 * The Endangered Animals sitemap, at /endangered/sitemap.xml —
 * `blog_articles` rows with content_kind='endangered'. Serialization is
 * shared; see lib/sectionSitemap.ts.
 */

/** Read on every request — literal, per Next 16 static segment-config analysis. */
export const revalidate = 0;

export function GET(): Promise<Response> {
  return articleSectionSitemap({
    kind: "endangered",
    indexPath: endangeredIndexPath,
    articlePath: endangeredPath,
  });
}
