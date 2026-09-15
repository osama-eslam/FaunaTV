import { articleSectionSitemap } from "../../blog/lib/sectionSitemap";
import { extinctPath, extinctIndexPath } from "../../blog/lib/knowledge";

/**
 * The Extinct Animals sitemap, at /extinct/sitemap.xml — `blog_articles` rows
 * with content_kind='extinct'. Serialization is shared; see
 * lib/sectionSitemap.ts.
 */

/** Read on every request — literal, per Next 16 static segment-config analysis. */
export const revalidate = 0;

export function GET(): Promise<Response> {
  return articleSectionSitemap({
    kind: "extinct",
    indexPath: extinctIndexPath,
    articlePath: extinctPath,
  });
}
