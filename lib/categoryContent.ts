import { supabase } from "@/lib/supabase";
import { CARD_COLUMNS_PUBLIC } from "@/lib/legendColumns";
import type { LegendCardRow } from "@/lib/cardProjection";

/**
 * The legends inside one category, for the category landing page.
 *
 * ------------------------------------------------------------------
 * Why this reads `legends` and nothing else
 * ------------------------------------------------------------------
 * The `legends` row is public by design — the card, the title, the poster and
 * the premium badge all need it, and the row carries no premium payload. The
 * things that *are* payload — chapters, videos, timeline — live in three
 * other tables behind `has_legend_access()` in RLS.
 *
 * So a listing page needs no access check of its own, and deliberately has
 * none: a non-subscriber is *supposed* to see that these items exist, with
 * their posters and their locked state. The lock is enforced one level down,
 * by the database, when someone opens the item. Adding a second check here
 * would be duplicated authorization logic that could drift from the real one.
 *
 * Ordering mirrors the homepage's convention — featured first, then newest —
 * so an editor's `is_featured` flag means the same thing on every surface.
 */
export async function getLegendsInCategory(slug: string): Promise<LegendCardRow[]> {
  const { data, error } = await supabase
    .from("legends")
    .select(CARD_COLUMNS_PUBLIC)
    .eq("category", slug)
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: false });

  // An empty list and a failed query render the same empty state, but they are
  // not the same event: the caller decides what to show, and a thrown error
  // here would take down a page that can legitimately have nothing in it.
  if (error || !data) return [];
  return data as LegendCardRow[];
}

/** How many legends sit in each category — drives shelf presence on the homepage. */
export async function getCategoryCounts(): Promise<Record<string, number>> {
  const { data, error } = await supabase.from("legends").select("category");
  if (error || !data) return {};

  const counts: Record<string, number> = {};
  for (const row of data as { category: string }[]) {
    counts[row.category] = (counts[row.category] ?? 0) + 1;
  }
  return counts;
}
