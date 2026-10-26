import { unstable_rethrow } from "next/navigation";
import { SUPABASE_TIMEOUT_MS } from "@/lib/data/timeoutFetch";

/**
 * The one boundary between a page and Supabase.
 *
 * Every server-side read of either Supabase project (the application project
 * behind NEXT_PUBLIC_SUPABASE_URL and the blog project behind
 * BLOG_SUPABASE_URL) is reached through `safe()` by the page, sitemap or route
 * that needs it. The readers underneath keep throwing on a failed query —
 * that is deliberate: `unstable_cache` never stores a thrown result, so an
 * outage is not pinned into the data cache, and a stale entry from before the
 * outage keeps being served while its background refresh fails. `safe()` is
 * where the throw stops: the caller gets `{ data, error }` and renders a
 * fallback instead of a 500.
 *
 * The site went down twice over this: once when the application project was
 * restricted for `exceed_egress_quota` and every feed page returned 500, and
 * once when a deploy during that outage failed its build on /ar/ocean.
 */

export { SUPABASE_TIMEOUT_MS, timeoutFetch } from "@/lib/data/timeoutFetch";

export type SafeResult<T> = { data: T; error: null } | { data: null; error: Error };

function withTimeout<T>(promise: Promise<T>, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () => reject(new Error(`${label}: timed out after ${SUPABASE_TIMEOUT_MS}ms`)),
      // A little longer than one request, so a reader making two sequential
      // round trips is not cut off by this outer guard first.
      SUPABASE_TIMEOUT_MS * 2
    );
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

/**
 * Runs a read and reports failure as a value instead of throwing.
 *
 * Next's own control-flow throws — `notFound()`, `redirect()`, the dynamic
 * bail-outs — pass straight through, so a reader that redirects a renamed
 * slug still redirects.
 */
export async function safe<T>(label: string, read: () => Promise<T>): Promise<SafeResult<T>> {
  try {
    return { data: await withTimeout(read(), label), error: null };
  } catch (error) {
    unstable_rethrow(error);
    const err = error instanceof Error ? error : new Error(String(error));
    console.error(`[data] ${label} unavailable: ${err.message}`);
    return { data: null, error: err };
  }
}

/** `safe()` for reads where a fallback value is as good as the real thing (counts, rails). */
export async function safeOr<T>(label: string, read: () => Promise<T>, fallback: T): Promise<T> {
  const result = await safe(label, read);
  return result.error ? fallback : result.data;
}
