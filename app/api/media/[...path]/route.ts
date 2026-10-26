/**
 * Serves Supabase Storage artwork from the site's own origin, cached for a
 * year at the CDN — see lib/mediaProxy.ts for why this exists.
 *
 *   /api/media/<project-ref>/<bucket>/<object path>[?width=&quality=]
 *
 * Only the two Supabase projects this app is configured with are reachable
 * (the application project and the blog project); any other project ref is a
 * 404, so the route cannot be used to proxy someone else's storage.
 *
 * The object names are written once and never overwritten — uploads use a
 * timestamp-and-uuid name with `upsert: false` (lib/supabase.ts,
 * app/api/blog/image/route.ts) — which is what makes `immutable` safe here.
 * Failures are answered `no-store`, so a Supabase outage is never cached in
 * place of the image.
 */

/** Supabase refuses transformations wider than this. Mirrors lib/imageLoader.ts. */
const MAX_WIDTH = 2500;

/** The qualities next.config.ts allowlists; anything else is coerced to the default. */
const QUALITIES = new Set([30, 75]);
const DEFAULT_QUALITY = 75;

const UPSTREAM_TIMEOUT_MS = 10_000;

const CACHE_FOREVER = "public, max-age=31536000, s-maxage=31536000, immutable";

/** The `<ref>` of each configured `https://<ref>.supabase.co`. */
function allowedProjectRefs(): Set<string> {
  const refs = new Set<string>();
  for (const value of [process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.BLOG_SUPABASE_URL]) {
    if (!value) continue;
    try {
      const { hostname } = new URL(value);
      if (hostname.endsWith(".supabase.co")) refs.add(hostname.slice(0, -".supabase.co".length));
    } catch {
      // A malformed variable names no project.
    }
  }
  return refs;
}

function notCached(status: number): Response {
  return new Response(null, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> }
): Promise<Response> {
  const { path } = await params;
  const [projectRef, ...objectPath] = path;
  // At least a bucket and an object name, and no climbing out of the bucket.
  if (!projectRef || objectPath.length < 2 || objectPath.some((part) => part === ".." || part === "")) {
    return notCached(404);
  }
  if (!allowedProjectRefs().has(projectRef)) return notCached(404);

  const encodedPath = objectPath.map(encodeURIComponent).join("/");
  const query = new URL(request.url).searchParams;
  const width = Number(query.get("width"));

  let upstream: string;
  if (Number.isInteger(width) && width > 0) {
    const quality = Number(query.get("quality"));
    const transform = new URLSearchParams({
      width: String(Math.min(width, MAX_WIDTH)),
      quality: String(QUALITIES.has(quality) ? quality : DEFAULT_QUALITY),
      // See lib/imageLoader.ts: without it Supabase crops to a tall strip.
      resize: "contain",
    });
    upstream = `https://${projectRef}.supabase.co/storage/v1/render/image/public/${encodedPath}?${transform}`;
  } else {
    upstream = `https://${projectRef}.supabase.co/storage/v1/object/public/${encodedPath}`;
  }

  let response: Response;
  try {
    response = await fetch(upstream, {
      // A fixed Accept rather than the reader's, so every reader of this URL
      // gets the same bytes and one cached copy serves them all. Every browser
      // the site supports decodes WebP.
      headers: { Accept: "image/webp,image/*;q=0.8" },
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      cache: "no-store",
    });
  } catch {
    return notCached(504);
  }

  if (!response.ok || !response.body) {
    return notCached(response.status === 404 || response.status === 400 ? 404 : 502);
  }

  const headers = new Headers({ "Cache-Control": CACHE_FOREVER });
  const contentType = response.headers.get("content-type");
  if (contentType) headers.set("Content-Type", contentType);

  return new Response(response.body, { status: 200, headers });
}
