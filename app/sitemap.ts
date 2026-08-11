import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { LANGS, languageAlternates, localizedUrl } from "@/lib/seo/site";
import { legendBasePath } from "@/lib/seo/legendMetadata";
import { getCategories } from "@/lib/categories";
import { DOCUMENTS, legalPath } from "@/lib/legal/registry";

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

  const staticRoutes = [
    ...localizedEntries("/", { changeFrequency: "daily", priority: 1 }),
    // About Us and Contact Us. Not legal documents, so they are not in
    // DOCUMENTS and would otherwise never be submitted — and they are two of
    // the four pages a payment provider checks for, which makes being
    // crawlable and reachable part of what they are for.
    ...localizedEntries("/about", { changeFrequency: "yearly", priority: 0.5 }),
    ...localizedEntries("/contact", { changeFrequency: "yearly", priority: 0.5 }),
  ];

  // The Trust Center and every legal document. These are indexable on purpose:
  // an unfindable policy is not a published policy, and both AdSense review
  // and data-protection regulators expect to reach them from the sitemap.
  // `lastModified` comes from each document's own `updated` field, so a crawler
  // is told a policy changed exactly when its text did — not on every deploy.
  const legalRoutes = [
    ...localizedEntries("/legal", { changeFrequency: "monthly", priority: 0.5 }),
    ...DOCUMENTS.flatMap((doc) =>
      localizedEntries(legalPath(doc.slug), {
        lastModified: doc.updated,
        changeFrequency: "yearly",
        priority: 0.4,
      })
    ),
  ];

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

  /**
   * One entry per active category, in both languages.
   *
   * Only categories that actually contain something are listed. A section
   * created in the admin panel but not yet filled would otherwise be
   * submitted to crawlers as a page whose entire content is an empty state,
   * which is the classic thin-content signal — and it starts populating the
   * sitemap on its own the moment the first item is published, with no
   * deploy, which is the whole point of the category table.
   *
   * These are *page* URLs. No media URL enters the sitemap: the premium
   * payload lives in tables RLS withholds, and nothing here can reach it.
   */
  const populated = new Set((legends ?? []).map((legend) => legend.category));
  const categoryRoutes = (await getCategories())
    .filter((category) => populated.has(category.slug))
    .flatMap((category) =>
      localizedEntries(`/category/${category.slug}`, {
        changeFrequency: "weekly",
        priority: 0.6,
      })
    );

  return [
    ...staticRoutes,
    ...legalRoutes,
    ...categoryRoutes,
    ...legendRoutes,
    ...worldRoutes,
  ];
}
