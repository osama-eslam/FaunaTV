import type { ContentCategoryRow } from "@/lib/supabase";
import type { Language } from "@/lib/i18n/language";

/**
 * Categories, read from the database instead of compiled into the bundle.
 *
 * Before this, a category was a member of a TypeScript union and its label
 * lived in three separate hard-coded maps. This module is what replaces all
 * of that: one fetch, one shape, one label function, and adding a section
 * becomes an INSERT rather than a deploy.
 *
 * ------------------------------------------------------------------
 * Why a cache, and why this one
 * ------------------------------------------------------------------
 * The homepage builds a shelf per category, the sitemap resolves a path per
 * legend, and every card renders a label — all of which would otherwise ask
 * the database for the same seven rows repeatedly within a single render.
 * Categories change roughly never, so a short TTL is the right trade: it
 * removes the repetition without making an editor wait for a deploy to see a
 * rename. A request-scoped `cache()` would not help the client bundle, and a
 * build-time constant would defeat the entire point of the migration.
 */

export type Category = {
  slug: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string | null;
  descriptionEn: string | null;
  isPremiumByDefault: boolean;
  /**
   * False for a retired section. Retired categories are hidden from the admin
   * dropdown and from public shelves, but still resolve their label so the
   * legends already filed under them do not render a bare slug.
   */
  isActive: boolean;
  sortOrder: number;
  /** "R G B" for lib/worldTheme.ts, or null to fall back to the hash. */
  themeTint: string | null;
};

const SELECT =
  "id,name_ar,name_en,description_ar,description_en,default_is_premium,is_active,sort_order,theme_tint";

function toCategory(row: ContentCategoryRow): Category {
  return {
    slug: row.id,
    nameAr: row.name_ar,
    nameEn: row.name_en,
    descriptionAr: row.description_ar,
    descriptionEn: row.description_en,
    isPremiumByDefault: row.default_is_premium,
    isActive: row.is_active,
    sortOrder: row.sort_order,
    themeTint: row.theme_tint,
  };
}

/**
 * The four categories that existed before the table did.
 *
 * Used only when the fetch fails. A homepage that renders unlabelled shelves
 * because Supabase blinked is a worse outcome than one that briefly shows the
 * pre-migration set, and the three new sections are premium — omitting them
 * from a fallback render leaks nothing and breaks nothing.
 */
const FALLBACK: Category[] = [
  { slug: "predators", nameAr: "الشخصيات الأسطورية", nameEn: "Legendary Characters", descriptionAr: null, descriptionEn: null, isPremiumByDefault: false, isActive: true, sortOrder: 10, themeTint: null },
  { slug: "survival", nameAr: "قصص النجاة", nameEn: "Survival Stories", descriptionAr: null, descriptionEn: null, isPremiumByDefault: false, isActive: true, sortOrder: 20, themeTint: null },
  { slug: "ocean", nameAr: "أعماق المحيط", nameEn: "Ocean Depths", descriptionAr: null, descriptionEn: null, isPremiumByDefault: false, isActive: true, sortOrder: 30, themeTint: "86 176 214" },
  { slug: "battles", nameAr: "معارك الحياة البرية", nameEn: "Battles of the Wild", descriptionAr: null, descriptionEn: null, isPremiumByDefault: false, isActive: true, sortOrder: 40, themeTint: null },
];

const TTL_MS = 60_000;
let cache: { at: number; value: Category[] } | null = null;

/**
 * The Supabase client, fetched only when a query is actually about to run.
 *
 * This module is imported for its pure label helpers (`categoryName`,
 * `categoryNameBySlug`) by lib/cardProjection.ts, which every shelf card on
 * the site goes through. A static `import { supabase }` at the top therefore
 * pulled ~250KB of `@supabase/ssr` + `supabase-js` into the render-blocking
 * bundle of any page that renders a card — including the homepage, whose data
 * the server had already fetched and inlined. The two functions below are the
 * only things here that touch the network, both are already async, and both
 * are rare.
 */
async function client() {
  return (await import("@/lib/supabase")).supabase;
}

/** Active categories from the database, or a throw — never the FALLBACK. */
async function fetchActiveCategories(): Promise<Category[]> {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.value;

  const { data, error } = await (await client())
    .from("content_categories")
    .select(SELECT)
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error || !data) throw new Error(`categories: ${error?.message ?? "no data"}`);

  const value = (data as ContentCategoryRow[]).map(toCategory);
  cache = { at: Date.now(), value };
  return value;
}

/** Active categories, ascending by sort order. */
export async function getCategories(): Promise<Category[]> {
  try {
    return await fetchActiveCategories();
  } catch {
    // Deliberately not thrown: see FALLBACK above. A stale cache, if one
    // exists, beats the constant — it at least reflects reality once.
    return cache?.value ?? FALLBACK;
  }
}

/** Every category including retired ones — the admin panel's view. */
export async function getAllCategories(): Promise<Category[]> {
  const { data, error } = await (await client())
    .from("content_categories")
    .select(SELECT)
    .order("sort_order", { ascending: true });

  if (error || !data) return FALLBACK;
  return (data as ContentCategoryRow[]).map(toCategory);
}

export async function getCategory(slug: string): Promise<Category | null> {
  const all = await getCategories();
  return all.find((category) => category.slug === slug) ?? null;
}

/**
 * `getCategory` for the route that 404s on a miss: throws when the table is
 * unreachable instead of answering from FALLBACK, because a section missing
 * from the four-entry fallback is not a section that does not exist — a 404
 * served on that basis would be cached and get a live section deindexed.
 */
export async function getCategoryStrict(slug: string): Promise<Category | null> {
  const all = await fetchActiveCategories();
  return all.find((category) => category.slug === slug) ?? null;
}

/** The reader's label for a category. */
export function categoryName(category: Category, lang: Language): string {
  return lang === "en" ? category.nameEn : category.nameAr;
}

export function categoryDescription(category: Category, lang: Language): string | null {
  return lang === "en" ? category.descriptionEn : category.descriptionAr;
}

/**
 * Label for a bare slug, for the many call sites holding only `row.category`.
 *
 * Falls back to the slug itself rather than to an empty string: an unstyled
 * "one-vs-one" on a card is a legible bug, whereas a blank label looks like a
 * broken layout and hides the cause.
 */
export function categoryNameBySlug(
  categories: Category[],
  slug: string,
  lang: Language
): string {
  const match = categories.find((category) => category.slug === slug);
  return match ? categoryName(match, lang) : slug;
}

/** Clears the TTL cache. Called after an admin writes a category. */
export function invalidateCategoryCache(): void {
  cache = null;
}
