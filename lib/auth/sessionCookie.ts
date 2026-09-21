/**
 * Is there a Supabase session cookie in this browser?
 *
 * A deliberately dumb string test, and the reason it exists is bundle weight.
 * `@supabase/ssr` + `@supabase/supabase-js` is a 246KB chunk. Two modules
 * mounted on EVERY page pulled it into the initial, render-blocking graph:
 * `lib/analytics/track.ts` (which only wanted to know whether to attribute a
 * pageview to an account) and `lib/auth/useAuth.ts` (which draws one icon in
 * the header). So a reader opening a legal page downloaded, parsed and
 * evaluated a database client before the page could hydrate.
 *
 * Both questions are answered by the presence of the cookie the client writes,
 * which costs nothing to read. The heavy module is now loaded only when there
 * is a session to resolve or an actual query to run.
 *
 * What this is NOT: authentication. It says a cookie is present, not that its
 * token is valid or unexpired — the server checks that for itself, every time,
 * through `supabase.auth.getUser()` (see app/api/track/route.ts and proxy.ts).
 * A forged cookie buys an attacker a `getUser()` call that returns null.
 *
 * The name is the one `@supabase/ssr` uses: `sb-<project-ref>-auth-token`,
 * plus `.0`/`.1`… suffixes when a large session is split across chunks.
 */
const AUTH_COOKIE = /(?:^|;\s*)sb-[A-Za-z0-9-]+-auth-token(?:\.\d+)?=/;

export function hasAuthCookie(): boolean {
  if (typeof document === "undefined") return false;
  try {
    return AUTH_COOKIE.test(document.cookie);
  } catch {
    return false;
  }
}
