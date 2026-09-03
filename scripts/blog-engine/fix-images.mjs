/**
 * Manually source and upload images for javan-tiger and rodrigues-solitaire,
 * which the automated pipeline couldn't find due to aspect ratio filtering.
 *
 * Usage: node scripts/blog-engine/fix-images.mjs
 */

import { blogAdmin, log, retry, BUCKET } from "./lib/core.mjs";
import { downloadImage, uploadImage } from "./lib/images.mjs";

const COMMONS_API = "https://commons.wikimedia.org/w/api.php";
const UA = "FaunaTV-ContentEngine/1.0 (https://www.faunatv.com; blog image sourcing)";

async function searchCommonsRaw(query, limit = 12) {
  const url = new URL(COMMONS_API);
  url.search = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "search",
    gsrsearch: `${query} filetype:bitmap`,
    gsrnamespace: "6",
    gsrlimit: String(limit),
    prop: "imageinfo",
    iiprop: "url|extmetadata|size|mime",
    iiurlwidth: "1600",
    origin: "*",
  }).toString();
  const response = await fetch(url, { headers: { "User-Agent": UA } });
  if (!response.ok) throw new Error(`Commons search ${response.status}`);
  const json = await response.json();
  return Object.values(json?.query?.pages ?? {});
}

const ALLOWED = [/^cc0/i, /^cc[ -]by(-sa)?[ -]?[0-9.]*$/i, /^public domain/i, /^pd([ -]|$)/i, /^attribution$/i];
const FORBIDDEN = /non-?free|fair ?use|by-nc|by-nd|copyright|all rights reserved/i;

function stripHtml(v) { return v ? String(v).replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim() : null; }
function meta(em, k) { return stripHtml(em?.[k]?.value); }
function licenceOk(licence, usageTerms) {
  const c = (licence || usageTerms || "").trim();
  if (!c || FORBIDDEN.test(c)) return false;
  return ALLOWED.some(rx => rx.test(c));
}

/** Find first landscape, licence-clean image from a list of queries, bypassing findImage's strict filter */
async function findLandscapeImage(queries) {
  for (const query of queries) {
    let pages;
    try { pages = await retry(`commons:"${query}"`, () => searchCommonsRaw(query)); }
    catch (e) { log.warn(`Commons search failed for "${query}": ${e.message}`); continue; }

    for (const page of pages) {
      const info = page?.imageinfo?.[0];
      if (!info) continue;
      const ext = info.extmetadata ?? {};
      const licence = meta(ext, "LicenseShortName");
      const usageTerms = meta(ext, "UsageTerms");
      if (!licenceOk(licence, usageTerms)) continue;
      if (!/^image\/(jpeg|png|webp)$/.test(info.mime ?? "")) continue;
      if ((info.width ?? 0) < 400) continue;
      // Allow landscape (w > h) — relaxed to >0.9 instead of 1.05
      if (info.width / info.height < 0.9) continue;

      const author = meta(ext, "Artist");
      const credit = meta(ext, "Credit");
      const licenceUrl = meta(ext, "LicenseUrl");
      return {
        title: page.title,
        downloadUrl: info.thumburl || info.url,
        originalUrl: info.url,
        sourcePage: info.descriptionurl ?? `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title)}`,
        mime: info.mime,
        width: info.thumbwidth ?? info.width,
        height: info.thumbheight ?? info.height,
        license: licence || usageTerms,
        licenseUrl: licenceUrl,
        author: author || credit || "Unknown",
        attribution: `${author || credit || "Unknown author"} / Wikimedia Commons — ${licence || usageTerms}`,
        sourceName: "Wikimedia Commons",
        query,
      };
    }
  }
  return null;
}

const FIXES = [
  {
    key: "javan-tiger",
    queries: [
      "Panthera tigris sondaica 01",
      "Panthera tigris sondaica",
      "Javan tiger",
    ],
  },
  {
    key: "rodrigues-solitaire",
    queries: [
      "Pezophaps solitaria recreation",
      "Rodrigues solitaire painting illustration",
      "Pezophaps solitaria",
    ],
  },
];

async function main() {
  const db = blogAdmin();

  for (const fix of FIXES) {
    log.step(`sourcing image for ${fix.key}`);

    const image = await findLandscapeImage(fix.queries);
    if (!image) {
      log.fail(`${fix.key}: no usable landscape image found`);
      continue;
    }
    log.ok(`found: ${image.title} (${image.width}x${image.height}, ${image.license}) — query: ${image.query}`);

    const file = await downloadImage(image);
    const uploaded = await uploadImage(db, fix.key, file, image);
    if (!uploaded) {
      log.fail(`${fix.key}: upload failed`);
      continue;
    }

    // Update all language versions (en + ar)
    for (const lang of ["en", "ar"]) {
      const { data: articles } = await db
        .from("blog_articles")
        .select("id, slug")
        .eq("language", lang)
        .eq("content_kind", "extinct")
        .like("slug", `%${fix.key}%`);

      for (const article of articles ?? []) {
        const { error } = await db
          .from("blog_articles")
          .update({ featured_image_id: uploaded.id })
          .eq("id", article.id);
        if (error) log.fail(`update ${lang}:${article.slug}: ${error.message}`);
        else log.ok(`${lang}:${article.slug} → image set`);
      }
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
