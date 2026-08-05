import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Server Component / Server Action Supabase client — reads the real session
 * from request cookies (written there by the browser client in
 * lib/supabase.ts via createBrowserClient), so server-rendered code can
 * actually know who's logged in instead of trusting a client-side check.
 *
 * Call fresh per request (cookies() is request-scoped) — never module-level.
 */
export async function createSupabaseServerClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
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
