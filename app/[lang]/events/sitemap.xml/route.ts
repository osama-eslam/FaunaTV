import { getAllPublished } from "../../blog/lib/blog";
import { SITE_URL } from "@/lib/seo/site";
import { eventPath, eventsIndexPath } from "../../blog/lib/knowledge";

/**
 * The Wildlife Events sitemap, at /events/sitemap.xml.
 *
 * Same shape as /blog/sitemap.xml — events are blog_articles rows — but
 * filtered to content_kind='event', pointing at /events URLs, and paired by
 * translation_group_id (available on every row from getAllPublished) rather
 * than by array position, which is a more direct join than relying on both
 * languages having been written in the same order.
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
    getAllPublished("en", "event"),
    getAllPublished("ar", "event"),
  ]);

  const urls: string[] = [];

  for (const lang of ["ar", "en"] as const) {
    urls.push(
      [
        "  <url>",
        `    <loc>${escapeXml(SITE + eventsIndexPath(lang))}</loc>`,
        `    <xhtml:link rel="alternate" hreflang="ar" href="${escapeXml(SITE + eventsIndexPath("ar"))}"/>`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(SITE + eventsIndexPath("en"))}"/>`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(SITE + eventsIndexPath("ar"))}"/>`,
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
      const loc = escapeXml(SITE + encodePath(eventPath(lang, row.slug)));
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
        const otherLoc = escapeXml(SITE + encodePath(eventPath(otherLang, counterpart.slug)));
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
