import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { SITE_URL } from "@/lib/seo/site";

export const revalidate = 3600;

// A plain, session-less anon client — this route runs server-side and only
// does public SELECTs, so it deliberately doesn't use the browser client
// from lib/supabase.ts (that one's storage adapter is browser-only).
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ data: legends }, { data: worlds }] = await Promise.all([
    supabase.from("legends").select("slug, category, created_at"),
    supabase.from("worlds").select("id, created_at"),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
  ];

  // Ocean-category legends live at /ocean/<slug> instead of /legend/<slug> —
  // matches the href logic in lib/useHomeFeed.ts.
  const legendRoutes: MetadataRoute.Sitemap = (legends ?? []).map((legend) => ({
    url: `${SITE_URL}/${legend.category === "ocean" ? "ocean" : "legend"}/${legend.slug}`,
    lastModified: legend.created_at ?? undefined,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const worldRoutes: MetadataRoute.Sitemap = (worlds ?? []).map((world) => ({
    url: `${SITE_URL}/world/${world.id}`,
    lastModified: world.created_at ?? undefined,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...legendRoutes, ...worldRoutes];
}
