const INTERNAL_BASE = "http://internal.invalid";

/**
 * True only when `value` resolves to the SAME origin as INTERNAL_BASE once
 * parsed as a URL. This rejects absolute URLs ("https://evil.com"),
 * protocol-relative URLs ("//evil.com"), and the backslash/control-character
 * tricks browsers normalize into protocol-relative URLs ("/\evil.com",
 * "/\t/evil.com") without hand-rolling each case — the WHATWG URL parser
 * (same rules a browser uses) does that normalization for us, so comparing
 * origins after parsing catches all of them.
 */
function isSafeInternalPath(value: string): boolean {
  if (!value.startsWith("/") || value.startsWith("//")) return false;
  try {
    return new URL(value, INTERNAL_BASE).origin === INTERNAL_BASE;
  } catch {
    return false;
  }
}

/**
 * Resolves a user-supplied redirect target (a `redirect`/`next`/`returnTo`
 * query param, form field, etc.) to a same-origin internal path, or
 * `fallback` if it isn't one. Use this anywhere a post-auth destination
 * comes from request input before handing it to a router or Response.
 */
export function getSafeRedirectPath(value: string | null | undefined, fallback: string): string {
  if (typeof value === "string" && isSafeInternalPath(value)) return value;
  return fallback;
}
