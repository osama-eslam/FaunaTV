import "server-only";
import { animalIsSubstantial, comparisonIsSubstantial } from "@/lib/seo/contentQuality";
import { cache } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import {
  blogCached,
  db,
  getSlugRedirect,
  type Language,
  type PostSummary,
  type ContentKind,
} from "./blog";

/**
 * The knowledge platform's read layer — animals, comparisons, and the graph
 * that connects them to articles.
 *
 * Sits beside lib/blog.ts and shares its Supabase client deliberately: one
 * client, one connection pool, one place where the publishable key is read.
 * Everything here reads the DEDICATED blog project. The application's Supabase
 * project is never queried from this file, or from anywhere under app/[lang]/blog.
 *
 * The only reference to application content is `faunatv_legend_slug` — a plain
 * string resolved to a URL by `faunaTvLegendPath()`. No cross-project join
 * exists or could exist.
 */

/* -------------------------------------------------------------------------- */
/* Paths                                                                       */
/* -------------------------------------------------------------------------- */

/**
 * Arabic is served unprefixed and English under /en, matching the rest of the
 * site (next.config.ts rewrites, lib/seo/site.ts). Every knowledge route
 * follows the same rule so there is exactly one canonical URL per page.
 */
function langPrefix(language: Language): string {
  return language === "en" ? "/en" : "";
}

export function animalPath(language: Language, slug: string): string {
  return `${langPrefix(language)}/animals/${slug}`;
}

export function animalsIndexPath(language: Language): string {
  return `${langPrefix(language)}/animals`;
}

export function comparePath(language: Language, slug: string): string {
  return `${langPrefix(language)}/compare/${slug}`;
}

export function compareIndexPath(language: Language): string {
  return `${langPrefix(language)}/compare`;
}

export function eventPath(language: Language, slug: string): string {
  return `${langPrefix(language)}/events/${slug}`;
}

export function eventsIndexPath(language: Language): string {
  return `${langPrefix(language)}/events`;
}

export function legendPath(language: Language, slug: string): string {
  return `${langPrefix(language)}/legends/${slug}`;
}

export function legendsIndexPath(language: Language): string {
  return `${langPrefix(language)}/legends`;
}

export function extinctPath(language: Language, slug: string): string {
  return `${langPrefix(language)}/extinct/${slug}`;
}

export function extinctIndexPath(language: Language): string {
  return `${langPrefix(language)}/extinct`;
}

export function endangeredPath(language: Language, slug: string): string {
  return `${langPrefix(language)}/endangered/${slug}`;
}

export function endangeredIndexPath(language: Language): string {
  return `${langPrefix(language)}/endangered`;
}

/**
 * Where a "Watch on Fauna TV" link points.
 *
 * The application serves legends at /legend/<slug> (Arabic) and
 * /en/legend/<slug>. This builds that path from a stored slug without the blog
 * database knowing anything about the application's schema. If a slug is ever
 * renamed on the application side the link 404s — which is the right failure
 * for a soft reference, and far better than a broken query.
 */
export function faunaTvLegendPath(language: Language, legendSlug: string): string {
  return `${langPrefix(language)}/legend/${legendSlug}`;
}

/**
 * Terminal handler for an animal or comparison slug that did not resolve:
 * 308 to the renamed URL if one is recorded, otherwise a real 404.
 *
 * The knowledge-side twin of blog.ts's postGone(), separate from it only
 * because animal and comparison URLs are built here rather than by postPath().
 * Returns `never` — both branches throw — so a caller can write
 * `if (!animal) await entityGone(...)` and keep the non-null narrowing.
 */
export async function entityGone(
  entity: "animal" | "comparison",
  language: Language,
  slug: string
): Promise<never> {
  const target = await getSlugRedirect(entity, language, slug);
  if (target) {
    permanentRedirect(
      entity === "animal" ? animalPath(language, target) : comparePath(language, target)
    );
  }
  notFound();
}

/* -------------------------------------------------------------------------- */
/* Types                                                                       */
/* -------------------------------------------------------------------------- */

export interface AnimalMedia {
  public_url: string;
  license: string | null;
  license_url: string | null;
  attribution: string | null;
  source_page: string | null;
  author: string | null;
  width: number | null;
  height: number | null;
}

/** A measurement plus the reason it may be absent. */
export interface Measurement {
  min: number | null;
  max: number | null;
  note: string | null;
  unit: string;
}

export interface AnimalSummary {
  id: string;
  slug: string;
  animal_group: string | null;
  scientific_name: string | null;
  conservation_status: string | null;
  media: AnimalMedia | null;
  /** The translation row for the requested language. */
  common_name: string;
  translated_slug: string;
  summary: string;
  image_alt: string | null;
}

export interface Animal extends AnimalSummary {
  taxon_class: string | null;
  taxon_order: string | null;
  taxon_family: string | null;
  taxon_genus: string | null;
  taxon_species: string | null;

  weight: Measurement;
  length: Measurement;
  height: Measurement;
  lifespan_wild_years: number | null;
  lifespan_max_years: number | null;
  lifespan_note: string | null;
  top_speed_kmh: number | null;
  speed_note: string | null;
  bite_force_psi: number | null;
  bite_force_note: string | null;
  is_venomous: boolean;
  venom_note: string | null;
  population_note: string | null;

  habitat: string | null;
  distribution: string | null;
  diet: string | null;
  hunting_behaviour: string | null;
  predators: string | null;
  threats: string | null;
  defences: string | null;
  senses: string | null;
  abilities: string | null;
  reproduction: string | null;
  social_behaviour: string | null;
  facts: string[];

  seo_title: string | null;
  seo_description: string | null;
  canonical_url: string | null;
  keywords: string[];

  sources: Array<{ title?: string; publisher?: string; url?: string; note?: string }>;
  faunatv_legend_slug: string | null;
  updated_at: string;
  published_at: string | null;
}

export interface ComparisonSummary {
  id: string;
  slug: string;
  title: string;
  translated_slug: string;
  summary: string;
  media: AnimalMedia | null;
  image_alt: string | null;
  animal_a: AnimalSummary | null;
  animal_b: AnimalSummary | null;
}

export interface Comparison extends ComparisonSummary {
  key_differences: string | null;
  similarities: string | null;
  body: string | null;
  seo_title: string | null;
  seo_description: string | null;
  canonical_url: string | null;
  keywords: string[];
  sources: Array<{ title?: string; publisher?: string; url?: string; note?: string }>;
  faunatv_legend_slug: string | null;
  updated_at: string;
  published_at: string | null;
}

/* -------------------------------------------------------------------------- */
/* Column lists                                                                */
/* -------------------------------------------------------------------------- */

/**
 * Spelled out rather than `*` so that adding an operational column later
 * cannot start shipping it to the browser by accident — the same discipline
 * used in lib/blog.ts.
 */
const ANIMAL_FACTS = `
  id, slug, animal_group, scientific_name, conservation_status,
  taxon_class, taxon_order, taxon_family, taxon_genus, taxon_species,
  weight_min_kg, weight_max_kg, weight_note,
  length_min_cm, length_max_cm, length_note,
  height_min_cm, height_max_cm, height_note,
  lifespan_wild_years, lifespan_max_years, lifespan_note,
  top_speed_kmh, speed_note, bite_force_psi, bite_force_note,
  is_venomous, venom_note, population_note,
  sources, faunatv_legend_slug, published_at, updated_at,
  media:featured_image_id ( public_url, license, license_url, attribution, source_page, author, width, height )
`;

const ANIMAL_SUMMARY_FACTS = `
  id, slug, animal_group, scientific_name, conservation_status,
  media:featured_image_id ( public_url, license, license_url, attribution, source_page, author, width, height )
`;

const ANIMAL_TR = `
  common_name, slug, summary, image_alt,
  habitat, distribution, diet, hunting_behaviour, predators, threats,
  defences, senses, abilities, reproduction, social_behaviour, facts,
  seo_title, seo_description, canonical_url, keywords
`;

/* -------------------------------------------------------------------------- */
/* Shaping                                                                     */
/* -------------------------------------------------------------------------- */

/**
 * PostgREST returns an embedded relation as an array even when the foreign key
 * makes it at most one row. Normalised here rather than cast, so a genuine
 * schema change surfaces as a type error instead of being hidden.
 */
function one<T>(value: T | T[] | null | undefined): T | null {
  if (!value) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

type Row = Record<string, unknown>;

/**
 * What the two sitemap slug readers return: the language-neutral fact-row id
 * that pairs the two translations, the translated slug, a modification date,
 * and the featured image if the row has one.
 *
 * The id is the pairing key on purpose. Animals and comparisons store their
 * facts once and their prose per language, so two translations of one animal
 * share an id but nothing else — not a slug, not a title. Pairing on anything
 * else (position in the result set, for instance) produces hreflang
 * annotations that point at the wrong page.
 */
export interface SitemapEntityRow {
  id: string;
  slug: string;
  updated_at: string;
  image: { loc: string; title: string | null; caption: string | null } | null;
}

/** The featured image of an embedded fact row, if it resolved to a URL. */
function sitemapImage(
  factRow: Row,
  title: string | null,
  caption: string | null
): SitemapEntityRow["image"] {
  const media = one(factRow.media as Row | Row[] | null);
  const loc = media?.public_url as string | undefined;
  return loc ? { loc, title, caption } : null;
}

function measurement(row: Row, prefix: string, unit: string): Measurement {
  return {
    min: (row[`${prefix}_min_${unit === "kg" ? "kg" : "cm"}`] as number | null) ?? null,
    max: (row[`${prefix}_max_${unit === "kg" ? "kg" : "cm"}`] as number | null) ?? null,
    note: (row[`${prefix}_note`] as string | null) ?? null,
    unit,
  };
}

function toAnimalSummary(row: Row, tr: Row): AnimalSummary {
  return {
    id: row.id as string,
    slug: row.slug as string,
    animal_group: (row.animal_group as string | null) ?? null,
    scientific_name: (row.scientific_name as string | null) ?? null,
    conservation_status: (row.conservation_status as string | null) ?? null,
    media: one(row.media as AnimalMedia | AnimalMedia[] | null),
    common_name: tr.common_name as string,
    translated_slug: tr.slug as string,
    summary: tr.summary as string,
    image_alt: (tr.image_alt as string | null) ?? null,
  };
}

/* -------------------------------------------------------------------------- */
/* Animals                                                                     */
/* -------------------------------------------------------------------------- */

export interface AnimalList {
  animals: AnimalSummary[];
  page: number;
  total: number;
  totalPages: number;
}

export const ANIMALS_PAGE_SIZE = 24;

/**
 * Published animals in one language.
 *
 * Filtering happens in the database and only one page is fetched — the brief
 * requires the site to stay fast with thousands of records, and the way that
 * breaks is a page that loads the whole table to slice it in JavaScript.
 */
export const getAnimals = blogCached("getAnimals", async function getAnimals(
  language: Language,
  { page = 1, group, pageSize = ANIMALS_PAGE_SIZE }: { page?: number; group?: string; pageSize?: number } = {}
): Promise<AnimalList> {
  const from = (page - 1) * pageSize;

  let query = db
    .from("blog_animal_translations")
    .select(`${ANIMAL_TR}, animal:animal_id!inner ( ${ANIMAL_SUMMARY_FACTS}, status )`, { count: "exact" })
    .eq("language", language)
    .eq("animal.status", "published");

  if (group) query = query.eq("animal.animal_group", group);

  const { data, count, error } = await query
    .order("common_name", { ascending: true })
    .range(from, from + pageSize - 1);

  if (error) throw new Error(`animals: ${error.message}`);

  const animals = (data ?? [])
    .map((r) => {
      const animal = one((r as Row).animal as Row | Row[] | null);
      return animal ? toAnimalSummary(animal, r as Row) : null;
    })
    .filter(Boolean) as AnimalSummary[];

  return {
    animals,
    page,
    total: count ?? 0,
    totalPages: Math.max(1, Math.ceil((count ?? 0) / pageSize)),
  };
});

/** The distinct groups that have at least one published animal, for the browse nav. */
export const getAnimalGroups = blogCached("getAnimalGroups", async function getAnimalGroups(): Promise<Array<{ group: string; count: number }>> {
  const { data, error } = await db
    .from("blog_animals")
    .select("animal_group")
    .eq("status", "published")
    .not("animal_group", "is", null);

  if (error) throw new Error(`animal groups: ${error.message}`);

  const counts = new Map<string, number>();
  for (const row of data ?? []) {
    const g = (row as Row).animal_group as string;
    counts.set(g, (counts.get(g) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([group, count]) => ({ group, count }))
    .sort((a, b) => b.count - a.count);
});

/**
 * Every published animal's slug in one language, paired with its
 * language-neutral id and the fact row's `updated_at` — for the sitemap.
 *
 * Paired by `id` rather than by array position (unlike the article sitemap's
 * position-pairing, which relies on the generator writing both languages
 * together): animals and comparisons are language-neutral facts rows with
 * per-language translations, so the id is already the correct join key and
 * costs nothing extra to select.
 */
export const getAllPublishedAnimalSlugs = blogCached("getAllPublishedAnimalSlugs", async function getAllPublishedAnimalSlugs(
  language: Language
): Promise<SitemapEntityRow[]> {
  const { data, error } = await db
    .from("blog_animal_translations")
    .select(
      "slug, common_name, image_alt, summary, habitat, distribution, diet, hunting_behaviour, predators, threats, defences, senses, abilities, reproduction, social_behaviour, facts, animal:animal_id!inner ( id, updated_at, status, media:featured_image_id ( public_url ) )"
    )
    .eq("language", language)
    .eq("animal.status", "published");

  if (error) throw new Error(`animal sitemap: ${error.message}`);

  return (data ?? [])
    .map((r) => {
      const row = r as Row;
      // A thin fact sheet renders noindex, so it must not be submitted
      // either — see lib/seo/contentQuality.ts.
      if (!animalIsSubstantial(language, row)) return null;
      const a = one(row.animal as Row | Row[] | null);
      if (!a) return null;
      return {
        id: a.id as string,
        slug: row.slug as string,
        updated_at: a.updated_at as string,
        image: sitemapImage(a, row.common_name as string | null, row.image_alt as string | null),
      };
    })
    .filter(Boolean) as SitemapEntityRow[];
});

/** One published animal by its translated slug, or null. */
export const getAnimal = cache(blogCached("getAnimal", async function getAnimal(language: Language, slug: string): Promise<Animal | null> {
  const { data, error } = await db
    .from("blog_animal_translations")
    .select(`${ANIMAL_TR}, animal:animal_id!inner ( ${ANIMAL_FACTS}, status )`)
    .eq("language", language)
    .eq("slug", slug)
    .eq("animal.status", "published")
    .maybeSingle();

  if (error) throw new Error(`animal: ${error.message}`);
  if (!data) return null;

  const tr = data as Row;
  const row = one(tr.animal as Row | Row[] | null);
  if (!row) return null;

  return {
    ...toAnimalSummary(row, tr),
    taxon_class: (row.taxon_class as string | null) ?? null,
    taxon_order: (row.taxon_order as string | null) ?? null,
    taxon_family: (row.taxon_family as string | null) ?? null,
    taxon_genus: (row.taxon_genus as string | null) ?? null,
    taxon_species: (row.taxon_species as string | null) ?? null,

    weight: measurement(row, "weight", "kg"),
    length: measurement(row, "length", "cm"),
    height: measurement(row, "height", "cm"),
    lifespan_wild_years: (row.lifespan_wild_years as number | null) ?? null,
    lifespan_max_years: (row.lifespan_max_years as number | null) ?? null,
    lifespan_note: (row.lifespan_note as string | null) ?? null,
    top_speed_kmh: (row.top_speed_kmh as number | null) ?? null,
    speed_note: (row.speed_note as string | null) ?? null,
    bite_force_psi: (row.bite_force_psi as number | null) ?? null,
    bite_force_note: (row.bite_force_note as string | null) ?? null,
    is_venomous: Boolean(row.is_venomous),
    venom_note: (row.venom_note as string | null) ?? null,
    population_note: (row.population_note as string | null) ?? null,

    habitat: (tr.habitat as string | null) ?? null,
    distribution: (tr.distribution as string | null) ?? null,
    diet: (tr.diet as string | null) ?? null,
    hunting_behaviour: (tr.hunting_behaviour as string | null) ?? null,
    predators: (tr.predators as string | null) ?? null,
    threats: (tr.threats as string | null) ?? null,
    defences: (tr.defences as string | null) ?? null,
    senses: (tr.senses as string | null) ?? null,
    abilities: (tr.abilities as string | null) ?? null,
    reproduction: (tr.reproduction as string | null) ?? null,
    social_behaviour: (tr.social_behaviour as string | null) ?? null,
    facts: (tr.facts as string[] | null) ?? [],

    seo_title: (tr.seo_title as string | null) ?? null,
    seo_description: (tr.seo_description as string | null) ?? null,
    canonical_url: (tr.canonical_url as string | null) ?? null,
    keywords: (tr.keywords as string[] | null) ?? [],

    sources: (row.sources as Animal["sources"]) ?? [],
    faunatv_legend_slug: (row.faunatv_legend_slug as string | null) ?? null,
    updated_at: row.updated_at as string,
    published_at: (row.published_at as string | null) ?? null,
  };
}));

/**
 * The counterpart translation of an animal, for hreflang.
 *
 * Found through the shared animal_id rather than by assuming the slug matches —
 * Arabic animals carry Arabic slugs, exactly as Arabic articles do.
 */
export async function getAnimalTranslation(
  animalId: string,
  language: Language
): Promise<{ slug: string } | null> {
  const { data } = await db
    .from("blog_animal_translations")
    .select("slug")
    .eq("animal_id", animalId)
    .eq("language", language)
    .maybeSingle();
  return (data as { slug: string } | null) ?? null;
}

/* -------------------------------------------------------------------------- */
/* Comparisons                                                                 */
/* -------------------------------------------------------------------------- */

const COMPARISON_TR = `
  title, slug, summary, key_differences, similarities, body,
  seo_title, seo_description, canonical_url, keywords, image_alt
`;

const COMPARISON_FACTS = `
  id, slug, sources, faunatv_legend_slug, published_at, updated_at,
  media:featured_image_id ( public_url, license, license_url, attribution, source_page, author, width, height ),
  animal_a:animal_a_id ( ${ANIMAL_SUMMARY_FACTS} ),
  animal_b:animal_b_id ( ${ANIMAL_SUMMARY_FACTS} )
`;

/**
 * Attach the requested language's names to the two animals in a comparison.
 *
 * Done as one batched query rather than per-animal, so a page listing twenty
 * comparisons issues two queries instead of forty-one.
 */
async function attachAnimalNames(
  language: Language,
  rows: Array<{ animal_a: Row | null; animal_b: Row | null }>
): Promise<Map<string, Row>> {
  const ids = new Set<string>();
  for (const r of rows) {
    if (r.animal_a?.id) ids.add(r.animal_a.id as string);
    if (r.animal_b?.id) ids.add(r.animal_b.id as string);
  }
  if (!ids.size) return new Map();

  const { data } = await db
    .from("blog_animal_translations")
    .select("animal_id, common_name, slug, summary, image_alt")
    .eq("language", language)
    .in("animal_id", [...ids]);

  return new Map((data ?? []).map((t) => [(t as Row).animal_id as string, t as Row]));
}

function buildComparisonAnimal(row: Row | null, names: Map<string, Row>): AnimalSummary | null {
  if (!row) return null;
  const tr = names.get(row.id as string);
  if (!tr) return null;
  return toAnimalSummary(row, tr);
}

export interface ComparisonList {
  comparisons: ComparisonSummary[];
  page: number;
  total: number;
  totalPages: number;
}

export const COMPARISONS_PAGE_SIZE = 24;

export const getComparisons = blogCached("getComparisons", async function getComparisons(
  language: Language,
  { page = 1, pageSize = COMPARISONS_PAGE_SIZE }: { page?: number; pageSize?: number } = {}
): Promise<ComparisonList> {
  const from = (page - 1) * pageSize;

  const { data, count, error } = await db
    .from("blog_comparison_translations")
    .select(`${COMPARISON_TR}, comparison:comparison_id!inner ( ${COMPARISON_FACTS}, status )`, {
      count: "exact",
    })
    .eq("language", language)
    .eq("comparison.status", "published")
    .order("title", { ascending: true })
    .range(from, from + pageSize - 1);

  if (error) throw new Error(`comparisons: ${error.message}`);

  const rows = (data ?? []).map((r) => ({
    tr: r as Row,
    cmp: one((r as Row).comparison as Row | Row[] | null),
  }));

  const names = await attachAnimalNames(
    language,
    rows.map(({ cmp }) => ({
      animal_a: one(cmp?.animal_a as Row | Row[] | null),
      animal_b: one(cmp?.animal_b as Row | Row[] | null),
    }))
  );

  const comparisons = rows
    .filter(({ cmp }) => cmp)
    .map(({ tr, cmp }) => ({
      id: cmp!.id as string,
      slug: cmp!.slug as string,
      title: tr.title as string,
      translated_slug: tr.slug as string,
      summary: tr.summary as string,
      media: one(cmp!.media as AnimalMedia | AnimalMedia[] | null),
      image_alt: (tr.image_alt as string | null) ?? null,
      animal_a: buildComparisonAnimal(one(cmp!.animal_a as Row | Row[] | null), names),
      animal_b: buildComparisonAnimal(one(cmp!.animal_b as Row | Row[] | null), names),
    }));

  return {
    comparisons,
    page,
    total: count ?? 0,
    totalPages: Math.max(1, Math.ceil((count ?? 0) / pageSize)),
  };
});

/** Every published comparison's slug in one language, paired with its id and `updated_at` — for the sitemap. */
export const getAllPublishedComparisonSlugs = blogCached("getAllPublishedComparisonSlugs", async function getAllPublishedComparisonSlugs(
  language: Language
): Promise<SitemapEntityRow[]> {
  const { data, error } = await db
    .from("blog_comparison_translations")
    .select(
      "slug, title, image_alt, summary, key_differences, similarities, body, comparison:comparison_id!inner ( id, updated_at, status, media:featured_image_id ( public_url ) )"
    )
    .eq("language", language)
    .eq("comparison.status", "published");

  if (error) throw new Error(`comparison sitemap: ${error.message}`);

  return (data ?? [])
    .map((r) => {
      const row = r as Row;
      if (!comparisonIsSubstantial(language, row)) return null;
      const c = one(row.comparison as Row | Row[] | null);
      if (!c) return null;
      return {
        id: c.id as string,
        slug: row.slug as string,
        updated_at: c.updated_at as string,
        image: sitemapImage(c, row.title as string | null, row.image_alt as string | null),
      };
    })
    .filter(Boolean) as SitemapEntityRow[];
});

export const getComparison = cache(blogCached("getComparison", async function getComparison(language: Language, slug: string): Promise<Comparison | null> {
  const { data, error } = await db
    .from("blog_comparison_translations")
    .select(`${COMPARISON_TR}, comparison:comparison_id!inner ( ${COMPARISON_FACTS}, status )`)
    .eq("language", language)
    .eq("slug", slug)
    .eq("comparison.status", "published")
    .maybeSingle();

  if (error) throw new Error(`comparison: ${error.message}`);
  if (!data) return null;

  const tr = data as Row;
  const cmp = one(tr.comparison as Row | Row[] | null);
  if (!cmp) return null;

  const a = one(cmp.animal_a as Row | Row[] | null);
  const b = one(cmp.animal_b as Row | Row[] | null);
  const names = await attachAnimalNames(language, [{ animal_a: a, animal_b: b }]);

  return {
    id: cmp.id as string,
    slug: cmp.slug as string,
    title: tr.title as string,
    translated_slug: tr.slug as string,
    summary: tr.summary as string,
    media: one(cmp.media as AnimalMedia | AnimalMedia[] | null),
    image_alt: (tr.image_alt as string | null) ?? null,
    animal_a: buildComparisonAnimal(a, names),
    animal_b: buildComparisonAnimal(b, names),
    key_differences: (tr.key_differences as string | null) ?? null,
    similarities: (tr.similarities as string | null) ?? null,
    body: (tr.body as string | null) ?? null,
    seo_title: (tr.seo_title as string | null) ?? null,
    seo_description: (tr.seo_description as string | null) ?? null,
    canonical_url: (tr.canonical_url as string | null) ?? null,
    keywords: (tr.keywords as string[] | null) ?? [],
    sources: (cmp.sources as Comparison["sources"]) ?? [],
    faunatv_legend_slug: (cmp.faunatv_legend_slug as string | null) ?? null,
    updated_at: cmp.updated_at as string,
    published_at: (cmp.published_at as string | null) ?? null,
  };
}));

export async function getComparisonTranslation(
  comparisonId: string,
  language: Language
): Promise<{ slug: string } | null> {
  const { data } = await db
    .from("blog_comparison_translations")
    .select("slug")
    .eq("comparison_id", comparisonId)
    .eq("language", language)
    .maybeSingle();
  return (data as { slug: string } | null) ?? null;
}

/** Comparisons that feature a given animal — shown on the animal profile. */
export async function getComparisonsForAnimal(
  language: Language,
  animalId: string,
  limit = 6
): Promise<ComparisonSummary[]> {
  const { data } = await db
    .from("blog_comparisons")
    .select("id")
    .or(`animal_a_id.eq.${animalId},animal_b_id.eq.${animalId}`)
    .eq("status", "published")
    .limit(limit);

  const ids = (data ?? []).map((r) => (r as Row).id as string);
  if (!ids.length) return [];

  const { data: trs } = await db
    .from("blog_comparison_translations")
    .select(`${COMPARISON_TR}, comparison:comparison_id!inner ( ${COMPARISON_FACTS} )`)
    .eq("language", language)
    .in("comparison_id", ids);

  const rows = (trs ?? []).map((r) => ({
    tr: r as Row,
    cmp: one((r as Row).comparison as Row | Row[] | null),
  }));

  const names = await attachAnimalNames(
    language,
    rows.map(({ cmp }) => ({
      animal_a: one(cmp?.animal_a as Row | Row[] | null),
      animal_b: one(cmp?.animal_b as Row | Row[] | null),
    }))
  );

  return rows
    .filter(({ cmp }) => cmp)
    .map(({ tr, cmp }) => ({
      id: cmp!.id as string,
      slug: cmp!.slug as string,
      title: tr.title as string,
      translated_slug: tr.slug as string,
      summary: tr.summary as string,
      media: one(cmp!.media as AnimalMedia | AnimalMedia[] | null),
      image_alt: (tr.image_alt as string | null) ?? null,
      animal_a: buildComparisonAnimal(one(cmp!.animal_a as Row | Row[] | null), names),
      animal_b: buildComparisonAnimal(one(cmp!.animal_b as Row | Row[] | null), names),
    }));
}

/* -------------------------------------------------------------------------- */
/* The knowledge graph                                                         */
/* -------------------------------------------------------------------------- */

/**
 * Everything connected to one entity, resolved into renderable summaries.
 *
 * The graph lives in `blog_entity_links`, a single polymorphic edge table. This
 * function reads the edges once and then issues at most one query per target
 * type — so an animal page showing articles, events, legends and comparisons
 * costs four queries regardless of how many related items each section holds.
 *
 * Edges pointing at unpublished or missing rows simply do not come back from
 * those queries and are dropped. That is the intended behaviour for a
 * polymorphic table with no foreign key on the entity side: a dangling edge
 * degrades to an absent card, never to an error.
 */
export interface RelatedContent {
  articles: PostSummary[];
  events: PostSummary[];
  legends: PostSummary[];
  animals: AnimalSummary[];
  comparisons: ComparisonSummary[];
}

const EMPTY_RELATED: RelatedContent = {
  articles: [],
  events: [],
  legends: [],
  animals: [],
  comparisons: [],
};

type EntityType = "article" | "animal" | "comparison";

const RELATED_SUMMARY_COLUMNS = `
  id, translation_group_id, language, title, slug, excerpt,
  reading_minutes, published_at, featured_image_alt, content_kind,
  event_start_date, event_end_date, event_location,
  faunatv_legend_slug, faunatv_is_premium,
  media:featured_image_id ( public_url, license, license_url, attribution, source_page, author, width, height ),
  category:category_id ( slug, name_en, name_ar )
`;

/**
 * Edges are stored once, in whichever direction the writer happened to create
 * them, so both directions are read and merged. Storing each edge twice would
 * be the alternative and would double the table for no gain.
 */
async function neighbourIds(
  type: EntityType,
  id: string
): Promise<Map<EntityType, string[]>> {
  const [outgoing, incoming] = await Promise.all([
    db
      .from("blog_entity_links")
      .select("target_type, target_id, weight")
      .eq("source_type", type)
      .eq("source_id", id)
      .order("weight", { ascending: false }),
    db
      .from("blog_entity_links")
      .select("source_type, source_id, weight")
      .eq("target_type", type)
      .eq("target_id", id)
      .order("weight", { ascending: false }),
  ]);

  const byType = new Map<EntityType, string[]>();
  const push = (t: EntityType, v: string) => {
    const list = byType.get(t) ?? [];
    if (!list.includes(v)) list.push(v);
    byType.set(t, list);
  };

  for (const row of outgoing.data ?? []) {
    push((row as Row).target_type as EntityType, (row as Row).target_id as string);
  }
  for (const row of incoming.data ?? []) {
    push((row as Row).source_type as EntityType, (row as Row).source_id as string);
  }
  return byType;
}

/**
 * Article rows are stored per language, but the graph is language-neutral — an
 * edge points at a translation group, not at one language's row. So edges
 * record the ENGLISH row's id as the stable identifier, and this resolves it
 * to whichever language the reader asked for via translation_group_id.
 */
async function articlesInLanguage(
  ids: string[],
  language: Language,
  limitPerKind: number
): Promise<{ articles: PostSummary[]; events: PostSummary[]; legends: PostSummary[] }> {
  if (!ids.length) return { articles: [], events: [], legends: [] };

  const { data: groups } = await db
    .from("blog_articles")
    .select("translation_group_id")
    .in("id", ids);

  const groupIds = [...new Set((groups ?? []).map((g) => (g as Row).translation_group_id as string))];
  if (!groupIds.length) return { articles: [], events: [], legends: [] };

  const { data } = await db
    .from("blog_articles")
    .select(RELATED_SUMMARY_COLUMNS)
    .in("translation_group_id", groupIds)
    .eq("language", language)
    .eq("status", "published")
    .order("published_at", { ascending: false });

  const rows = (data ?? []) as unknown as PostSummary[];
  const pick = (kind: ContentKind) => rows.filter((r) => r.content_kind === kind).slice(0, limitPerKind);

  return { articles: pick("article"), events: pick("event"), legends: pick("legend") };
}

async function animalsByIds(ids: string[], language: Language, limit: number): Promise<AnimalSummary[]> {
  if (!ids.length) return [];
  const { data } = await db
    .from("blog_animal_translations")
    .select(`${ANIMAL_TR}, animal:animal_id!inner ( ${ANIMAL_SUMMARY_FACTS}, status )`)
    .eq("language", language)
    .in("animal_id", ids)
    .eq("animal.status", "published")
    .limit(limit);

  return (data ?? [])
    .map((r) => {
      const animal = one((r as Row).animal as Row | Row[] | null);
      return animal ? toAnimalSummary(animal, r as Row) : null;
    })
    .filter(Boolean) as AnimalSummary[];
}

async function comparisonsByIds(
  ids: string[],
  language: Language,
  limit: number
): Promise<ComparisonSummary[]> {
  if (!ids.length) return [];
  const { data } = await db
    .from("blog_comparison_translations")
    .select(`${COMPARISON_TR}, comparison:comparison_id!inner ( ${COMPARISON_FACTS}, status )`)
    .eq("language", language)
    .in("comparison_id", ids)
    .eq("comparison.status", "published")
    .limit(limit);

  const rows = (data ?? []).map((r) => ({
    tr: r as Row,
    cmp: one((r as Row).comparison as Row | Row[] | null),
  }));

  const names = await attachAnimalNames(
    language,
    rows.map(({ cmp }) => ({
      animal_a: one(cmp?.animal_a as Row | Row[] | null),
      animal_b: one(cmp?.animal_b as Row | Row[] | null),
    }))
  );

  return rows
    .filter(({ cmp }) => cmp)
    .map(({ tr, cmp }) => ({
      id: cmp!.id as string,
      slug: cmp!.slug as string,
      title: tr.title as string,
      translated_slug: tr.slug as string,
      summary: tr.summary as string,
      media: one(cmp!.media as AnimalMedia | AnimalMedia[] | null),
      image_alt: (tr.image_alt as string | null) ?? null,
      animal_a: buildComparisonAnimal(one(cmp!.animal_a as Row | Row[] | null), names),
      animal_b: buildComparisonAnimal(one(cmp!.animal_b as Row | Row[] | null), names),
    }));
}

/** Everything related to one entity, ready to render. */
export async function getRelatedEntities(
  type: EntityType,
  id: string,
  language: Language,
  limitPerKind = 6
): Promise<RelatedContent> {
  let byType: Map<EntityType, string[]>;
  try {
    byType = await neighbourIds(type, id);
  } catch {
    // A graph failure must never take down the page it decorates.
    return EMPTY_RELATED;
  }

  const [articleSets, animals, comparisons] = await Promise.all([
    articlesInLanguage(byType.get("article") ?? [], language, limitPerKind),
    animalsByIds(byType.get("animal") ?? [], language, limitPerKind),
    comparisonsByIds(byType.get("comparison") ?? [], language, limitPerKind),
  ]);

  return { ...articleSets, animals, comparisons };
}
