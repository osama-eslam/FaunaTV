/**
 * Featured images: find, licence-check, download, upload.
 *
 * Source is Wikimedia Commons exclusively. Not for convenience — because it is
 * the only large image corpus where the licence of every single file is stated
 * in machine-readable form (`extmetadata`), which is the difference between
 * "this is probably reusable" and "this is reusable under CC BY-SA 4.0 by
 * <named photographer>, and here is the page that says so".
 *
 * Google Images is never touched. An image appearing in image search says
 * nothing whatsoever about its licence, and the brief is explicit about that.
 *
 * A file whose licence cannot be positively identified as one of ALLOWED below
 * is skipped, not published. An article ending up with no image is a better
 * outcome than an article publishing someone's copyrighted photograph.
 */

import crypto from "node:crypto";
import { BUCKET, blogStorageUrl, log, retry } from "./core.mjs";

const COMMONS_API = "https://commons.wikimedia.org/w/api.php";
const UA = "FaunaTV-ContentEngine/1.0 (https://www.faunatv.com; blog image sourcing)";

/**
 * Licences we will publish under.
 *
 * All of these permit commercial reuse. CC BY and CC BY-SA additionally
 * REQUIRE attribution, which is why `attribution` is captured for every file
 * and why the validator treats a missing attribution as a failure rather than
 * a warning.
 *
 * Deliberately absent: anything "non-free", "fair use", CC BY-NC (no
 * commercial use — a site with ads and subscriptions is commercial), and
 * CC BY-ND (no derivatives — resizing is arguably one).
 */
const ALLOWED = [
  /^cc0/i,
  /^cc[ -]by(-sa)?[ -]?[0-9.]*$/i,
  /^public domain/i,
  /^pd([ -]|$)/i,
  /^attribution$/i,
];

const FORBIDDEN = /non-?free|fair ?use|by-nc|by-nd|copyright|all rights reserved/i;

function stripHtml(value) {
  if (!value) return null;
  return String(value)
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function meta(extmetadata, key) {
  return stripHtml(extmetadata?.[key]?.value);
}

/** Is this licence one we can actually publish under? */
export function licenceIsUsable(licenceShortName, usageTerms) {
  const candidate = licenceShortName || usageTerms || "";
  if (!candidate) return false;
  if (FORBIDDEN.test(candidate)) return false;
  return ALLOWED.some((rx) => rx.test(candidate.trim()));
}

/**
 * Search Commons for candidate files matching a query.
 *
 * `gsrnamespace=6` restricts the search to the File: namespace, and
 * `iiurlwidth=1600` asks Commons' own scaler for a 1600px-wide rendition. That
 * second parameter matters more than it looks: Commons originals are routinely
 * 20–60 MB, well past the bucket's 10 MB ceiling, and using the scaler avoids
 * needing an image-processing dependency in this repo just to shrink them.
 */
async function searchCommons(query, limit = 12) {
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

/**
 * Pick the first search result that is both licence-clean and usable as a
 * landscape cover image.
 *
 * The size floor exists because Commons is full of thumbnails, crops and
 * diagrams; a 300px-wide file is not a cover photograph. The aspect filter
 * keeps out tall portraits that would be destroyed by a 16:9 crop.
 */
export async function findImage(queries) {
  for (const query of queries) {
    let pages;
    try {
      pages = await retry(`commons:"${query}"`, () => searchCommons(query));
    } catch (error) {
      log.warn(`Commons search failed for "${query}": ${error.message}`);
      continue;
    }

    for (const page of pages) {
      const info = page?.imageinfo?.[0];
      if (!info) continue;

      const ext = info.extmetadata ?? {};
      const licence = meta(ext, "LicenseShortName");
      const usageTerms = meta(ext, "UsageTerms");
      if (!licenceIsUsable(licence, usageTerms)) continue;

      if (!/^image\/(jpeg|png|webp)$/.test(info.mime ?? "")) continue;
      if ((info.width ?? 0) < 900) continue;
      if (info.width / info.height < 1.05) continue;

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
        // The string a page must display to satisfy CC BY / CC BY-SA.
        attribution: `${author || credit || "Unknown author"} / Wikimedia Commons — ${licence || usageTerms}`,
        sourceName: "Wikimedia Commons",
        query,
      };
    }
  }
  return null;
}

/** Download the file and sanity-check that what arrived is actually an image. */
export async function downloadImage(candidate) {
  const response = await retry("image download", async () => {
    const r = await fetch(candidate.downloadUrl, { headers: { "User-Agent": UA } });
    if (!r.ok) throw new Error(`download ${r.status}`);
    return r;
  });

  const buffer = Buffer.from(await response.arrayBuffer());
  const contentType = response.headers.get("content-type") ?? candidate.mime;

  // Validate by magic bytes, not by the server's content-type header: a
  // redirect to an HTML error page would still arrive with a 200 and would
  // otherwise be uploaded as a "JPEG" that renders as a broken image.
  const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8;
  const isPng = buffer.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  const isWebp = buffer.slice(0, 4).toString() === "RIFF" && buffer.slice(8, 12).toString() === "WEBP";
  if (!isJpeg && !isPng && !isWebp) throw new Error("downloaded bytes are not a JPEG/PNG/WebP");
  if (buffer.length < 10_000) throw new Error(`downloaded file suspiciously small (${buffer.length} bytes)`);
  if (buffer.length > 10 * 1024 * 1024) throw new Error(`downloaded file exceeds bucket limit (${buffer.length} bytes)`);

  const extension = isJpeg ? "jpg" : isPng ? "png" : "webp";
  const mime = isJpeg ? "image/jpeg" : isPng ? "image/png" : "image/webp";

  return {
    buffer,
    extension,
    mime: contentType?.startsWith("image/") ? contentType : mime,
    checksum: crypto.createHash("sha256").update(buffer).digest("hex"),
  };
}

/**
 * Upload once, reuse everywhere.
 *
 * Keyed by `topicKey` rather than by article slug, because the English and
 * Arabic versions of a story share one photograph — storing it twice would
 * double the bytes and, worse, create two licence records that could drift
 * apart. The two language versions differ in ALT TEXT, which lives on the
 * article row.
 *
 * The checksum lookup means a photograph already uploaded for another article
 * is linked rather than uploaded again.
 */
export async function uploadImage(supabase, topicKey, file, candidate) {
  const existing = await supabase
    .from("blog_media")
    .select("*")
    .eq("checksum", file.checksum)
    .maybeSingle();

  if (existing.data) {
    log.info(`image already in storage (checksum match) — reusing ${existing.data.storage_path}`);
    return existing.data;
  }

  const storagePath = `blog/shared/${topicKey}/cover.${file.extension}`;

  await retry("storage upload", async () => {
    const { error } = await supabase.storage.from(BUCKET).upload(storagePath, file.buffer, {
      contentType: file.mime,
      upsert: true,
      cacheControl: "31536000",
    });
    if (error) throw error;
  });

  const publicUrl = blogStorageUrl(BUCKET, storagePath);

  const { data, error } = await supabase
    .from("blog_media")
    .insert({
      storage_path: storagePath,
      public_url: publicUrl,
      original_url: candidate.originalUrl,
      source_name: candidate.sourceName,
      source_page: candidate.sourcePage,
      license: candidate.license,
      license_url: candidate.licenseUrl,
      attribution: candidate.attribution,
      author: candidate.author,
      width: candidate.width,
      height: candidate.height,
      mime_type: file.mime,
      bytes: file.buffer.length,
      checksum: file.checksum,
      metadata: { commons_title: candidate.title, matched_query: candidate.query },
    })
    .select()
    .single();

  if (error) throw error;
  log.ok(`image uploaded → ${storagePath} (${(file.buffer.length / 1024).toFixed(0)} KB, ${candidate.license})`);
  return data;
}

/** Find → licence-check → download → upload, with per-topic failure isolation. */
export async function sourceImageForTopic(supabase, topicKey, queries) {
  const candidate = await findImage(queries);
  if (!candidate) {
    log.warn(`no licence-clean image found for ${topicKey}`);
    return null;
  }
  try {
    const file = await downloadImage(candidate);
    return await uploadImage(supabase, topicKey, file, candidate);
  } catch (error) {
    log.warn(`image pipeline failed for ${topicKey}: ${error.message}`);
    return null;
  }
}
