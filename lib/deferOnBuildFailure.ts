import { connection } from "next/server";

/**
 * Call before rethrowing a failed read from the application project.
 *
 * At build time there is no last good page to fall back on, so a throw fails
 * the whole deploy — which is what happened when Supabase restricted the
 * project for `exceed_egress_quota`. During the build this logs the error and
 * calls `connection()`, which stops the prerender and leaves the route to
 * render on request instead, once the database is back. Outside the build it
 * returns and the caller rethrows as before, so ISR keeps serving the last
 * good HTML.
 *
 * Not usable inside `unstable_cache` — call it from the code awaiting one.
 */
export async function deferOnBuildFailure(error: unknown): Promise<void> {
  if (process.env.NEXT_PHASE !== "phase-production-build") return;
  console.warn("[build] Supabase unavailable, deferring route to request time:", error);
  await connection();
}
