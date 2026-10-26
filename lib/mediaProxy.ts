/**
 * Supabase Storage artwork, addressed through the site's own origin.
 *
 * Every image on the site used to be fetched by the reader's browser straight
 * from `<project>.supabase.co` — the originals for plain `<img>` tags, and
 * Supabase's transformation endpoint for everything going through next/image
 * (lib/imageLoader.ts). Each of those requests is Supabase egress, paid on
 * every page view by every visitor, and it is the larger part of what pushed
 * the application project past its quota. It also meant that while the
 * project was restricted, every picture on the site was a broken box.
 *
 * `proxiedMediaUrl()` rewrites such a URL onto /api/media
 * (app/api/media/[...path]/route.ts), which fetches the object once and
 * answers with a year-long, immutable cache lifetime. The CDN in front of the
 * site then serves every later request for that file and width, so Supabase
 * sees roughly one request per distinct image variant rather than one per view
 * — and an image already cached keeps rendering through an outage.
 *
 * Pure and dependency-free: the image loader runs in the browser too.
 */

const OBJECT_PATH = "/storage/v1/object/public/";

/** Where the media route lives. Outside app/[lang], and excluded from its rewrite as /api/*. */
export const MEDIA_ROUTE = "/api/media";

export type MediaTransform = { width: number; quality: number };

/**
 * The /api/media URL for a Supabase Storage public object, or `src` unchanged
 * for anything else (/public files, YouTube thumbnails, other hosts, garbage).
 *
 * With `transform`, the route asks Supabase's image endpoint for a resized
 * variant; without, it serves the original.
 */
export function proxiedMediaUrl(src: string, transform?: MediaTransform): string {
  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return src;
  }
  if (!url.hostname.endsWith(".supabase.co") || !url.pathname.startsWith(OBJECT_PATH)) {
    return src;
  }

  const projectRef = url.hostname.slice(0, -".supabase.co".length);
  const objectPath = url.pathname.slice(OBJECT_PATH.length);
  const base = `${MEDIA_ROUTE}/${projectRef}/${objectPath}`;
  if (!transform) return base;
  return `${base}?width=${transform.width}&quality=${transform.quality}`;
}
