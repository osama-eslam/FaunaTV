import "server-only";

import { toCard, type LegendCardRow, type ShelfCardData } from "@/lib/cardProjection";
import { pickText } from "@/lib/i18n/pick";
import type { Language } from "@/lib/i18n/language";
import type { LegendWorldLink, WorldRow } from "@/lib/supabase";
import { db, type ContentKind, type PostSummary } from "@/app/[lang]/blog/lib/blog";
import { isMarineAnimal, MARINE_CATEGORY_SLUG, OCEAN_CATEGORY_SLUG } from "./marine";

/**
 * Everything /ocean shows, gathered in one place.
 *
 * ------------------------------------------------------------------
 * Why this module exists at all
 * ------------------------------------------------------------------
 * The ocean section is not a new corpus. Every item on it is already
 * published somewhere else on the site — a legend under /ocean/<slug>, a
 * species file under /animals, an article under /blog, a vanished species
 * under /extinct. What did not exist was a reading of that material as *one
 * place*, and that reading is the only thing invented here.
 *
 * The material is spread across two Supabase projects that must never join to
 * each other (the application project holds legends and worlds; the blog
 * project holds species, articles, events and comparisons — see
 * supabase-blog/migrations/0002 for why they stay apart). So the gathering has
 * to happen in application code, and it happens here rather than in the page
 * so the route file stays a route file.
 *
 * ------------------------------------------------------------------
 * Failure is per-section, never per-page
 * ------------------------------------------------------------------
 * Nine reads across two databases means nine chances for one of them to be
 * slow or down. Every one of them resolves to an empty array instead of
 * throwing, and the page renders the sections that did load. A blank Species
 * band is a bad afternoon; a 500 on the whole section because one query timed
 * out is a worse one, and it would take the page's internal links — the
 * reason this section is worth building for search — down with it.
 */

/* -------------------------------------------------------------------------- */
/* Shapes                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * The seven groupings the species band is told in.
 *
 * Presented as "who lives here" rather than as a taxonomic tree, because that
 * is how someone arriving at an ocean section thinks — but each one still maps
 * to a real rank (see `cladeOf`), so no animal is filed by vibe. The live
 * corpus distributes almost evenly across them, between four and seven
 * profiles each, which is why this is a set of peers rather than one giant
 * "fish" bucket and six stragglers.
 */
export type OceanClade =
  | "cetaceans"
  | "sharks"
  | "mammals"
  | "seabirds"
  | "reptiles"
  | "fish"
  | "invertebrates";

export const OCEAN_CLADES: readonly OceanClade[] = [
  "cetaceans",
  "sharks",
  "mammals",
  "invertebrates",
  "seabirds",
  "reptiles",
  "fish",
];

export type OceanSpecies = {
  id: string;
  /** The translated slug — what /animals/<slug> uses in this language. */
  slug: string;
  name: string;
  scientificName: string | null;
  summary: string;
  image: string | null;
  imageAlt: string | null;
  /** IUCN code (LC, NT, VU, EN, CR, ...), or null when the row has none. */
  status: string | null;
  clade: OceanClade;
};

export type OceanDuel = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  left: { name: string; image: string | null } | null;
  right: { name: string; image: string | null } | null;
};

export type OceanWorldDoorway = {
  id: string;
  title: string;
  cover: string | null;
  legendCount: number;
};

export type OceanWorld = {
  /** Ocean-category legends, featured first — the section's headline act. */
  legends: ShelfCardData[];
  /** Named worlds whose roster is predominantly marine. */
  doorways: OceanWorldDoorway[];
  species: OceanSpecies[];
  duels: OceanDuel[];
  /** Long reads from the blog's marine category. */
  articles: PostSummary[];
  /** Documented marine events, newest first. */
  events: PostSummary[];
  /** Marine species that are gone. */
  extinct: PostSummary[];
  /** Marine species still here, but not by much. */
  endangered: PostSummary[];
};

/* -------------------------------------------------------------------------- */
/* Legends and worlds — the application database                               */
/* -------------------------------------------------------------------------- */

/**
 * Ocean legends, ordered the way every other surface on the site orders them:
 * an editor's `is_featured` first, then newest. An editor who pins something
 * to the top of the homepage shelf expects it pinned here too.
 *
 * Taken from the feed the caller already holds rather than queried again: the
 * feed carries every legend with the same card columns, and the extra round
 * trip downloaded the ocean legends a second time on every render.
 */
function oceanLegends(legends: LegendCardRow[]): LegendCardRow[] {
  return legends
    .filter((row) => row.category === OCEAN_CATEGORY_SLUG)
    .sort(
      (a, b) =>
        Number(b.is_featured) - Number(a.is_featured) ||
        (b.created_at ?? "").localeCompare(a.created_at ?? "")
    );
}

/**
 * The share of a world's roster that has to be ocean-category before the
 * world is treated as a marine one.
 *
 * Two thirds rather than "any": a world holding one shark among nine big cats
 * is not a marine world, and listing it here would break the promise the page
 * makes — that everything below the surface belongs to the same place. Two
 * thirds rather than "all", because the worlds that *are* marine legitimately
 * carry the odd coastal or polar legend filed under another category, and
 * demanding purity would empty the band.
 */
const MARINE_WORLD_THRESHOLD = 2 / 3;

/**
 * Named worlds that are really about the sea.
 *
 * Derived rather than configured. There is no "is marine" column on `worlds`
 * and adding one would mean a migration plus an admin control for a judgement
 * the data already makes: a world is marine when its legends are. An editor
 * who builds a new whale world tomorrow gets it listed here without touching
 * this file, which is the same principle lib/categories.ts is built on.
 */
export function marineDoorways(
  worlds: WorldRow[],
  links: LegendWorldLink[],
  legends: LegendCardRow[],
  lang: Language
): OceanWorldDoorway[] {
  const categoryById = new Map(legends.map((legend) => [legend.id, legend.category]));

  const tally = new Map<string, { total: number; ocean: number }>();
  for (const link of links) {
    const category = categoryById.get(link.legend_id);
    if (!category) continue; // A link to a legend that no longer exists.
    const row = tally.get(link.world_id) ?? { total: 0, ocean: 0 };
    row.total += 1;
    if (category === OCEAN_CATEGORY_SLUG) row.ocean += 1;
    tally.set(link.world_id, row);
  }

  return worlds
    .map((world) => ({ world, counts: tally.get(world.id) }))
    .filter(
      ({ counts }) =>
        counts !== undefined &&
        counts.total > 0 &&
        counts.ocean / counts.total >= MARINE_WORLD_THRESHOLD
    )
    .map(({ world, counts }) => ({
      id: world.id,
      title: pickText(lang, world.name, world.name_en),
      cover: world.cover_image_url,
      legendCount: counts!.ocean,
    }))
    .sort((a, b) => b.legendCount - a.legendCount);
}

/* -------------------------------------------------------------------------- */
/* Species — the blog database                                                 */
/* -------------------------------------------------------------------------- */

type FactRow = {
  id: string;
  slug: string;
  animal_group: string | null;
  taxon_class: string | null;
  taxon_order: string | null;
  scientific_name: string | null;
  conservation_status: string | null;
  media: { public_url: string } | { public_url: string }[] | null;
};

type TranslationRow = {
  animal_id: string;
  common_name: string;
  slug: string;
  summary: string;
  image_alt: string | null;
};

/**
 * PostgREST returns an embedded relation as an array even when the foreign key
 * makes it at most one row — normalised rather than cast, the same way
 * app/[lang]/blog/lib/knowledge.ts does it.
 */
function firstOf<T>(value: T | T[] | null | undefined): T | null {
  if (!value) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

/**
 * Which band of the species section an animal is told in.
 *
 * Order matters: sharks and rays are pulled out by class before the mammal
 * check, and the marine mammals that are *not* cetaceans (seals, sea otters,
 * sirenians, the polar bear) collect into `mammals` afterwards. `fish` is last
 * on purpose — it is the honest remainder for the bony fish, not a bucket for
 * anything unrecognised, because `isMarineAnimal` has already decided that
 * every row reaching here belongs on the page.
 */
function cladeOf(row: FactRow): OceanClade {
  if (row.taxon_order === "Cetacea") return "cetaceans";
  if (row.taxon_class === "Chondrichthyes") return "sharks";
  if (row.taxon_class === "Aves") return "seabirds";
  if (row.taxon_class === "Reptilia") return "reptiles";
  if (row.taxon_class === "Mammalia") return "mammals";
  if (row.taxon_class === "Actinopterygii") return "fish";
  return "invertebrates";
}

/**
 * Marine species profiles in one language.
 *
 * Two round trips rather than one filtered join. The marine test is a
 * taxonomy rule plus a named-species list (lib/ocean/marine.ts), and
 * expressing that as a PostgREST `or=` across an embedded resource produces a
 * long, quoting-sensitive string that fails silently — returning *everything*
 * — when one clause is malformed. The fact table is 142 rows; reading it and
 * applying the predicate in TypeScript is a few milliseconds, is testable, and
 * cannot degrade into "the ocean page lists the red kangaroo".
 */
async function readMarineSpecies(language: Language): Promise<OceanSpecies[]> {
  const { data: facts, error } = await db
    .from("blog_animals")
    .select(
      "id, slug, animal_group, taxon_class, taxon_order, scientific_name, conservation_status, media:featured_image_id ( public_url )"
    )
    .eq("status", "published");

  if (error || !facts) return [];

  const marine = (facts as unknown as FactRow[]).filter(isMarineAnimal);
  if (marine.length === 0) return [];

  const { data: translations, error: trError } = await db
    .from("blog_animal_translations")
    .select("animal_id, common_name, slug, summary, image_alt")
    .eq("language", language)
    .in(
      "animal_id",
      marine.map((row) => row.id)
    );

  if (trError || !translations) return [];

  const byAnimal = new Map(
    (translations as TranslationRow[]).map((row) => [row.animal_id, row])
  );

  return marine
    .map((row): OceanSpecies | null => {
      const tr = byAnimal.get(row.id);
      // A fact row whose translation into this language has not been written
      // yet is skipped rather than rendered with an English name on an Arabic
      // page — the species simply appears once its profile exists.
      if (!tr) return null;

      return {
        id: row.id,
        slug: tr.slug,
        name: tr.common_name,
        scientificName: row.scientific_name,
        summary: tr.summary,
        image: firstOf(row.media)?.public_url ?? null,
        imageAlt: tr.image_alt,
        status: row.conservation_status,
        clade: cladeOf(row),
      };
    })
    .filter((row): row is OceanSpecies => row !== null)
    .sort((a, b) => a.name.localeCompare(b.name, language));
}

/* -------------------------------------------------------------------------- */
/* Comparisons                                                                 */
/* -------------------------------------------------------------------------- */

type DuelSide = { id: string; media: { public_url: string } | { public_url: string }[] | null };

type DuelRow = {
  slug: string;
  title: string;
  summary: string;
  comparison:
    | {
        id: string;
        animal_a_id: string;
        animal_b_id: string;
        animal_a: DuelSide | DuelSide[] | null;
        animal_b: DuelSide | DuelSide[] | null;
      }
    | Array<{
        id: string;
        animal_a_id: string;
        animal_b_id: string;
        animal_a: DuelSide | DuelSide[] | null;
        animal_b: DuelSide | DuelSide[] | null;
      }>
    | null;
};

/**
 * Comparisons where at least one side is marine.
 *
 * "At least one" rather than "both" is the deliberate choice: orca vs. great
 * white is marine on both sides, but saltwater crocodile vs. great white and
 * polar bear vs. grizzly are exactly the confrontations an ocean section
 * exists to stage — the boundary cases where the sea meets everything else.
 *
 * Queried from the translations table inwards, the way every other comparison
 * read on the site is (app/[lang]/blog/lib/knowledge.ts): it is the only shape
 * that guarantees one row per comparison *in this language*, and it puts the
 * language filter on the parent row instead of on an embedded resource, where
 * a non-matching row would come back with the embed nulled rather than
 * excluded.
 */
async function readMarineDuels(
  language: Language,
  marineIds: ReadonlySet<string>
): Promise<OceanDuel[]> {
  if (marineIds.size === 0) return [];

  const { data, error } = await db
    .from("blog_comparison_translations")
    .select(
      `slug, title, summary,
       comparison:comparison_id!inner (
         id, status, animal_a_id, animal_b_id,
         animal_a:animal_a_id ( id, media:featured_image_id ( public_url ) ),
         animal_b:animal_b_id ( id, media:featured_image_id ( public_url ) )
       )`
    )
    .eq("language", language)
    .eq("comparison.status", "published")
    .order("title", { ascending: true });

  if (error || !data) return [];

  const rows = (data as unknown as DuelRow[])
    .map((row) => ({ tr: row, comparison: firstOf(row.comparison) }))
    .filter(
      (row) =>
        row.comparison !== null &&
        (marineIds.has(row.comparison.animal_a_id) ||
          marineIds.has(row.comparison.animal_b_id))
    );

  if (rows.length === 0) return [];

  // One batched name lookup for both sides of every duel, rather than one per
  // animal — the same trade attachAnimalNames() makes for the /compare index.
  const animalIds = new Set<string>();
  for (const { comparison } of rows) {
    animalIds.add(comparison!.animal_a_id);
    animalIds.add(comparison!.animal_b_id);
  }

  const { data: names } = await db
    .from("blog_animal_translations")
    .select("animal_id, common_name")
    .eq("language", language)
    .in("animal_id", [...animalIds]);

  const nameById = new Map(
    ((names ?? []) as Array<{ animal_id: string; common_name: string }>).map((row) => [
      row.animal_id,
      row.common_name,
    ])
  );

  const side = (id: string, embed: DuelSide | DuelSide[] | null) => {
    const name = nameById.get(id);
    if (!name) return null;
    return { name, image: firstOf(firstOf(embed)?.media ?? null)?.public_url ?? null };
  };

  return rows.map(({ tr, comparison }) => ({
    id: comparison!.id,
    slug: tr.slug,
    title: tr.title,
    summary: tr.summary,
    left: side(comparison!.animal_a_id, comparison!.animal_a),
    right: side(comparison!.animal_b_id, comparison!.animal_b),
  }));
}

/* -------------------------------------------------------------------------- */
/* Articles, events, extinct, endangered                                       */
/* -------------------------------------------------------------------------- */

/**
 * The column list is the one `PostSummary` is shaped from, minus the fields
 * no card on this page reads. Spelled out rather than `*` for the same reason
 * app/[lang]/blog/lib/blog.ts spells its own out: an operational column added
 * to the table later must not start shipping to the browser by accident.
 */
const POST_COLUMNS = `
  id, translation_group_id, language, title, slug, excerpt,
  reading_minutes, published_at, featured_image_alt,
  media:featured_image_id ( public_url, license, attribution, source_page, width, height ),
  category:category_id!inner ( slug, name_en, name_ar ),
  content_kind, event_start_date, event_end_date, event_location,
  faunatv_legend_slug, faunatv_is_premium
`;

/**
 * Published posts of one kind from the blog's marine category.
 *
 * Filtered on the category's *slug* through an inner join rather than on a
 * hard-coded uuid — see MARINE_CATEGORY_SLUG for why the uuid is not safe to
 * embed. `!inner` is what makes the filter apply to the parent row; without
 * it PostgREST returns every post with the embedded category simply nulled
 * out, which reads as "the whole blog is marine".
 */
async function readMarinePosts(
  language: Language,
  kind: ContentKind,
  limit: number
): Promise<PostSummary[]> {
  const { data, error } = await db
    .from("blog_articles")
    .select(POST_COLUMNS)
    .eq("language", language)
    .eq("status", "published")
    .eq("content_kind", kind)
    .eq("category.slug", MARINE_CATEGORY_SLUG)
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error || !data) return [];
  return data as unknown as PostSummary[];
}

/* -------------------------------------------------------------------------- */
/* Pairing an account with its species row                                     */
/* -------------------------------------------------------------------------- */

/**
 * The IUCN grade for an endangered account, read off the species register.
 *
 * The blog project and the application's species files are the same corpus
 * seen twice: "The Dugong: The Sea Cow of the Indo-Pacific" is an article, and
 * `dugong` is a fact row carrying `conservation_status: "VU"`. There is no
 * foreign key between them — by design, since they live in tables written by
 * different passes of the generator — so the pairing has to be made here.
 *
 * It is made by name containment, longest match wins. That is a heuristic and
 * it is treated as one: an account that matches nothing returns `null` and its
 * card simply renders without a gauge, rather than being assigned a grade the
 * data does not support. Guessing wrong here would put a fabricated
 * conservation status on the page, which is the one thing this site's
 * editorial position does not permit.
 *
 * Longest match rather than first: "Whale" is contained in "The Blue Whale",
 * and the blue whale's grade is the correct answer for that article while the
 * humpback's is not.
 */
export function statusForAccount(
  title: string,
  species: OceanSpecies[]
): string | null {
  const haystack = title.toLocaleLowerCase();

  let best: OceanSpecies | null = null;
  for (const candidate of species) {
    if (!candidate.status) continue;
    const name = candidate.name.toLocaleLowerCase();
    // A one- or two-character name would match almost anything; require
    // enough of a string that containment means something.
    if (name.length < 4) continue;
    if (!haystack.includes(name)) continue;
    if (!best || name.length > best.name.length) best = candidate;
  }

  return best?.status ?? null;
}

/* -------------------------------------------------------------------------- */
/* The one entry point                                                         */
/* -------------------------------------------------------------------------- */

/**
 * How many of each kind the page shows.
 *
 * Every band is a *doorway* into a section that already has its own paginated
 * index, not a replacement for it — so each one shows a readable handful and
 * links onward. That is also what keeps the page's weight honest: the caps
 * below are the page's entire image budget, and raising one raises the number
 * of requests a phone makes on a section that is already several screens long.
 */
export type OceanLimits = {
  articles: number;
  events: number;
  extinct: number;
  endangered: number;
};

const LIMITS: OceanLimits = { articles: 6, events: 6, extinct: 4, endangered: 4 };

/**
 * The whole ocean, assembled.
 *
 * Every read runs concurrently except the two that genuinely cannot: the
 * comparison filter needs the marine species ids, which only the species read
 * can produce. Everything else is one wall-clock round trip rather than nine.
 */
export async function getOceanWorld(
  lang: Language,
  feed: { worlds: WorldRow[]; legendWorlds: LegendWorldLink[]; legends: LegendCardRow[] },
  /**
   * Raised by a surface that shows more of each kind than the defaults above.
   * Passed in rather than read from a second constant so there is still only
   * one place that decides what a band costs — the caller states what it can
   * afford, and the shape of that budget stays visible at the call site.
   */
  limits: Partial<OceanLimits> = {}
): Promise<OceanWorld> {
  const take: OceanLimits = { ...LIMITS, ...limits };

  const legendRows = oceanLegends(feed.legends);
  const [species, articles, events, extinct, endangered] = await Promise.all([
    readMarineSpecies(lang),
    readMarinePosts(lang, "article", take.articles),
    readMarinePosts(lang, "event", take.events),
    readMarinePosts(lang, "extinct", take.extinct),
    readMarinePosts(lang, "endangered", take.endangered),
  ]);

  const duels = await readMarineDuels(lang, new Set(species.map((row) => row.id)));

  return {
    legends: legendRows.map((row) => toCard(row, lang)),
    doorways: marineDoorways(feed.worlds, feed.legendWorlds, feed.legends, lang),
    species,
    duels,
    articles,
    events,
    extinct,
    endangered,
  };
}
