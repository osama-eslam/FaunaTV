"use client";

/**
 * The site-wide next/image loader (see `images.loaderFile` in next.config.ts).
 *
 * Artwork in either Supabase project is resized by Supabase's own image
 * transformation endpoint, so each card receives a file sized for the slot it
 * is drawn in — WebP whenever the browser accepts it — instead of the upload
 * itself. Serving the originals meant a phone decoding dozens of
 * 2000px-wide PNGs while scrolling a shelf; that decoded-bitmap memory is what
 * froze and then crashed mobile browsers.
 *
 * This replaces Vercel's optimizer, whose transformation quota ran out (the
 * history is in next.config.ts). Supabase bills per distinct *source* image,
 * not per width, so the srcset below costs nothing extra.
 *
 * `resize=contain` is load-bearing: with a width alone Supabase's default
 * `cover` keeps the original height and returns a tall cropped strip.
 *
 * Every other source — /public files, YouTube thumbnails, hotlinked hosts — is
 * returned unchanged. Those are rendered with `unoptimized` anyway
 * (lib/imageSource.ts), so this loader never sees them in practice.
 */
const OBJECT_PATH = "/storage/v1/object/public/";
const RENDER_PATH = "/storage/v1/render/image/public/";

/** Supabase refuses transformations wider than this. */
const MAX_WIDTH = 2500;

export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return src;
  }
  if (!url.hostname.endsWith(".supabase.co") || !url.pathname.startsWith(OBJECT_PATH)) {
    return src;
  }

  url.pathname = RENDER_PATH + url.pathname.slice(OBJECT_PATH.length);
  url.searchParams.set("width", String(Math.min(width, MAX_WIDTH)));
  url.searchParams.set("quality", String(quality ?? 75));
  url.searchParams.set("resize", "contain");
  return url.toString();
}
