import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { LANGS, languageAlternates, localizedUrl } from "@/lib/seo/site";
import { legendBasePath } from "@/lib/seo/legendMetadata";

export const revalidate = 3600;

// A plain, session-less anon client — this route runs server-side and only
// does public SELECTs, so it deliberately doesn't use the browser client
// from lib/supabase.ts (that one's storage adapter is browser-only).
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

type Entry = Omit<MetadataRoute.Sitemap[number], "url" | "alternates">;

/**
 * One sitemap entry per language per page, each carrying the complete
 * hreflang set — including a self-reference.
 *
 * That reciprocity is a hard requirement, not a nicety: Google drops an
 * hreflang cluster entirely unless every URL in it is itself listed and points
 * back at all the others. This previously emitted only the Arabic URL with
 * alternates pointing at both languages, so the English half of every pair was
 * annotated but never declared, and the whole set was liable to be ignored.
 */
function localizedEntries(path: string, rest: Entry): MetadataRoute.Sitemap {
  const languages = languageAlternates(path);
  return LANGS.map((lang) => ({
    url: localizedUrl(path, lang),
    alternates: { languages },
    ...rest,
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [legendsRes, worldsRes] = await Promise.all([
    supabase.from("legends").select("slug, category, created_at"),
    supabase.from("worlds").select("id, created_at"),
  ]);

  // Fail loudly. Both queries used to be destructured straight to `data` and
  // read as `data ?? []`, so any error — an RLS change, an unreachable
  // database during the build — silently published a sitemap containing the
  // home page and nothing else, which reads to a crawler as "every other URL
  // was removed". A build that cannot enumerate the content should not ship.
  const failure = legendsRes.error ?? worldsRes.error;
  if (failure) {
    throw new Error(`sitemap: could not read content from Supabase — ${failure.message}`);
  }

  const legends = legendsRes.data;
  const worlds = worldsRes.data;

  const staticRoutes = localizedEntries("/", { changeFrequency: "daily", priority: 1 });

  const legendRoutes = (legends ?? []).flatMap((legend) =>
    localizedEntries(legendBasePath(legend.category, legend.slug), {
      lastModified: legend.created_at ?? undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  const worldRoutes = (worlds ?? []).flatMap((world) =>
    localizedEntries(`/world/${world.id}`, {
      lastModified: world.created_at ?? undefined,
      changeFrequency: "weekly",
      priority: 0.6,
    })
  );

  return [...staticRoutes, ...legendRoutes, ...worldRoutes];
}
