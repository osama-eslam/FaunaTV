import { unstable_cache } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import type { LegendRow, LegendVideoRow, WorldRow, LegendWorldLink } from "@/lib/supabase";
import { LEGEND_COLUMNS, LEGEND_VIDEO_COLUMNS } from "@/lib/legendColumns";
import { timeoutFetch } from "@/lib/data/timeoutFetch";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: timeoutFetch } }
);

/** The columns WorldRow declares — never `*`, which ships every future column too. */
export const WORLD_COLUMNS = "id,name,name_en,cover_image_url,created_at";

// Shared cache tags for tag-based revalidation
export const CACHE_TAGS = {
  LEGEND: (id: string) => `legend:${id}`,
  LEGEND_SLUG: (slug: string) => `legend:slug:${slug}`,
  LEGEND_VIDEOS: (id: string) => `legend:${id}:videos`,
  WORLD: (id: string) => `world:${id}`,
  WORLDS: "worlds",
  HOME_FEED: "home:feed",
  RELATED_LEGENDS: (category: string) => `related:${category}`,
} as const;

// 1-hour default cache for stable content (legends, worlds)
const STABLE_CACHE_OPTIONS = { tags: [] as string[], revalidate: 3600 };

/**
 * Fetch a single legend by slug (with all related data).
 * Cached for 1 hour, revalidated when the legend is updated.
 */
export const getCachedLegend = unstable_cache(
  async (slug: string) => {
    const { data: legend, error } = await supabase
      .from("legends")
      .select(LEGEND_COLUMNS)
      .eq("slug", slug)
      .maybeSingle();

    // A failed query and a slug that genuinely has no row are different
    // answers and must not collapse into the same `null`. The page turns
    // `null` into a real 404, and a 404 served because the database blinked
    // is a 404 Google will happily cache and deindex the legend over.
    if (error) {
      throw new Error(`getCachedLegend(${slug}): ${error.message}`);
    }

    return (legend as unknown as LegendRow) ?? null;
  },
  ["get-legend"],
  { ...STABLE_CACHE_OPTIONS, tags: [CACHE_TAGS.LEGEND_SLUG("arg0")] }
);

/**
 * Fetch all videos for a legend (cached separately to allow granular revalidation).
 */
export const getCachedLegendVideos = unstable_cache(
  async (legendId: string) => {
    const { data, error } = await supabase
      .from("legend_videos")
      .select(LEGEND_VIDEO_COLUMNS)
      .eq("legend_id", legendId)
      .order("display_order", { ascending: true });

    // Thrown rather than read as `[]`, so a failure is never stored for the
    // hour — the caller decides what an unavailable list degrades to.
    if (error) throw new Error(`getCachedLegendVideos(${legendId}): ${error.message}`);
    return (data ?? []) as unknown as LegendVideoRow[];
  },
  ["get-legend-videos"],
  { ...STABLE_CACHE_OPTIONS, tags: [CACHE_TAGS.LEGEND_VIDEOS("arg0")] }
);

/**
 * `worlds.id` is a uuid column, so Postgres rejects anything else with
 * "invalid input syntax for type uuid" — an error, not an empty result.
 *
 * That distinction crashed every legacy world page. `/world/<id>` serves two
 * kinds of id: the uuid of a `worlds` row, and the slugified Arabic
 * `sub_category` of a legacy grouping (see lib/worldGrouping.ts). Handing the
 * latter to the query below threw, the throw escaped the route, and the reader
 * got the global error screen instead of the world — on eight of the twelve
 * cards the homepage links to.
 *
 * Checking the shape here rather than at the call site keeps the guarantee
 * where the constraint is: this function may only ever be asked about ids the
 * column can actually hold.
 */
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Fetch a single world by ID. Returns null for any id that is not a uuid —
 * such an id names no `worlds` row, which is a miss, not a failure.
 */
export const getCachedWorld = unstable_cache(
  async (id: string) => {
    if (!UUID_PATTERN.test(id)) return null;

    const { data, error } = await supabase
      .from("worlds")
      .select(WORLD_COLUMNS)
      .eq("id", id)
      .maybeSingle();

    // Same reasoning as getCachedLegend: only a genuine miss may return null,
    // because the page turns null into a 404.
    if (error) {
      throw new Error(`getCachedWorld(${id}): ${error.message}`);
    }

    return (data as WorldRow) ?? null;
  },
  ["get-world"],
  { ...STABLE_CACHE_OPTIONS, tags: [CACHE_TAGS.WORLD("arg0")] }
);

/**
 * Fetch the first world linked to a legend.
 */
export const getCachedLegendWorld = unstable_cache(
  async (legendId: string) => {
    const { data: worldLinks, error: linkError } = await supabase
      .from("legend_worlds")
      .select("world_id")
      .eq("legend_id", legendId)
      .limit(1);

    if (linkError) throw new Error(`getCachedLegendWorld(${legendId}): ${linkError.message}`);
    if (!worldLinks?.[0]) return null;

    const worldId = (worldLinks[0] as LegendWorldLink).world_id;
    const { data, error } = await supabase
      .from("worlds")
      .select(WORLD_COLUMNS)
      .eq("id", worldId)
      .maybeSingle();

    if (error) throw new Error(`getCachedLegendWorld(${legendId}): ${error.message}`);
    return (data as WorldRow) ?? null;
  },
  ["get-legend-world"],
  { ...STABLE_CACHE_OPTIONS, tags: [CACHE_TAGS.LEGEND("arg0")] }
);
