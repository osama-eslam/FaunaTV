"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  supabase,
  type LegendCategory,
  type LegendWorldLink,
  type VideoType,
  type WorldRow,
} from "@/lib/supabase";
import { videoThumbnail } from "@/lib/videoSource";
import { hashSalt, seededPick, shuffleTail, useSessionSeed } from "@/lib/randomize";
import { CARD_COLUMNS_PUBLIC } from "@/lib/legendColumns";
import { toCard, legendHref, type ShelfCardData, type LegendCardRow } from "@/lib/cardProjection";
import { useLanguage, type Language } from "@/lib/i18n/language";
import { categoryLabel, getStrings, videoTypeLabel } from "@/lib/i18n/strings";
import { getCategories, type Category } from "@/lib/categories";
import { pickNullableText, pickText } from "@/lib/i18n/pick";
import {
  bucketLegendsByWorld,
  slugifyWorldKey,
  worldGroupCandidates,
} from "@/lib/worldGrouping";

// Re-exported for the client callers already importing it from here. The
// value itself lives in lib/legendColumns.ts, which no client module touches —
// see the note there.
const CARD_COLUMNS = CARD_COLUMNS_PUBLIC;

// Re-exported so the dozen client call sites that import these from here keep
// working; the definitions live in lib/cardProjection.ts, which the server may
// also import.
export { toCard, legendHref };
export type { ShelfCardData, LegendCardRow };

type VideoLegendRef = {
  slug: string;
  name: string;
  name_en: string | null;
  category: LegendCategory;
  quote: string | null;
  quote_en: string | null;
  desc_text: string | null;
  desc_text_en: string | null;
  is_featured: boolean;
  is_premium: boolean;
  /** Poster of last resort for a film whose platform exposes no thumbnail. */
  card_image_url: string;
  backdrop_image_url: string | null;
};

export type VideoWithLegend = {
  id: string;
  title: string;
  title_en: string | null;
  /** Any platform, or a direct media file — see lib/videoSource.ts. */
  source_url: string | null;
  source_url_en: string | null;
  poster_url: string | null;
  poster_url_en: string | null;
  youtube_id: string | null;
  youtube_id_en: string | null;
  video_type: VideoType;
  created_at: string;
  legend_id: string | null;
  legends: VideoLegendRef | null;
};

// MUST stay identical to the copy in lib/seo/fetchForMetadata.ts — the server
// render and the client refresh build the same shelves from these rows, and a
// column present on one side only would hydrate to different markup.
const VIDEO_COLUMNS =
  "id,title,title_en,source_url,source_url_en,poster_url,poster_url_en,youtube_id,youtube_id_en,video_type,created_at,legend_id,legends(slug,name,name_en,category,quote,quote_en,desc_text,desc_text_en,is_featured,is_premium,card_image_url,backdrop_image_url)";

/** One representative legend framed as a doorway into an entire wildlife world. */
export type CategoryBanner = {
  id: string;
  title: string;
  count: number;
  image: string;
  href: string;
};

/** The single video the homepage opens its documentary chapter with. */
export type DocumentaryFeature = {
  id: string;
  title: string;
  legendName: string;
  legendHref: string;
  image: string;
  badge: string;
  synopsis: string;
};

const EMPTY_LEGENDS: LegendCardRow[] = [];
const EMPTY_VIDEOS: VideoWithLegend[] = [];
const EMPTY_WORLDS: WorldRow[] = [];
const EMPTY_LEGEND_WORLDS: LegendWorldLink[] = [];
const EMPTY_CATEGORIES: Category[] = [];

/** How many of the most recently added legends the "recently added" rail shows. */
const RECENTLY_ADDED_LIMIT = 16;

/**
 * Narrative running order of the thematic worlds that sit alongside the
 * legendary characters (Big Cats / Birds / Reptiles / Herbivores / Large
 * Mammals / — Marine Life the moment `ocean` rows exist). Keys are matched
 * against a group's canonical (Arabic) key (its `sub_category`, or the
 * category label when a row has none); anything unlisted keeps its natural
 * position after the known ones, so a new collection appears with no code
 * change. Ordering config only — it never invents content.
 */
const GROUP_ORDER = [
  "قصص النجاة",
  "أعماق المحيط",
  "المفترسات",
  "الطيور الجارحة",
  "آكلات الأعشاب",
  "الزواحف المفترسة",
  "عمالقة البرية",
  "الأحداث التاريخية",
  "بعثات بشرية",
  "معارك الحياة البرية",
  "أسود"
];

function groupRank(canonicalKey: string): number {
  const index = GROUP_ORDER.indexOf(canonicalKey);
  return index === -1 ? GROUP_ORDER.length : index;
}

/** Re-projects a raw card row's displayable fields onto the active language — used for the hook's direct `legends` return (Header/Footer/SearchOverlay). */
function toLocalizedCard(row: LegendCardRow, lang: Language): LegendCardRow {
  return {
    ...row,
    name: pickText(lang, row.name, row.name_en),
    title: pickText(lang, row.title, row.title_en),
    sub_category: pickNullableText(lang, row.sub_category, row.sub_category_en),
    quote: pickNullableText(lang, row.quote, row.quote_en),
    badge: pickNullableText(lang, row.badge, row.badge_en),
    desc_text: pickNullableText(lang, row.desc_text, row.desc_text_en),
  };
}

/**
 * The card image for a documentary, resolved down a chain rather than assumed.
 *
 * A YouTube id used to be enough — every film had one and every thumbnail came
 * from `img.youtube.com`. Now a film can come from a platform that exposes no
 * derivable poster at all (Vimeo, Facebook, a direct .mp4), so the chain is:
 * the editor's poster override, then whatever the source URL gives away, then
 * the legend's own artwork. The last of those always exists, which is what
 * keeps every shelf card rendering an image.
 */
function videoPoster(video: VideoWithLegend, lang: Language): string {
  const useEnglish = lang === "en" && Boolean(video.source_url_en?.trim() || video.youtube_id_en);
  const url = useEnglish
    ? video.source_url_en || video.youtube_id_en
    : video.source_url || video.youtube_id;
  const override = useEnglish ? video.poster_url_en : video.poster_url;
  return (
    videoThumbnail(url, override) ??
    video.legends?.backdrop_image_url ??
    video.legends?.card_image_url ??
    ""
  );
}

/** Curated rows lead their group; the rest keep their authored order. */
function featuredFirst(rows: LegendCardRow[]): LegendCardRow[] {
  return [...rows].sort((a, b) => Number(b.is_featured) - Number(a.is_featured));
}

/**
 * Groups every non-predator legend by its world (`sub_category`, folding
 * thin groups back into their parent category) and orders the worlds by
 * `GROUP_ORDER`. This one grouping feeds three different sections of the
 * homepage — the mixed shelf, the category banners, and (indirectly) nothing
 * else — so every world stays in perfect sync across them.
 *
 * Grouping/ids/ordering are keyed off the canonical Arabic title so World
 * URLs (`/world/<slug>`) never change with the active language; only the
 * returned `title` (shown to the visitor) is localized.
 *
 * The bucketing itself lives in lib/worldGrouping.ts because the world route
 * is a Server Component and cannot import a runtime value from this
 * `"use client"` module — see the header there. Only the ordering, shuffling
 * and localization are applied here.
 */
function buildWorldGroups(rest: LegendCardRow[], lang: Language, seed: number) {
  const groups = bucketLegendsByWorld(rest);

  return [...groups]
    .map(([key, items]) => {
      const representative = items[0];
      const title =
        pickNullableText(lang, representative.sub_category, representative.sub_category_en)?.trim() ||
        categoryLabel(lang, representative.category);
      return {
        id: slugifyWorldKey(key),
        // Featured legends still lead; the rest shuffle per-session so the
        // shelf and its cover pick ("items[0]") don't feel frozen in place
        // across every visit.
        key,
        title,
        items: shuffleTail(featuredFirst(items), (row) => row.is_featured, seed, hashSalt(key)),
      };
    })
    .sort((a, b) => groupRank(a.key) - groupRank(b.key));
}

/** Round-robins across every world so consecutive cards never share a species. */
function interleave(groups: LegendCardRow[][]): LegendCardRow[] {
  const result: LegendCardRow[] = [];
  const max = Math.max(0, ...groups.map((g) => g.length));
  for (let i = 0; i < max; i++) {
    for (const group of groups) if (group[i]) result.push(group[i]);
  }
  return result;
}

/** A thematic world and every legend that belongs to it — the shape a dedicated world page renders. */
export type WorldGroup = {
  id: string;
  title: string;
  items: ShelfCardData[];
};

export type HomeFeed = {
  /** Every named historical figure — the platform's headline act, undivided. */
  legendaryIcons: ShelfCardData[];
  /** One video opened as a full-bleed feature; drawn from a featured legend when possible. */
  featuredDocumentary: DocumentaryFeature | null;
  /** Every thematic world's legends, round-robined into one browsing rail. */
  mixedDiscover: ShelfCardData[];
  /** One doorway banner per wildlife world, future-ready for Marine Life. */
  categoryBanners: CategoryBanner[];
  /** Every thematic world with its full legend roster — what `/world/[id]` renders. */
  worldGroups: WorldGroup[];
  /** The most recently documented legends, newest first. */
  recentlyAdded: ShelfCardData[];
  /** Every documentary except the one already spent on the featured slot. */
  documentaryShelf: ShelfCardData[];
  /**
   * One rail per category section, in the categories' own sort order.
   *
   * Empty sections are omitted entirely rather than rendered as a heading over
   * nothing — a category exists from the moment it is created, and its first
   * item may be weeks later. The rail appears on its own once something is
   * published, with no deploy.
   */
  categorySections: CategorySection[];
};

export type CategorySection = {
  slug: string;
  title: string;
  /** The category's own blurb, when an editor wrote one. */
  description: string | null;
  href: string;
  items: ShelfCardData[];
};

export function buildFeed(
  legends: LegendCardRow[],
  videos: VideoWithLegend[],
  worlds: WorldRow[],
  legendWorlds: LegendWorldLink[],
  lang: Language,
  /** Shuffle seed — from useSessionSeed(), so server and hydration agree. */
  seed: number,
  /**
   * Optional so the two existing call sites keep working. Without it there
   * are simply no premium rails — which is the correct degradation, not a
   * broken homepage.
   */
  categories: Category[] = []
): HomeFeed {
  // Sections an editor marked premium get their own rails below and are kept
  // out of the generic world grouping, so a category-section item is not also
  // scattered through "Discover" as though it were ordinary content.
  const premiumSlugs = new Set(
    categories.filter((c) => c.isPremiumByDefault && c.isActive).map((c) => c.slug)
  );
  const ordinary = legends.filter((legend) => !premiumSlugs.has(legend.category));

  const legendaryIcons = shuffleTail(
    featuredFirst(ordinary.filter((legend) => legend.category === "predators")),
    (legend) => legend.is_featured,
    seed,
    hashSalt("legendary-icons")
  ).map((row) => toCard(row, lang, categories));

  // Same candidate set the world route resolves its ids against — shared so a
  // legacy world can never exist on one side and 404 on the other.
  const rawWorldGroups = buildWorldGroups(worldGroupCandidates(legends, premiumSlugs), lang, seed);

  // The interleaved "discover" rail is intentionally left as-is — it only
  // ever reflects the legacy sub_category grouping, not explicit Worlds.
  const mixedDiscover = interleave(rawWorldGroups.map((group) => group.items)).map((row) =>
    toCard(row, lang)
  );

  /*
   * Explicit Worlds — an optional, orthogonal layer on top of the legacy
   * sub_category grouping above. A legend opts in via the `legend_worlds`
   * many-to-many join table and can belong to any number of Worlds at
   * once; every category (predators included) is eligible, so a predator
   * legend keeps appearing in `legendaryIcons` unchanged AND can
   * additionally surface in every World it's linked to. Worlds with no
   * legends assigned yet are never shown. `legends` is fetched ordered by
   * created_at ascending, and it's the outer loop below, so the first item
   * pushed into each bucket is genuinely the chronologically-first legend
   * for that World — used as the cover-image fallback.
   */
  const worldsById = new Map(worlds.map((world) => [world.id, world] as const));
  const worldIdsByLegend = new Map<string, string[]>();
  for (const link of legendWorlds) {
    const list = worldIdsByLegend.get(link.legend_id);
    if (list) list.push(link.world_id);
    else worldIdsByLegend.set(link.legend_id, [link.world_id]);
  }

  const explicitBuckets = new Map<string, LegendCardRow[]>();
  for (const legend of legends) {
    const worldIds = worldIdsByLegend.get(legend.id);
    if (!worldIds) continue;
    for (const worldId of worldIds) {
      if (!worldsById.has(worldId)) continue;
      const bucket = explicitBuckets.get(worldId);
      if (bucket) bucket.push(legend);
      else explicitBuckets.set(worldId, [legend]);
    }
  }

  const explicitWorldGroups: WorldGroup[] = [];
  const explicitCategoryBanners: CategoryBanner[] = [];
  for (const world of worlds) {
    const items = explicitBuckets.get(world.id);
    if (!items || items.length === 0) continue;
    const worldTitle = pickText(lang, world.name, world.name_en);
    const orderedItems = shuffleTail(
      featuredFirst(items),
      (row) => row.is_featured,
      seed,
      hashSalt(world.id)
    );
    explicitWorldGroups.push({
      id: world.id,
      title: worldTitle,
      items: orderedItems.map((row) => toCard(row, lang)),
    });
    explicitCategoryBanners.push({
      id: world.id,
      title: worldTitle,
      count: items.length,
      image: world.cover_image_url || items[0].card_image_url,
      href: `/world/${world.id}`,
    });
  }

  const worldGroups: WorldGroup[] = [
    ...rawWorldGroups.map((group) => ({
      id: group.id,
      title: group.title,
      items: group.items.map((row) => toCard(row, lang)),
    })),
    ...explicitWorldGroups,
  ];

  const categoryBanners: CategoryBanner[] = [
    ...rawWorldGroups.map((group) => {
      const representative = group.items[0];
      return {
        id: group.id,
        title: group.title,
        count: group.items.length,
        image: representative.card_image_url,
        href: `/world/${group.id}`,
      };
    }),
    ...explicitCategoryBanners,
  ];

  const recentlyAdded = [...legends]
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, RECENTLY_ADDED_LIMIT)
    .map((row) => toCard(row, lang));

  const documentedVideos = videos.filter((video) => video.legends);
  // Rotate the featured slot among every candidate tied to a featured
  // legend, rather than always freezing on the first one found.
  const featuredCandidates = documentedVideos.filter((video) => video.legends!.is_featured);
  const featuredVideo =
    seededPick(featuredCandidates, seed, hashSalt("featured-documentary")) ??
    [...documentedVideos].sort((a, b) => b.created_at.localeCompare(a.created_at))[0] ??
    null;

  const featuredDocumentary: DocumentaryFeature | null = featuredVideo
    ? {
        id: featuredVideo.id,
        title: pickText(lang, featuredVideo.title, featuredVideo.title_en),
        legendName: pickText(lang, featuredVideo.legends!.name, featuredVideo.legends!.name_en),
        legendHref: legendHref({
          category: featuredVideo.legends!.category,
          slug: featuredVideo.legends!.slug,
        }),
        image: videoPoster(featuredVideo, lang),
        badge: videoTypeLabel(lang, featuredVideo.video_type),
        synopsis:
          pickNullableText(lang, featuredVideo.legends!.quote, featuredVideo.legends!.quote_en) ||
          pickNullableText(lang, featuredVideo.legends!.desc_text, featuredVideo.legends!.desc_text_en) ||
          "",
      }
    : null;

  const documentaryShelf: ShelfCardData[] = shuffleTail(
    documentedVideos.filter((video) => video.id !== featuredVideo?.id),
    (video) => video.legends!.is_featured,
    seed,
    hashSalt("documentary-shelf")
  )
    .map((video) => {
      const poster = videoPoster(video, lang);
      return {
        id: video.id,
        title: pickText(lang, video.title, video.title_en),
        subtitle: pickText(lang, video.legends!.name, video.legends!.name_en),
        badge: videoTypeLabel(lang, video.video_type),
        kicker: categoryLabel(lang, video.legends!.category),
        image: poster,
        backdrop: poster,
        href: legendHref({
          category: video.legends!.category,
          slug: video.legends!.slug,
        }),
        featured: false,
        isPremium: video.legends!.is_premium ?? false,
      };
    });

  /**
   * One rail per category section, featured items first then newest — the same
   * ordering convention every other shelf uses, so an editor's `is_featured`
   * flag means one thing across the whole site.
   *
   * `.filter(items.length > 0)` is the empty-state rule: a section with
   * nothing in it does not appear in public discovery at all. Its page still
   * exists and explains itself to anyone arriving by direct link.
   */
  const categorySections: CategorySection[] = categories
    .filter((category) => category.isPremiumByDefault && category.isActive)
    .map((category) => ({
      slug: category.slug,
      title: lang === "en" ? category.nameEn : category.nameAr,
      description: lang === "en" ? category.descriptionEn : category.descriptionAr,
      href: `/category/${category.slug}`,
      items: featuredFirst(
        legends.filter((legend) => legend.category === category.slug)
      ).map((row) => toCard(row, lang, categories)),
    }))
    .filter((section) => section.items.length > 0);

  return {
    legendaryIcons,
    featuredDocumentary,
    mixedDiscover,
    categoryBanners,
    worldGroups,
    recentlyAdded,
    documentaryShelf,
    categorySections,
  };
}

/**
 * Which of the homepage's anchor sections actually have content — the single
 * source of truth for site navigation (header nav, mobile nav, footer quick
 * links) so no piece of chrome can ever point at an empty section.
 */
export function getSiteSections(feed: HomeFeed, lang: Language): { id: string; title: string }[] {
  const nav = getStrings(lang).nav;
  const items: { id: string; title: string }[] = [];
  if (feed.legendaryIcons.length > 0) items.push({ id: "legends", title: nav.legends });
  if (feed.mixedDiscover.length > 0) items.push({ id: "discover", title: nav.discover });
  if (feed.categoryBanners.length > 0) items.push({ id: "worlds", title: nav.worlds });
  if (feed.documentaryShelf.length > 0) items.push({ id: "documentaries", title: nav.documentaries });
  // The knowledge hub wraps live sections (encyclopedia / comparisons /
  // events) rather than a dynamic shelf, so it is always reachable.
  items.push({ id: "knowledge", title: nav.knowledge });
  return items;
}

/** The four tables the whole feed is derived from — also the server→client hydration payload. */
export type RawFeed = {
  legends: LegendCardRow[];
  videos: VideoWithLegend[];
  worlds: WorldRow[];
  legendWorlds: LegendWorldLink[];
  /**
   * Sections, carried in the feed payload rather than fetched separately by a
   * hook.
   *
   * They used to arrive from `usePublicCategories()`, which resolves in a
   * `useEffect` and is therefore empty for the whole server render. Every
   * derivation that depends on which sections are premium — the world shelf,
   * the discover rail, the premium rails — was computed on the server as
   * though no section were premium, and then recomputed differently once the
   * fetch landed. The visible symptom was a homepage that server-rendered
   * doorway cards for premium sections; those cards linked to `/world/<id>`
   * URLs the route correctly refuses to serve, so they 404'd.
   *
   * Travelling with the feed means the server render, the hydration pass and
   * every later revalidation all see the same set.
   */
  categories: Category[];
};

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

async function fetchRawFeed(): Promise<RawFeed> {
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
