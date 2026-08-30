import type { LegendCardRow } from "@/lib/cardProjection";

/**
 * The legacy "World" grouping — legends bucketed by `sub_category` rather than
 * by an explicit `worlds` row.
 *
 * This lives in its own module, and NOT in lib/useHomeFeed.ts, for the same
 * mechanical reason lib/legendColumns.ts does: useHomeFeed.ts is `"use client"`,
 * and a runtime value imported from a client module into a Server Component is
 * a client *reference*, not the value. `app/[lang]/world/[id]/page.tsx` is a
 * Server Component and has to resolve these ids to answer 200 vs 404, so the
 * logic has to be reachable from both sides.
 *
 * Correctness, not tidiness, is the point: the server route decides whether a
 * `/world/<id>` URL exists and the client screen decides what to render into
 * it. If the two ever disagreed about which ids exist, a valid world would 404
 * or a dead one would render an empty page.
 */

/** Sub-category groups smaller than this fold back into their parent category. */
export const MIN_GROUP_SIZE = 3;

/**
 * Canonical (always-Arabic) display names for the legacy `category` slugs —
 * used only as an internal grouping/ordering key so World ids, URLs and
 * ordering stay identical across languages. The user-facing label is
 * `categoryLabel(lang, category)` (lib/i18n/strings.ts); never this.
 */
export const CATEGORY_LABELS_AR: Record<string, string> = {
  predators: "الشخصيات الأسطورية",
  survival: "قصص النجاة",
  ocean: "أعماق المحيط",
  battles: "معارك الحياة البرية",
};

/**
 * A world id as it appears in a URL. Only whitespace is collapsed — Arabic is
 * left intact, so ids stay readable and, more importantly, stay byte-identical
 * to the ones already linked from the homepage and indexed by search engines.
 */
export function slugifyWorldKey(text: string): string {
  return text.trim().replace(/\s+/g, "-");
}

/** Always the Arabic source — a stable, language-independent bucketing/URL key. */
export function canonicalGroupKey(legend: LegendCardRow): string {
  // Falls back to the slug for any category created after CATEGORY_LABELS_AR
  // was written — categories are database rows now, and an undefined key here
  // would collapse every such legend into one unnamed world.
  return legend.sub_category?.trim() || CATEGORY_LABELS_AR[legend.category] || legend.category;
}

/**
 * The legends eligible for legacy world grouping: everything that is neither
 * category-sectioned nor a named legendary character (those get their own rail).
 */
export function worldGroupCandidates(
  legends: LegendCardRow[],
  premiumSlugs: ReadonlySet<string>
): LegendCardRow[] {
  return legends.filter(
    (legend) => !premiumSlugs.has(legend.category) && legend.category !== "predators"
  );
}

/**
 * Buckets candidates by their canonical key, folding any group below
 * `MIN_GROUP_SIZE` back into its parent category.
 *
 * Deterministic and unlocalized on purpose: this is the identity of the set of
 * worlds, which must not depend on the reader's language or on a shuffle seed.
 * Ordering and localization are applied by the caller.
 */
export function bucketLegendsByWorld(
  candidates: LegendCardRow[]
): Map<string, LegendCardRow[]> {
  const groups = new Map<string, LegendCardRow[]>();
  const addTo = (key: string, row: LegendCardRow) => {
    const bucket = groups.get(key);
    if (bucket) bucket.push(row);
    else groups.set(key, [row]);
  };

  for (const legend of candidates) addTo(canonicalGroupKey(legend), legend);

  for (const [key, items] of [...groups]) {
    if (items.length >= MIN_GROUP_SIZE) continue;
    groups.delete(key);
    for (const row of items) addTo(CATEGORY_LABELS_AR[row.category] || row.category, row);
  }

  return groups;
}

/**
 * Resolves a `/world/<id>` segment against the legacy grouping.
 *
 * Returns the bucket's canonical key and its rows, or null when the id names
 * no legacy world — which is what lets the route answer a real 404 instead of
 * throwing. Ids are compared after `decodeURIComponent`, because Next hands
 * dynamic segments back percent-encoded and these keys are Arabic.
 */
export function findLegacyWorld(
  legends: LegendCardRow[],
  premiumSlugs: ReadonlySet<string>,
  id: string
): { key: string; id: string; items: LegendCardRow[] } | null {
  let decoded = id;
  try {
    decoded = decodeURIComponent(id);
  } catch {
    // A malformed escape sequence is simply not a world id; compare raw.
  }

  const buckets = bucketLegendsByWorld(worldGroupCandidates(legends, premiumSlugs));
  for (const [key, items] of buckets) {
    if (slugifyWorldKey(key) === decoded) return { key, id: decoded, items };
  }
  return null;
}
