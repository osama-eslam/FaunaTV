import { articlePath, blogBasePath, getAllPublished, getPublishedTagSlugs } from "../lib/blog";
import { SITE_URL } from "@/lib/seo/site";

/**
 * The blog's own sitemap, at /blog/sitemap.xml.
 *
 * A hand-built Route Handler rather than app/sitemap.ts: the site already has
 * a root sitemap covering the archive (legends, worlds, legal documents), Next
 * allows only one `sitemap.ts` per segment, and the blog is a separate corpus
 * worth submitting to Search Console on its own.
 *
 * Unlike the archive sitemap, each article is listed ONCE PER LANGUAGE with a
 * full reciprocal hreflang block. That reciprocity is a hard requirement, not
 * a nicety: Google drops an hreflang cluster entirely unless every URL in it
 * is itself listed and points back at all the others — including a
 * self-reference. English and Arabic articles are genuinely different
 * documents with different slugs, so both must be declared.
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

/** The five characters that are not legal as-is in XML character data. */
function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Percent-encode the path while leaving the separators alone.
 *
 * Arabic slugs are real Arabic characters in the database. A sitemap must
 * carry them percent-encoded — a raw non-ASCII <loc> is invalid — so this
 * encodes each segment and rejoins.
 */
function encodePath(path: string): string {
  return path
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

export async function GET(): Promise<Response> {
  // Explicit "article" kind: blog_articles now also holds events and legends
  // (content_kind discriminator), which live at /events and /legends with
  // their own path helpers and their own sitemaps — they must never be
  // listed here under articlePath(), which would produce a wrong URL.
  const [english, arabic] = await Promise.all([
    getAllPublished("en", "article"),
    getAllPublished("ar", "article"),
  ]);

  const urls: string[] = [];

  // The two index pages, each declaring the other as its alternate.
  for (const lang of ["ar", "en"] as const) {
    urls.push(
      [
        "  <url>",
        `    <loc>${escapeXml(SITE + blogBasePath(lang))}</loc>`,
        `    <xhtml:link rel="alternate" hreflang="ar" href="${escapeXml(SITE + blogBasePath("ar"))}"/>`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(SITE + blogBasePath("en"))}"/>`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(SITE + blogBasePath("ar"))}"/>`,
        "    <changefreq>daily</changefreq>",
        "    <priority>0.9</priority>",
        "  </url>",
      ].join("\n")
    );
  }

  // Articles are paired by position: the engine writes both languages of a
  // topic together, so equal-length lists in the same publication order line
  // up. Where one language is missing, the entry is emitted without an
  // alternate rather than pointing at a URL that does not exist.
  const byIndex = Math.max(english.length, arabic.length);
  for (let i = 0; i < byIndex; i++) {
    for (const [lang, row] of [
      ["en", english[i]],
      ["ar", arabic[i]],
    ] as const) {
      if (!row) continue;
      const loc = escapeXml(SITE + encodePath(articlePath(lang, row.slug)));
      const counterpart = lang === "en" ? arabic[i] : english[i];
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
        const otherLoc = escapeXml(SITE + encodePath(articlePath(otherLang, counterpart.slug)));
        lines.push(`    <xhtml:link rel="alternate" hreflang="${otherLang}" href="${otherLoc}"/>`);
        lines.push(
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${lang === "ar" ? loc : otherLoc}"/>`
        );
      }
      lines.push("  </url>");
      urls.push(lines.join("\n"));
    }
  }

  // Tag archive pages. Tag slugs are the same ASCII identifier in both
  // languages, so a tag is literally one row with two URLs (/blog/tag/x and
  // /en/blog/tag/x) — but a tag only *exists* in a language once a published
  // article in that language carries it (blog/tag/[slug] answers 404 for an
  // empty pairing), so each language's set is enumerated separately.
  const [tagSlugsAr, tagSlugsEn] = await Promise.all([
    getPublishedTagSlugs("ar"),
    getPublishedTagSlugs("en"),
  ]);
  for (const lang of ["ar", "en"] as const) {
    const slugs = lang === "ar" ? tagSlugsAr : tagSlugsEn;
    const other = lang === "ar" ? "en" : "ar";
    const otherSlugs = lang === "ar" ? tagSlugsEn : tagSlugsAr;
    for (const slug of [...new Set([...slugs, ...otherSlugs])].sort()) {
      if (!slugs.includes(slug)) continue;
      const loc = escapeXml(SITE + blogBasePath(lang) + "/tag/" + slug);
      const hasOther = otherSlugs.includes(slug);
      const lines = [
        "  <url>",
        `    <loc>${loc}</loc>`,
        `    <xhtml:link rel="alternate" hreflang="${lang}" href="${loc}"/>`,
      ];
      if (hasOther) {
        const otherLoc = escapeXml(SITE + blogBasePath(other) + "/tag/" + slug);
        lines.push(`    <xhtml:link rel="alternate" hreflang="${other}" href="${otherLoc}"/>`);
        lines.push(
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${lang === "ar" ? loc : otherLoc}"/>`
        );
      }
      lines.push("    <changefreq>weekly</changefreq>");
      lines.push("    <priority>0.6</priority>");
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
