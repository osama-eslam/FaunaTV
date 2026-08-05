import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { SITE_URL, languageAlternates } from "@/lib/seo/site";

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

  /**
   * Each entry lists the Arabic (unprefixed) URL and declares its English
   * sibling through `alternates.languages`, which Next renders as xhtml:link
   * hreflang tags. Listing the pair rather than two independent entries is
   * what tells a crawler these are translations of one page instead of
   * duplicate content.
   */
  const withAlternates = (
    path: string,
    rest: Omit<MetadataRoute.Sitemap[number], "url" | "alternates">
  ): MetadataRoute.Sitemap[number] => {
    const languages = languageAlternates(path);
    return {
      url: `${SITE_URL}${path === "/" ? "" : path}`,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languages).map(([code, href]) => [
            code,
            `${SITE_URL}${href === "/" ? "" : href}`,
          ])
        ),
      },
      ...rest,
    };
  };

  const staticRoutes: MetadataRoute.Sitemap = [
    withAlternates("/", { changeFrequency: "daily", priority: 1 }),
  ];

  // Ocean-category legends live at /ocean/<slug> instead of /legend/<slug> —
  // matches the href logic in lib/useHomeFeed.ts.
  const legendRoutes: MetadataRoute.Sitemap = (legends ?? []).map((legend) =>
    withAlternates(`/${legend.category === "ocean" ? "ocean" : "legend"}/${legend.slug}`, {
      lastModified: legend.created_at ?? undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  const worldRoutes: MetadataRoute.Sitemap = (worlds ?? []).map((world) =>
    withAlternates(`/world/${world.id}`, {
      lastModified: world.created_at ?? undefined,
      changeFrequency: "weekly",
      priority: 0.6,
    })
  );

  return [...staticRoutes, ...legendRoutes, ...worldRoutes];
}
