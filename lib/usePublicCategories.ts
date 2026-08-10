"use client";

import { useEffect, useState } from "react";
import { supabase, type ContentCategoryRow } from "@/lib/supabase";
import type { Category } from "@/lib/categories";

/**
 * Active categories, for public surfaces in the browser.
 *
 * Separate from `useCategories` (admin) because the two want different sets:
 * the admin panel needs retired sections so an existing legend still shows the
 * category it is actually in, while the homepage must never render a rail for
 * a section that has been switched off.
 *
 * The result is module-cached for the tab's lifetime. Every card on the
 * homepage resolves a category label, and the homepage remounts on each client
 * navigation back to it — without this, that is one identical query per visit
 * for seven rows that change roughly never.
 */

const SELECT =
  "id,name_ar,name_en,description_ar,description_en,default_is_premium,is_active,sort_order,theme_tint";

const EMPTY: Category[] = [];

let cached: Category[] | null = null;
let inflight: Promise<Category[]> | null = null;

async function fetchOnce(): Promise<Category[]> {
  if (cached) return cached;
  // Collapses concurrent mounts onto one request rather than one each.
  inflight ??= (async () => {
    const { data, error } = await supabase
      .from("content_categories")
      .select(SELECT)
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    if (error || !data) {
      inflight = null;
      // Not cached: a transient failure should not disable premium rails for
      // the rest of the session.
      return EMPTY;
    }

    cached = (data as ContentCategoryRow[]).map((row) => ({
      slug: row.id,
      nameAr: row.name_ar,
      nameEn: row.name_en,
      descriptionAr: row.description_ar,
      descriptionEn: row.description_en,
      isPremiumByDefault: row.default_is_premium,
      isActive: row.is_active,
      sortOrder: row.sort_order,
      themeTint: row.theme_tint,
    }));
    return cached;
  })();

  return inflight;
}

export function usePublicCategories(): { categories: Category[] } {
  const [categories, setCategories] = useState<Category[]>(cached ?? EMPTY);

  useEffect(() => {
    if (cached) return;
    let cancelled = false;
    void fetchOnce().then((value) => {
      if (!cancelled) setCategories(value);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return { categories };
}
