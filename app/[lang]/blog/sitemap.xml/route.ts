import { absoluteUrl } from "@/lib/seo/site";
import { blog, BLOG_BASE_PATH } from "../lib/blog";

/**
 * The blog's own sitemap, at /blog/sitemap.xml.
 *
 * A hand-built Route Handler rather than app/sitemap.ts, for two reasons. The
 * site already has a root sitemap covering the archive (legends, worlds, legal
 * documents), and Next allows only one `sitemap.ts` per segment — and the blog
 * is a separate, CMS-owned corpus that grows on someone else's schedule, so it
 * is worth being able to submit it to Search Console on its own.
 *
 * The URLs are built from THIS site's origin rather than served from the SDK's
 * `getSitemapXml()`. That endpoint returns the CMS's idea of where the articles
 * live, which is only correct if the CMS project's site URL has been set to
 * this domain — and a sitemap that lists a different origin is worse than no
 * sitemap at all, because every URL in it is ignored as off-site. Worth
 * checking that the CMS project's site URL matches `NEXT_PUBLIC_SITE_URL`: the
 * canonical tag on each article comes from the CMS (`post.seo.canonicalUrl`),
 * and if the two origins disagree, the canonical wins and these URLs are
 * dropped as non-canonical duplicates.
 *
 * Only the unprefixed (Arabic-served) URL is listed per article. Unlike the
 * archive, an article exists in exactly one language — the one it was written
 * in — so there is no hreflang cluster to declare, and /en/blog/<slug> is the
 * same document behind the same canonical.
 */

/**
 * Read the CMS on every request — see BLOG_REVALIDATE in ./lib/blog.
 *
 * Written as a literal, not as a re-export of that constant, because Next 16
 * evaluates route segment config statically at build time: an imported binding
 * here fails the build with "Invalid segment configuration export detected".
 * If the policy changes, change it in lib/blog.ts and in all four routes.
 */
export const revalidate = 0;

/** The five characters that are not legal as-is in XML character data. */
function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET(): Promise<Response> {
  const posts = await blog.getAllPosts();

  const entries = [
    // The index itself, so a crawler that only has the sitemap can still find
    // the listing (and through it, the pagination).
    `  <url>\n    <loc>${escapeXml(absoluteUrl(BLOG_BASE_PATH))}</loc>\n    <changefreq>daily</changefreq>\n  </url>`,
    ...posts.map((post) => {
      const loc = escapeXml(absoluteUrl(`${BLOG_BASE_PATH}/${post.slug}`));
      const lastmod = escapeXml(new Date(post.updatedAt).toISOString());
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
    }),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      // Matches the pages: the CMS is the editing surface and a newly
      // published article should be listed the moment it exists.
      "Cache-Control": "no-store",
    },
  });
}
