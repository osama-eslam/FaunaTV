import { animalPath, animalsIndexPath, getAllPublishedAnimalSlugs } from "../../blog/lib/knowledge";
import { SITE_URL } from "@/lib/seo/site";

/**
 * The animal encyclopedia's own sitemap, at /animals/sitemap.xml.
 *
 * Same reasoning and shape as /blog/sitemap.xml: a hand-built Route Handler
 * (Next allows only one sitemap.ts per segment, and this is a separate,
 * independently growing corpus), with full reciprocal hreflang pairs. Unlike
 * the article sitemap, animals and comparisons are language-neutral facts
 * rows with per-language translations, so pairing by `id` is direct rather
 * than relying on both languages being written in the same order.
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
    getAllPublishedAnimalSlugs("en"),
    getAllPublishedAnimalSlugs("ar"),
  ]);

  const arabicById = new Map(arabic.map((a) => [a.id, a]));
  const urls: string[] = [];

  for (const lang of ["ar", "en"] as const) {
    urls.push(
      [
        "  <url>",
        `    <loc>${escapeXml(SITE + animalsIndexPath(lang))}</loc>`,
        `    <xhtml:link rel="alternate" hreflang="ar" href="${escapeXml(SITE + animalsIndexPath("ar"))}"/>`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(SITE + animalsIndexPath("en"))}"/>`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(SITE + animalsIndexPath("ar"))}"/>`,
        "    <changefreq>weekly</changefreq>",
        "    <priority>0.9</priority>",
        "  </url>",
      ].join("\n")
    );
  }

  for (const en of english) {
    const ar = arabicById.get(en.id);
    const enLoc = escapeXml(SITE + encodePath(animalPath("en", en.slug)));

    const lines = [
      "  <url>",
      `    <loc>${enLoc}</loc>`,
      `    <lastmod>${escapeXml(new Date(en.updated_at).toISOString())}</lastmod>`,
      "    <changefreq>weekly</changefreq>",
      "    <priority>0.8</priority>",
      `    <xhtml:link rel="alternate" hreflang="en" href="${enLoc}"/>`,
    ];
    if (ar) {
      const arLoc = escapeXml(SITE + encodePath(animalPath("ar", ar.slug)));
      lines.push(`    <xhtml:link rel="alternate" hreflang="ar" href="${arLoc}"/>`);
      lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${arLoc}"/>`);
    }
    lines.push("  </url>");
    urls.push(lines.join("\n"));
  }

  // Any Arabic row with no English counterpart (should not happen given the
  // generator always writes both, but the sitemap must not silently drop a
  // real page if it ever does).
  for (const ar of arabic) {
    if (english.some((en) => en.id === ar.id)) continue;
    const arLoc = escapeXml(SITE + encodePath(animalPath("ar", ar.slug)));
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
