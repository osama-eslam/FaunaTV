import type { LegendRow } from "@/lib/supabase";
import { pickNullableText, pickText } from "@/lib/i18n/pick";
import { categoryLabel } from "@/lib/i18n/strings";
import { categoryNameBySlug, type Category } from "@/lib/categories";
import type { Language } from "@/lib/i18n/language";

/**
 * The card contract, and the projection onto it.
 *
 * This lived in lib/useHomeFeed.ts until the category landing pages needed it.
 * That module is `"use client"`, and a Server Component importing a *function*
 * from a client module does not get the function — it gets a client reference,
 * and calling it fails with "Attempted to call toCard() from the server".
 * Same class of mistake as the column strings in lib/legendColumns.ts, whose
 * header documents the string half of it.
 *
 * So the projection lives here, in a module with no `"use client"` and no
 * hooks, and both sides import it. useHomeFeed re-exports it so the dozen
 * existing client call sites are unchanged.
 */

export type ShelfCardData = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  /** Small lineage label (sub-category) shown above the title on hover. */
  kicker: string;
  image: string;
  /** Full-bleed art driving the page-wide ambient layer while hovered. */
  backdrop: string;
  href: string;
  featured: boolean;
  /** Drives the Premium badge on the card. Display only — access is decided server-side. */
  isPremium: boolean;
};

export type LegendCardRow = Pick<
  LegendRow,
  | "id"
  | "slug"
  | "name"
  | "name_en"
  | "title"
  | "title_en"
  | "category"
  | "sub_category"
  | "sub_category_en"
  | "quote"
  | "quote_en"
  | "badge"
  | "badge_en"
  | "desc_text"
  | "desc_text_en"
  | "card_image_url"
  | "backdrop_image_url"
  | "is_featured"
  | "is_premium"
  | "created_at"
>;

/**
 * Where a legend's page lives.
 *
 * `ocean` keeps its own top-level route for the URLs already indexed under it.
 * Every other category — including every section added from the admin panel
 * after this — resolves to /legend/[slug], which is why a new category needs
 * no new route file.
 */
export function legendHref(row: Pick<LegendCardRow, "category" | "slug">): string {
  return row.category === "ocean" ? `/ocean/${row.slug}` : `/legend/${row.slug}`;
}

export function toCard(
  row: LegendCardRow,
  lang: Language,
  /**
   * Category rows, when the caller has them. Without this the kicker falls
   * back to `categoryLabel`, which only knows the four categories predating
   * `content_categories` — a card from an admin-created section would show its
   * raw slug. Optional so existing call sites keep working unchanged.
   */
  categories?: Category[]
): ShelfCardData {
  const quote = pickNullableText(lang, row.quote, row.quote_en);
  const categoryText = categories
    ? categoryNameBySlug(categories, row.category, lang)
    : categoryLabel(lang, row.category);

  return {
    id: row.id,
    title: pickText(lang, row.name, row.name_en),
    subtitle: quote?.trim() || pickText(lang, row.title, row.title_en),
    badge: pickNullableText(lang, row.badge, row.badge_en) ?? "",
    kicker:
      pickNullableText(lang, row.sub_category, row.sub_category_en)?.trim() ||
      categoryText,
    image: row.card_image_url,
    // No row carries a backdrop yet; the card art stands in until one is
    // uploaded, at which point the ambient layer upgrades on its own.
    backdrop: row.backdrop_image_url || row.card_image_url,
    href: legendHref(row),
    featured: row.is_featured,
    isPremium: row.is_premium,
  };
}
