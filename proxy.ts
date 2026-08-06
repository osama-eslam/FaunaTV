import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { hasSuperAdminAccess } from "@/lib/superAdmin/access";

// A plain anon client for logging security events only — separate from the
// cookie-aware createServerClient above, which is for reading the session.
const eventsClient = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

function logSecurityEvent(request: NextRequest, subtype: string, metadata: Record<string, unknown>) {
  void eventsClient.from("analytics_events").insert({
    type: "security",
    session_id: `proxy:${request.headers.get("x-forwarded-for") ?? "unknown"}`,
    path: request.nextUrl.pathname,
    metadata: { subtype, ...metadata },
  });
}

/**
 * Server-enforced gate in front of /super-admin, backed by the SAME
 * Supabase Auth used by normal users (not a separate passcode system) —
 * access = signed in via /login AND the session's email is on the
 * SUPER_ADMIN_EMAILS allowlist. Runs before the route's own code (and its
 * client JS bundle, including AdminDashboard) is ever sent, so neither an
 * anonymous visitor nor a logged-in-but-not-allowlisted user ever loads the
 * dashboard.
 *
 * Named `proxy` per Next.js 16's file convention (middleware.ts is
 * deprecated/renamed — see AGENTS.md's note to heed this version's breaking
 * changes).
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAccessDeniedPage = pathname === "/super-admin/access-denied";

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          for (const { name, value } of cookiesToSet) {
            request.cookies.set(name, value);
          }
          response = NextResponse.next({ request });
          for (const { name, value, options } of cookiesToSet) {
            response.cookies.set(name, value, options);
          }
        },
      },
    }
  );

  // getUser() (not getSession()) — revalidates against the Supabase Auth
  // server instead of trusting a possibly-stale local JWT.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }

  // Authorisation comes from admin_users via is_active_admin(), so an address
  // granted in the Super Admin panel really can get in and a revoked one
  // really cannot. This previously read an environment variable that the
  // panel never writes, which locked out every admin added through it.
  const allowed = await hasSuperAdminAccess(supabase, user.email);

  if (!allowed && !isAccessDeniedPage) {
    logSecurityEvent(request, "admin_access_denied", { email: user.email });
    return NextResponse.redirect(new URL("/super-admin/access-denied", request.url));
  }
  if (allowed && isAccessDeniedPage) {
    return NextResponse.redirect(new URL("/super-admin", request.url));
  }

  return response;
}

export const config = {
  matcher: ["/super-admin/:path*"],
};
