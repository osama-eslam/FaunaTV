/**
 * Guards next/image against artwork URLs it cannot optimize.
 *
 * next/image throws a hard runtime error — not a warning, not a broken
 * image — when `src` points at a host missing from `images.remotePatterns`
 * in next.config.ts. Because the throw happens during render, one bad row
 * takes down the entire page it appears on: a single legend carrying a
 * hotlinked URL blanked the whole homepage with "Invalid src prop ...
 * hostname is not configured".
 *
 * Artwork URLs are admin-supplied and can therefore be anything. The
 * allowlist cannot be widened to cover that — an open image optimizer
 * proxies arbitrary remote content at our expense — so the fix is to stop
 * asking the optimizer to handle sources it was never configured for.
 * `unoptimized` serves the URL as-is: no optimization, but the image
 * renders and the page survives.
 *
 * This is a safety net, not the intended path. Pasted URLs are imported
 * into our own bucket on entry (components/admin/ImageUploadField.tsx), so
 * anything reaching this predicate as "unoptimizable" is either a row that
 * predates that import or one written directly to the database.
 */

/**
 * MUST stay in sync with `images.remotePatterns` in next.config.ts. A host
 * allowlisted there but not here loses optimization silently; a host here
 * but not there brings back the render-time throw this module exists to
 * prevent.
 */
function isConfiguredHost(hostname: string): boolean {
  return (
    hostname === "img.youtube.com" ||
    hostname.endsWith(".supabase.co")
  );
}

/**
 * True when the source must bypass the optimizer.
 *
 * Relative paths ("/scarface.png") are served from /public and are always
 * optimizable. An unparseable or empty value returns true so the caller
 * renders it as-is rather than throwing — a broken <img> is a far better
 * outcome than a dead page.
 */
export function needsUnoptimized(src: string | null | undefined): boolean {
  if (!src) return true;
  if (src.startsWith("/") && !src.startsWith("//")) return false;

  try {
    return !isConfiguredHost(new URL(src).hostname);
  } catch {
    return true;
  }
}
