import { getAllPublished } from "../../blog/lib/blog";
import { SITE_URL } from "@/lib/seo/site";
import { endangeredPath, endangeredIndexPath } from "../../blog/lib/knowledge";

/**
 * The Endangered Animals sitemap, at /endangered/sitemap.xml.
 *
 * Same shape as /events/sitemap.xml — endangered-animal accounts are
 * blog_articles rows filtered to content_kind='endangered', pointing at
 * /endangered URLs and paired by translation_group_id.
 */

/** Read on every request — literal, per Next 16 static segment-config analysis. */
export const revalidate = 0;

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
    getAllPublished("en", "endangered"),
    getAllPublished("ar", "endangered"),
  ]);

  const urls: string[] = [];

  for (const lang of ["ar", "en"] as const) {
    urls.push(
      [
        "  <url>",
        `    <loc>${escapeXml(SITE + endangeredIndexPath(lang))}</loc>`,
        `    <xhtml:link rel="alternate" hreflang="ar" href="${escapeXml(SITE + endangeredIndexPath("ar"))}"/>`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(SITE + endangeredIndexPath("en"))}"/>`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(SITE + endangeredIndexPath("ar"))}"/>`,
        "    <changefreq>weekly</changefreq>",
        "    <priority>0.9</priority>",
        "  </url>",
      ].join("\n")
    );
  }

  const byGroup = new Map<string, { en?: (typeof english)[number]; ar?: (typeof arabic)[number] }>();
  for (const row of english) byGroup.set(row.translation_group_id, { ...byGroup.get(row.translation_group_id), en: row });
  for (const row of arabic) byGroup.set(row.translation_group_id, { ...byGroup.get(row.translation_group_id), ar: row });

  for (const { en, ar } of byGroup.values()) {
    for (const [lang, row] of [
      ["en", en],
      ["ar", ar],
    ] as const) {
      if (!row) continue;
      const loc = escapeXml(SITE + encodePath(endangeredPath(lang, row.slug)));
      const counterpart = lang === "en" ? ar : en;
      const otherLang = lang === "en" ? "ar" : "en";

      const lines = [
        "  <url>",
        `    <loc>${loc}</loc>`,
        `    <lastmod>${escapeXml(new Date(row.updated_at).toISOString())}</lastmod>`,
        "    <changefreq>weekly</changefreq>",
        "    <priority>0.8</priority>",
        `    <xhtml:link rel="alternate" hreflang="${lang}" href="${loc}"/>`,
      ];
      if (counterpart) {
        const otherLoc = escapeXml(SITE + encodePath(endangeredPath(otherLang, counterpart.slug)));
        lines.push(`    <xhtml:link rel="alternate" hreflang="${otherLang}" href="${otherLoc}"/>`);
        lines.push(
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${lang === "ar" ? loc : otherLoc}"/>`
        );
      }
      lines.push("  </url>");
      urls.push(lines.join("\n"));
    }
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
