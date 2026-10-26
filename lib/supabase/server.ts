import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { timeoutFetch } from "@/lib/data/timeoutFetch";

/**
 * Server Component / Server Action Supabase client — reads the real session
 * from request cookies (written there by the browser client in
 * lib/supabase.ts via createBrowserClient), so server-rendered code can
 * actually know who's logged in instead of trusting a client-side check.
 *
 * Call fresh per request (cookies() is request-scoped) — never module-level.
 */
/**
 * A read-only sibling of the client below: same session, but it never writes
 * a cookie back.
 *
 * Use this anywhere the session is only being *identified*, especially on
 * high-frequency or fire-and-forget endpoints. Supabase rotates refresh
 * tokens and detects reuse, so if several such requests refresh concurrently
 * one can persist a superseded token and knock the user out of their session.
 * Refreshing is proxy.ts's job and should happen in exactly one place.
 *
 * The trade-off is that an access token which has already expired cannot be
 * renewed here, so the caller simply reads as anonymous — correct for
 * attribution, and never worth risking a live session over.
 */
export async function createSupabaseReadOnlyServerClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      global: { fetch: timeoutFetch },
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll() {
          // Deliberately empty — see the note above.
        },
      },
    }
  );
}

export async function createSupabaseServerClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      global: { fetch: timeoutFetch },
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            for (const { name, value, options } of cookiesToSet) {
              cookieStore.set(name, value, options);
            }
          } catch {
            // Called from a Server Component that can't set cookies (no
            // response to attach them to) — harmless as long as proxy.ts is
            // also refreshing the session, which it is.
          }
        },
      },
    }
  );
}
