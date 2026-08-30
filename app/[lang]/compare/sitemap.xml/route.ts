import { comparePath, compareIndexPath, getAllPublishedComparisonSlugs } from "../../blog/lib/knowledge";
import { SITE_URL } from "@/lib/seo/site";

/**
 * The comparisons feature's own sitemap, at /compare/sitemap.xml.
 * Same shape and reasoning as /animals/sitemap.xml.
 */

/** Read on every request — literal, per Next 16 static segment-config analysis. */
export const revalidate = 0;

/**
 * The host every <loc> is built on.
 *
 * Read from lib/seo/site rather than written literally: this file used to
 * hard-code "https://www.faunatv.com" while NEXT_PUBLIC_SITE_URL — and so the
 * root sitemap, every canonical and every hreflang — is the apex host. Two
 * hosts for one page is how a corpus stops being indexed.
 */
const SITE = SITE_URL;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function encodePath(path: string): string {
  return path
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

export async function GET(): Promise<Response> {
  const [english, arabic] = await Promise.all([
    getAllPublishedComparisonSlugs("en"),
    getAllPublishedComparisonSlugs("ar"),
  ]);

  const arabicById = new Map(arabic.map((a) => [a.id, a]));
  const urls: string[] = [];

  for (const lang of ["ar", "en"] as const) {
    urls.push(
      [
        "  <url>",
        `    <loc>${escapeXml(SITE + compareIndexPath(lang))}</loc>`,
        `    <xhtml:link rel="alternate" hreflang="ar" href="${escapeXml(SITE + compareIndexPath("ar"))}"/>`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(SITE + compareIndexPath("en"))}"/>`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(SITE + compareIndexPath("ar"))}"/>`,
        "    <changefreq>weekly</changefreq>",
        "    <priority>0.9</priority>",
        "  </url>",
      ].join("\n")
    );
  }

  for (const en of english) {
    const ar = arabicById.get(en.id);
    const enLoc = escapeXml(SITE + encodePath(comparePath("en", en.slug)));

    const lines = [
      "  <url>",
      `    <loc>${enLoc}</loc>`,
      `    <lastmod>${escapeXml(new Date(en.updated_at).toISOString())}</lastmod>`,
      "    <changefreq>weekly</changefreq>",
      "    <priority>0.8</priority>",
      `    <xhtml:link rel="alternate" hreflang="en" href="${enLoc}"/>`,
    ];
    if (ar) {
      const arLoc = escapeXml(SITE + encodePath(comparePath("ar", ar.slug)));
      lines.push(`    <xhtml:link rel="alternate" hreflang="ar" href="${arLoc}"/>`);
      lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${arLoc}"/>`);
    }
    lines.push("  </url>");
    urls.push(lines.join("\n"));
  }

  for (const ar of arabic) {
    if (english.some((en) => en.id === ar.id)) continue;
    const arLoc = escapeXml(SITE + encodePath(comparePath("ar", ar.slug)));
    urls.push(
      [
        "  <url>",
        `    <loc>${arLoc}</loc>`,
        `    <lastmod>${escapeXml(new Date(ar.updated_at).toISOString())}</lastmod>`,
        "    <changefreq>weekly</changefreq>",
        "    <priority>0.8</priority>",
        `    <xhtml:link rel="alternate" hreflang="ar" href="${arLoc}"/>`,
        "  </url>",
      ].join("\n")
    );
  }

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    urls.join("\n") +
    "\n</urlset>\n";

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
