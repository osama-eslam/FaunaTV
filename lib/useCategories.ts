"use client";

import { useEffect, useState } from "react";
import { supabase, type ContentCategoryRow } from "@/lib/supabase";
import type { Category } from "@/lib/categories";

/**
 * Categories for the admin panel, in the browser.
 *
 * lib/categories.ts is the server-side reader; this is its client twin. The
 * two are separate because that module's TTL cache is a module-level value —
 * useful on a server that handles many requests, meaningless in a tab that
 * mounts one component, and a memory leak waiting to happen if shared.
 *
 * Reads the full set including retired categories: an editor looking at an
 * existing legend needs to see the category it is actually in, even after
 * that section has been deactivated for new content. RLS grants the wider
 * read only to admins holding `can_edit_legends`, so a public caller landing
 * here still sees only the active ones.
 */
export function useCategories(): { categories: Category[]; loading: boolean } {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      const { data, error } = await supabase
        .from("content_categories")
        .select(
          "id,name_ar,name_en,description_ar,description_en,default_is_premium,is_active,sort_order,theme_tint"
        )
        .order("sort_order", { ascending: true });

      if (cancelled) return;

      if (!error && data) {
        setCategories(
          (data as ContentCategoryRow[]).map((row) => ({
            slug: row.id,
            nameAr: row.name_ar,
            nameEn: row.name_en,
            descriptionAr: row.description_ar,
            descriptionEn: row.description_en,
            isPremiumByDefault: row.default_is_premium,
            isActive: row.is_active,
            sortOrder: row.sort_order,
            themeTint: row.theme_tint,
          }))
        );
      }
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return { categories, loading };
}
