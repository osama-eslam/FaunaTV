import { unstable_cache } from "next/cache";

/** How long a degraded render may stay cached before the next request retries it. */
export const FALLBACK_REVALIDATE_SECONDS = 60;

const marker = unstable_cache(async () => true, ["degraded-render"], {
  revalidate: FALLBACK_REVALIDATE_SECONDS,
});

/**
 * Lowers the current route's revalidate window to FALLBACK_REVALIDATE_SECONDS.
 *
 * Next takes a page's ISR window as the shortest `revalidate` among the route
 * config and every `unstable_cache` read during the render, so one trivial
 * cached read with a one-minute window keeps a render made during an outage —
 * the ContentUnavailable fallback, or a page whose header lost its nav — from
 * staying cached as long as the real page would. The next request after that
 * minute regenerates it, and once Supabase answers the real page is back with
 * no deploy.
 */
export async function holdBriefly(): Promise<void> {
  await marker();
}
