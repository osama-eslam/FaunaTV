"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useSessionSeed } from "@/lib/useSessionSeed";
import { useLanguage } from "@/lib/i18n/language";
import type { LegendWorldLink, WorldRow } from "@/lib/supabase";
import {
  buildFeed,
  toLocalizedCard,
  CARD_COLUMNS,
  VIDEO_COLUMNS,
  EMPTY_LEGENDS,
  EMPTY_VIDEOS,
  EMPTY_WORLDS,
  EMPTY_LEGEND_WORLDS,
  EMPTY_CATEGORIES,
  type LegendCardRow,
  type RawFeed,
  type VideoWithLegend,
} from "@/lib/feed/build";

/**
 * The derivation this hook runs on its data now lives in lib/feed/build.ts, a
 * module with no `"use client"` directive so a Server Component can run it
 * too — see the header there. Every name this module used to define is
 * re-exported below, so the ~30 call sites that import them from here are
 * untouched.
 */
export {
  buildFeed,
  getSiteSections,
  toCard,
  legendHref,
  toLocalizedCard,
} from "@/lib/feed/build";
export type {
  ShelfCardData,
  LegendCardRow,
  VideoWithLegend,
  CategoryBanner,
  DocumentaryFeature,
  WorldGroup,
  CategorySection,
  HomeFeed,
  RawFeed,
} from "@/lib/feed/build";

type FeedState = { status: "loading" } | ({ status: "ready" } & RawFeed);

/* ------------------------------------------------------------------ */
/* Client-side cache — module singleton + sessionStorage, stale-while-  */
/* revalidate. Every call site of useHomeFeed() shares one in-flight/   */
/* resolved fetch instead of each independently re-querying Supabase    */
/* on every navigation (mirrors the singleton-promise pattern already   */
/* used by SearchOverlay.tsx for its own one-off query).                */
/* ------------------------------------------------------------------ */

// v2: the cached payload gained `legendWorlds` (many-to-many World links) —
// bumping the key means any stale v1 entry from before this change is
// simply ignored (cache miss) rather than crashing the new bucketing code.
// v3: it gained `categories`. A v2 entry has none, which would read back as
// "no section is premium" — exactly the bug the field was added to fix — so
// the old key must not be reused.
const HOME_FEED_CACHE_KEY = "wl:homeFeed:v3";

let homeFeedPromise: Promise<RawFeed> | null = null;
let homeFeedCache: RawFeed | null = null;

function readSessionCache(): RawFeed | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(HOME_FEED_CACHE_KEY);
    return raw ? (JSON.parse(raw) as RawFeed) : null;
  } catch {
    return null;
  }
}

function writeSessionCache(raw: RawFeed) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(HOME_FEED_CACHE_KEY, JSON.stringify(raw));
  } catch {
    // Best-effort only (private browsing, quota, etc.).
  }
}

/**
 * The Supabase client and the categories module are imported here rather than
 * at the top of the file, and the reason is the shape of the call graph above
 * it: every screen on the site mounts this hook for its navigation, but almost
 * none of them reach this function — a server-rendered page hands the hook
 * `initialData` and the fetch is skipped entirely (see the guard in the hook).
 * A static import made all ~250KB of `@supabase/ssr` + `supabase-js` part of
 * the render-blocking bundle of every one of those pages anyway, to run a
 * query they had already decided not to make.
 *
 * `await import()` in an already-async function costs nothing when the chunk
 * is needed and everything when it is not.
 */
async function fetchRawFeed(): Promise<RawFeed> {
  const [{ supabase }, { getCategories }] = await Promise.all([
    import("@/lib/supabase"),
    import("@/lib/categories"),
  ]);
  const [legendsRes, videosRes, worldsRes, legendWorldsRes, categories] =
    await Promise.all([
      supabase
        .from("legends")
        .select(CARD_COLUMNS)
        .order("created_at", { ascending: true })
        .limit(500),
      supabase
        .from("legend_videos")
        .select(VIDEO_COLUMNS)
        .order("created_at", { ascending: true })
        .limit(500),
      supabase
        .from("worlds")
        .select("id,name,name_en,cover_image_url,created_at")
        .order("created_at", { ascending: true })
        .limit(100),
      supabase
        .from("legend_worlds")
        .select("legend_id,world_id")
        .limit(5000),
      getCategories(),
    ]);
  return {
    legends: legendsRes.error ? [] : ((legendsRes.data ?? []) as LegendCardRow[]),
    videos: videosRes.error
      ? []
      : ((videosRes.data ?? []) as unknown as VideoWithLegend[]),
    worlds: worldsRes.error ? [] : ((worldsRes.data ?? []) as WorldRow[]),
    legendWorlds: legendWorldsRes.error
      ? []
      : ((legendWorldsRes.data ?? []) as LegendWorldLink[]),
    categories,
  };
}

/**
 * The warm cache read as an external store rather than during render.
 * sessionStorage doesn't exist on the server, so seeding the first render
 * from it made the client's opening HTML disagree with the server's and React
 * discarded the whole tree. useSyncExternalStore hydrates against
 * `getWarmFeedServerSnapshot` and only then reveals the cached copy.
 *
 * The parsed object is promoted into `homeFeedCache` so repeat calls return
 * the identical reference — getSnapshot must be referentially stable or React
 * re-renders forever.
 */
function subscribeWarmFeed(): () => void {
  // Nothing mutates this cache underneath us: the fetch below owns every
  // write and re-renders through its own state. Subscription exists only to
  // satisfy the API.
  return () => {};
}

function getWarmFeedSnapshot(): RawFeed | null {
  if (homeFeedCache) return homeFeedCache;
  const fromSession = readSessionCache();
  if (fromSession) homeFeedCache = fromSession;
  return homeFeedCache;
}

function getWarmFeedServerSnapshot(): RawFeed | null {
  return null;
}

/**
 * Seed the session cache with a feed the server already rendered from.
 *
 * Makes `loadHomeFeed()` a no-op for the rest of the session: the resolved
 * promise is installed alongside the value, so a later caller gets the cached
 * object rather than starting a fetch it does not need.
 */
function primeHomeFeed(raw: RawFeed): void {
  if (homeFeedCache === raw) return;
  homeFeedCache = raw;
  homeFeedPromise = Promise.resolve(raw);
  writeSessionCache(raw);
}

function loadHomeFeed(): Promise<RawFeed> {
  if (homeFeedPromise) return homeFeedPromise;
  homeFeedPromise = fetchRawFeed()
    .then((raw) => {
      homeFeedCache = raw;
      writeSessionCache(raw);
      return raw;
    })
    .catch((err) => {
      // Don't cache a failure — the next mount should be free to retry.
      homeFeedPromise = null;
      throw err;
    });
  return homeFeedPromise;
}

/**
 * Single source of truth for the homepage: fetches the real `legends`,
 * `legend_videos` and `worlds` tables and derives every section — the
 * legendary showcase, the featured documentary, the mixed-discovery rail,
 * the category doorways, "recently added", and the documentary archive —
 * from that one dataset. No mock fallback: a section with nothing behind it
 * produces an empty array, and the page hides it entirely.
 *
 * Cached across the session (module singleton + sessionStorage) so
 * navigating between Home/World/Legend screens — every one of which calls
 * this hook to build shared nav chrome — shows cached data instantly and
 * silently revalidates in the background, instead of re-fetching and
 * re-showing a loading skeleton on every single navigation.
 */
export function useHomeFeed(initialData?: RawFeed) {
  const warm = useSyncExternalStore(
    subscribeWarmFeed,
    getWarmFeedSnapshot,
    getWarmFeedServerSnapshot
  );
  const [fetched, setFetched] = useState<RawFeed | null>(null);

  /**
   * Revalidate from the browser ONLY when the server did not already hand us
   * the feed.
   *
   * ---------------------------------------------------------------------------
   * WHY THIS GUARD EXISTS
   * ---------------------------------------------------------------------------
   * This effect used to run unconditionally. Every page on the site calls this
   * hook — Header and Footer both need the feed to build their navigation — so
   * every single page load fired six Supabase round-trips (`content_categories`,
   * `legends`, `legend_videos`, `worlds`, `legend_worlds`, plus `auth/user`)
   * to re-fetch data that was ALREADY embedded in the HTML the browser had just
   * parsed.
   *
   * Measured on the homepage: 5.3 seconds of client requests, racing the
   * critical path, for a result identical to what `initialData` already held.
   * That is the single largest avoidable cost on the site.
   *
   * When `initialData` is absent — a client-side navigation into a screen that
   * had no server fetch — the fetch still runs, because then there genuinely is
   * nothing to render from. `loadHomeFeed()` is a module-level singleton, so
   * even in that case it resolves from the session cache without a network hop
   * if another screen already loaded it.
   *
   * The freshness this gives up is bounded and small: the pages that pass
   * `initialData` read it through `getCachedHomeFeed()` (a five-minute server
   * cache), so the worst case is data five minutes old on an archive of
   * documentaries that changes a few times a week. The homepage's own
   * `revalidate` was lowered from an hour to five minutes in the same change so
   * the server HTML is never staler than the client fetch used to make it.
   */
  const hasServerData = Boolean(initialData);

  /**
   * Promote the server's copy into the session cache.
   *
   * Without this, skipping the fetch above would leave `homeFeedCache` empty,
   * and the first client-side navigation to a screen that passes no
   * `initialData` would fall through to a real network fetch — trading six
   * requests on load for six requests on the first navigation instead of
   * removing them.
   */
  useEffect(() => {
    if (initialData) primeHomeFeed(initialData);
  }, [initialData]);

  useEffect(() => {
    if (hasServerData) return;
    let cancelled = false;
    void loadHomeFeed().then((raw) => {
      if (!cancelled) setFetched(raw);
    });
    return () => {
      cancelled = true;
    };
  }, [hasServerData]);

  // Fresh data once it lands, then the server-rendered payload, then the
  // session's warm copy, and the loading skeleton only when there is none of
  // the three.
  //
  // `initialData` outranks `warm` deliberately. Without it the server had
  // nothing to render — `getWarmFeedServerSnapshot` is always null — so the
  // homepage's server HTML was a bare skeleton containing no legend name and
  // no link to any of them. Ordering it after `warm` instead would hydrate
  // correctly (warm is null during hydration) but then flash the possibly
  // stale sessionStorage copy over freshly server-rendered content.
  const raw = fetched ?? initialData ?? warm;
  const state: FeedState = raw ? { status: "ready", ...raw } : { status: "loading" };

  const { lang } = useLanguage();
  const seed = useSessionSeed();
  const rawLegends = state.status === "ready" ? state.legends : EMPTY_LEGENDS;
  const videos = state.status === "ready" ? state.videos : EMPTY_VIDEOS;
  const worlds = state.status === "ready" ? state.worlds : EMPTY_WORLDS;
  const legendWorlds =
    state.status === "ready" ? state.legendWorlds : EMPTY_LEGEND_WORLDS;

  // Sections travel with the feed (see RawFeed.categories) rather than
  // arriving from a hook of their own, so which sections are premium is
  // decided identically on the server and in the browser.
  const categories = state.status === "ready" ? state.categories : EMPTY_CATEGORIES;

  const feed = useMemo(
    () => buildFeed(rawLegends, videos, worlds, legendWorlds, lang, seed, categories),
    [rawLegends, videos, worlds, legendWorlds, lang, seed, categories]
  );

  // The raw card rows, re-projected onto the active language — the shape
  // every direct `legends` consumer (Header/Footer/SearchOverlay) expects.
  const legends = useMemo(
    () => rawLegends.map((row) => toLocalizedCard(row, lang)),
    [rawLegends, lang]
  );

  const stats = useMemo(
    () => ({
      legendsCount: rawLegends.length,
      documentariesCount: videos.filter((video) => video.legends).length,
      worldsCount:
        feed.categoryBanners.length + (feed.legendaryIcons.length > 0 ? 1 : 0),
    }),
    [rawLegends, videos, feed]
  );

  return {
    status: state.status,
    legends,
    feed,
    stats,
  };
}
