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
    kind: "legend",
    indexPath: legendsIndexPath,
    articlePath: legendPath,
  });
}
