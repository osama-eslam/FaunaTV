import { unstable_cache } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import type {
  LegendRow,
  LegendVideoRow,
  WorldRow,
  LegendWorldLink,
  StoryChapterRow,
  TimelineRow,
} from "@/lib/supabase";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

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

// 5-minute cache for frequently-accessed pages
const FREQUENT_CACHE_OPTIONS = { tags: [] as string[], revalidate: 300 };

/**
 * Fetch a single legend by slug (with all related data).
 * Cached for 1 hour, revalidated when the legend is updated.
 */
export const getCachedLegend = unstable_cache(
  async (slug: string) => {
    const { data: legend, error } = await supabase
      .from("legends")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    // A failed query and a slug that genuinely has no row are different
    // answers and must not collapse into the same `null`. The page turns
    // `null` into a real 404, and a 404 served because the database blinked
    // is a 404 Google will happily cache and deindex the legend over.
    if (error) {
      throw new Error(`getCachedLegend(${slug}): ${error.message}`);
    }

    return (legend as LegendRow) ?? null;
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
      .select("*")
      .eq("legend_id", legendId)
      .order("display_order", { ascending: true });

    return error ? [] : ((data ?? []) as LegendVideoRow[]);
  },
  ["get-legend-videos"],
  { ...STABLE_CACHE_OPTIONS, tags: [CACHE_TAGS.LEGEND_VIDEOS("arg0")] }
);

/**
 * Fetch story chapters for a legend.
 */
export const getCachedStoryChapters = unstable_cache(
  async (legendId: string) => {
    const { data, error } = await supabase
      .from("story_chapters")
      .select("*")
      .eq("legend_id", legendId)
      .order("display_order", { ascending: true });

    return error ? [] : ((data ?? []) as StoryChapterRow[]);
  },
  ["get-story-chapters"],
  { ...STABLE_CACHE_OPTIONS, tags: [CACHE_TAGS.LEGEND("arg0")] }
);

/**
 * Fetch timeline events for a legend.
 */
export const getCachedTimeline = unstable_cache(
  async (legendId: string) => {
    const { data, error } = await supabase
      .from("legend_timelines")
      .select("*")
      .eq("legend_id", legendId)
      .order("display_order", { ascending: true });

    return error ? [] : ((data ?? []) as TimelineRow[]);
  },
  ["get-timeline"],
  { ...STABLE_CACHE_OPTIONS, tags: [CACHE_TAGS.LEGEND("arg0")] }
);

type RelatedLegendRow = Pick<
  LegendRow,
  "id" | "slug" | "name" | "name_en" | "card_image_url" | "category" | "created_at"
>;

/**
 * Fetch related legends in the same category (with pagination to reduce load).
 */
export const getCachedRelatedLegends = unstable_cache(
  async (category: string, excludeId: string, limit = 6) => {
    const { data, error } = await supabase
      .from("legends")
      .select("id,slug,name,name_en,card_image_url,category,created_at")
      .eq("category", category)
      .neq("id", excludeId)
      .order("created_at", { ascending: false })
      .limit(limit);

    return error ? [] : ((data as RelatedLegendRow[]) ?? []);
  },
  ["get-related-legends"],
  { ...FREQUENT_CACHE_OPTIONS, tags: [CACHE_TAGS.RELATED_LEGENDS("arg0")] }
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
      .select("*")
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

    if (linkError || !worldLinks?.[0]) return null;

    const worldId = (worldLinks[0] as LegendWorldLink).world_id;
    const { data, error } = await supabase
      .from("worlds")
      .select("*")
      .eq("id", worldId)
      .maybeSingle();

    return error ? null : ((data as WorldRow) ?? null);
  },
  ["get-legend-world"],
  { ...STABLE_CACHE_OPTIONS, tags: [CACHE_TAGS.LEGEND("arg0")] }
);

/**
 * Fetch all worlds (cached for 1 hour).
 */
export const getCachedAllWorlds = unstable_cache(
  async () => {
    const { data, error } = await supabase
      .from("worlds")
      .select("id,name,name_en,cover_image_url,created_at")
      .order("created_at", { ascending: true });

    return error ? [] : ((data as WorldRow[]) ?? []);
  },
  ["get-all-worlds"],
  { ...STABLE_CACHE_OPTIONS, tags: [CACHE_TAGS.WORLDS] }
);

/**
 * Fetch home feed data (legends + videos + worlds + links).
 */
export const getCachedHomeFeed = unstable_cache(
  async () => {
    const CARD_COLUMNS = `
      id,name,name_en,desc_text,desc_text_en,card_image_url,backdrop_image_url,
      category,slug,created_at
    `;

    const [legendsRes, videosRes, worldsRes, legendWorldsRes] = await Promise.all([
      supabase
        .from("legends")
        .select(CARD_COLUMNS)
        .order("created_at", { ascending: true }),
      supabase
        .from("legend_videos")
        .select("id,legend_id,title,title_en,thumbnail_url,created_at,display_order")
        .order("created_at", { ascending: true }),
      supabase
        .from("worlds")
        .select("id,name,name_en,cover_image_url,created_at")
        .order("created_at", { ascending: true }),
      supabase.from("legend_worlds").select("legend_id,world_id"),
    ]);

    return {
      legends: legendsRes.data ?? [],
      videos: videosRes.data ?? [],
      worlds: worldsRes.data ?? [],
      legendWorlds: legendWorldsRes.data ?? [],
    };
  },
  ["get-home-feed"],
  { ...FREQUENT_CACHE_OPTIONS, tags: [CACHE_TAGS.HOME_FEED] }
);
