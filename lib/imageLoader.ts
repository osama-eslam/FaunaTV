"use client";

import { proxiedMediaUrl } from "@/lib/mediaProxy";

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
 * The request goes to /api/media on the site's own origin, which fetches the
 * variant from Supabase once and lets the CDN cache it for a year
 * (lib/mediaProxy.ts) — Supabase egress per distinct variant, not per view.
 *
 * Every other source — /public files, YouTube thumbnails, hotlinked hosts — is
 * returned unchanged. Those are rendered with `unoptimized` anyway
 * (lib/imageSource.ts), so this loader never sees them in practice.
 */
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
  // Through the site's own cached media route rather than straight to
  // Supabase — see lib/mediaProxy.ts. Anything that is not a Storage object
  // comes back unchanged.
  return proxiedMediaUrl(src, { width: Math.min(width, MAX_WIDTH), quality: quality ?? 75 });
}
