import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { LANGS, absoluteUrl, localizedPath } from "@/lib/seo/site";
import { legendBasePath } from "@/lib/seo/legendMetadata";
import { getCategories } from "@/lib/categories";
import { DOCUMENTS, legalPath } from "@/lib/legal/registry";
import { getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { bucketLegendsByWorld, slugifyWorldKey, worldGroupCandidates } from "@/lib/worldGrouping";
import {
  articlePath,
  getAllPublished,
  getPublishedTagSlugs,
  type ContentKind,
  type Language,
} from "./[lang]/blog/lib/blog";
import {
  animalPath,
  animalsIndexPath,
  comparePath,
  compareIndexPath,
  eventPath,
  eventsIndexPath,
  legendPath,
  legendsIndexPath,
  extinctIndexPath,
  extinctPath,
  endangeredIndexPath,
  endangeredPath,
  getAllPublishedAnimalSlugs,
  getAllPublishedComparisonSlugs,
} from "./[lang]/blog/lib/knowledge";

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
 * Percent-encode each path segment while leaving the separators alone.
 *
 * Every URL in this sitemap passes through here, for two reasons. Arabic
 * slugs become ASCII-safe percent sequences (a sitemap's <loc> must not carry
 * them raw), and characters with no legal presence in XML — &, <, > — are
 * encoded away too. That second half is load-bearing: Next's built-in sitemap
 * serializer writes `<loc>${url}</loc>` verbatim and never escapes, so a slug
 * containing `&` would otherwise emit invalid XML that Search Console rejects.
 * The three section sitemaps that are hand-built XML already did exactly this
 * (encodePath + escapeXml); the root sitemap now matches them.
 */
function encodePath(path: string): string {
  return path
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

function urlFor(path: string): string {
  return absoluteUrl(encodePath(path));
}

/** hreflang set for a page, every reference percent-encoded like the <loc>s. */
function alternatesFor(path: string): Record<string, string> {
  const ar = urlFor(path);
  const en = urlFor(localizedPath(path, "en"));
  return { ar, en, "x-default": ar };
}

/**
 * One entry per language per page, each carrying the complete reciprocal
 * hreflang set — including a self-reference.
 *
 * That reciprocity is a hard requirement, not a nicety: Google drops an
 * hreflang cluster entirely unless every URL in it is itself listed and points
 * back at all the others. This is used for every page whose Arabic and English
 * forms share the same slug (home, section indexes, categories, legends,
 * worlds, legal notices).
 */
function localizedEntries(path: string, rest: Entry): MetadataRoute.Sitemap {
  const languages = alternatesFor(path);
  return LANGS.map((lang) => ({
    url: urlFor(localizedPath(path, lang)),
    alternates: { languages },
    ...rest,
  }));
}

/**
 * Two entries — one per language — for a page whose Arabic and English slugs
 * genuinely differ (blog articles, animals, comparisons, tag archives).
 *
 * Each side points back at the other through the same shared hreflang set. A
 * language with no live translation is emitted solo, with x-default pointing
 * at itself rather than at a URL that would 404.
 */
function pairEntries(
  arPath: string | null,
  enPath: string | null,
  rest: Entry
): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  if (arPath) {
    const arUrl = urlFor(arPath);
    const enUrl = enPath ? urlFor(enPath) : arUrl;
    entries.push({
      url: arUrl,
      alternates: { languages: { ar: arUrl, en: enUrl, "x-default": arUrl } },
      ...rest,
    });
  }
  if (enPath) {
    const enUrl = urlFor(enPath);
    const arUrl = arPath ? urlFor(arPath) : enUrl;
    entries.push({
      url: enUrl,
      alternates: { languages: { ar: arUrl, en: enUrl, "x-default": arUrl } },
      ...rest,
    });
  }
  return entries;
}

type BlogRow = {
  slug: string;
  updated_at: string;
  published_at: string | null;
  content_kind: ContentKind;
  translation_group_id: string;
};

/**
 * The knowledge corpora's article-like rows (blog articles, events, legends),
 * paired across languages by translation_group_id — the same join the events
 * and legends section sitemaps use, and the reason slugs never have to be
 * guessed to line the two languages up.
 */
function blogContentRoutes(
  arRows: BlogRow[],
  enRows: BlogRow[],
  kind: ContentKind,
  pathFor: (lang: Language, slug: string) => string,
  rest: Entry
): MetadataRoute.Sitemap {
  const groups = new Map<string, { ar: BlogRow | null; en: BlogRow | null }>();
  const merge = (row: BlogRow, lang: "ar" | "en") => {
    if (row.content_kind !== kind) return;
    const group = groups.get(row.translation_group_id) ?? { ar: null, en: null };
    group[lang] = row;
    groups.set(row.translation_group_id, group);
  };
  for (const row of arRows) merge(row, "ar");
  for (const row of enRows) merge(row, "en");

  const routes: MetadataRoute.Sitemap = [];
  for (const { ar, en } of groups.values()) {
    const pick = ar ?? en;
    if (!pick) continue;
    routes.push(
      ...pairEntries(
        ar ? pathFor("ar", ar.slug) : null,
        en ? pathFor("en", en.slug) : null,
        { lastModified: pick.updated_at, ...rest }
      )
    );
  }
  return routes;
}

/**
 * Language-neutral fact rows with per-language translations (animals,
 * comparisons), paired by the shared id on both sides.
 */
function idPairedRoutes(
  arRows: Array<{ id: string; slug: string; updated_at: string }>,
  enRows: Array<{ id: string; slug: string; updated_at: string }>,
  pathFor: (lang: Language, slug: string) => string,
  rest: Entry
): MetadataRoute.Sitemap {
  const arById = new Map(arRows.map((row) => [row.id, row]));
  const enById = new Map(enRows.map((row) => [row.id, row]));

  const routes: MetadataRoute.Sitemap = [];
  for (const en of enRows) {
    const ar = arById.get(en.id);
    routes.push(
      ...pairEntries(
        ar ? pathFor("ar", ar.slug) : null,
        pathFor("en", en.slug),
        { lastModified: en.updated_at, ...rest }
      )
    );
  }
  for (const ar of arRows) {
    if (enById.has(ar.id)) continue;
    routes.push(
      ...pairEntries(pathFor("ar", ar.slug), null, {
        lastModified: ar.updated_at,
        ...rest,
      })
    );
  }
  return routes;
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
  // The same rule applies to the knowledge-project readers below, which throw
  // on their own errors: a sitemap missing a whole corpus is a broken sitemap.
  const failure = legendsRes.error ?? worldsRes.error;
  if (failure) {
    throw new Error(`sitemap: could not read content from Supabase — ${failure.message}`);
  }

  const legends = legendsRes.data;
  const worlds = worldsRes.data;

  // ------------------------------------------------------------------ //
  // Static pages and the structural section indexes                     //
  // ------------------------------------------------------------------ //
  const staticRoutes: MetadataRoute.Sitemap = [
    ...localizedEntries("/", { changeFrequency: "daily", priority: 1 }),
    // The knowledge section indexes — /animals, /en/animals and the rest.
    // These are the site's primary navigation and the "main root paths" that
    // must never be left out of the root sitemap. Their article-level corpora
    // are listed below and in their own section sitemaps, but the indexes
    // themselves are declared *here* so /sitemap.xml is complete on its own.
    ...localizedEntries(animalsIndexPath("ar"), { changeFrequency: "weekly", priority: 0.9 }),
    ...localizedEntries("/blog", { changeFrequency: "daily", priority: 0.9 }),
    ...localizedEntries(compareIndexPath("ar"), { changeFrequency: "weekly", priority: 0.9 }),
    ...localizedEntries(eventsIndexPath("ar"), { changeFrequency: "weekly", priority: 0.9 }),
    ...localizedEntries(legendsIndexPath("ar"), { changeFrequency: "weekly", priority: 0.9 }),
    ...localizedEntries(extinctIndexPath("ar"), { changeFrequency: "weekly", priority: 0.9 }),
    ...localizedEntries(endangeredIndexPath("ar"), { changeFrequency: "weekly", priority: 0.9 }),
    // About Us and Contact Us. Not legal documents, so they are not in
    // DOCUMENTS and would otherwise never be submitted.
    ...localizedEntries("/about", { changeFrequency: "yearly", priority: 0.5 }),
    ...localizedEntries("/contact", { changeFrequency: "yearly", priority: 0.5 }),
  ];

  // The Trust Center and every legal document. These are indexable on purpose:
  // an unfindable policy is not a published policy, and both AdSense review
  // and data-protection regulators expect to reach them from the sitemap.
  // `lastModified` comes from each document's own `updated` field, so a crawler
  // is told a policy changed exactly when its text did — not on every deploy.
  const legalRoutes: MetadataRoute.Sitemap = [
    ...localizedEntries("/legal", { changeFrequency: "monthly", priority: 0.6 }),
    ...DOCUMENTS.flatMap((doc) =>
      localizedEntries(legalPath(doc.slug), {
        lastModified: doc.updated,
        changeFrequency: "yearly",
        priority: 0.4,
      })
    ),
  ];

  // ------------------------------------------------------------------ //
  // Category hubs                                                       //
  // ------------------------------------------------------------------ //
  // Every active category is a structural hub (predators, survival, ocean,
  // battles, and any section added from the admin panel later) and is
  // published by the admin the moment it is marked active — so every active
  // one is listed, in both languages. Only retired categories are skipped;
  // they still resolve their labels but are hidden from navigation and from
  // the homepage's shelves, so submitting them would advertise a page the
  // site itself no longer links to.
  const categoryRoutes = (await getCategories()).flatMap((category) =>
    localizedEntries(`/category/${category.slug}`, {
      changeFrequency: "weekly",
      priority: 0.9,
    })
  );

  // ------------------------------------------------------------------ //
  // Legends — /legend/<slug>, with ocean-category rows at /ocean/<slug>   //
  // ------------------------------------------------------------------ //
  const legendRoutes = (legends ?? []).flatMap((legend) =>
    localizedEntries(legendBasePath(legend.category, legend.slug), {
      // The legends table stores only `created_at`, so that is the honest
      // best-available modified date — it beats omitting the tag entirely.
      lastModified: legend.created_at ?? undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  // ------------------------------------------------------------------ //
  // Worlds — explicit `worlds` rows and the legacy derived groupings      //
  // ------------------------------------------------------------------ //
  // `/world/<id>` resolves two kinds of world (see resolveWorld in
  // lib/seo/fetchForMetadata.ts): an explicit row addressed by uuid, and a
  // legacy grouping bucketed from legends sharing a `sub_category`. Both are
  // real, indexable pages; both are enumerated so the sitemap can never be
  // out of step with what the route actually serves. The legacy grouping uses
  // the exact same code path the route does, so the sitemap's set of world
  // URLs and the route's set of 200s are identical by construction.
  const worldRoutes = (worlds ?? []).flatMap((world) =>
    localizedEntries(`/world/${world.id}`, {
      lastModified: world.created_at ?? undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  const feed = await getHomeFeedForHydration();
  const premiumSlugs = new Set(
    feed.categories.filter((c) => c.isPremiumByDefault && c.isActive).map((c) => c.slug)
  );
  const legacyWorlds = bucketLegendsByWorld(worldGroupCandidates(feed.legends, premiumSlugs));
  const legacyWorldRoutes = [...legacyWorlds].flatMap(([key, items]) =>
    localizedEntries(`/world/${slugifyWorldKey(key)}`, {
      // The grouping has no timestamp of its own; the earliest legend in the
      // bucket is the closest thing to a creation date (rows arrive ordered by
      // created_at, exactly as resolveWorld reads them).
      lastModified: items[0]?.created_at ?? undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  // ------------------------------------------------------------------ //
  // Knowledge project — blog, events, legends, animals, comparisons, tags //
  // ------------------------------------------------------------------ //
  const [blogAr, blogEn, animalsAr, animalsEn, comparisonAr, comparisonEn, tagsAr, tagsEn] =
    await Promise.all([
      getAllPublished("ar"),
      getAllPublished("en"),
      getAllPublishedAnimalSlugs("ar"),
      getAllPublishedAnimalSlugs("en"),
      getAllPublishedComparisonSlugs("ar"),
      getAllPublishedComparisonSlugs("en"),
      getPublishedTagSlugs("ar"),
      getPublishedTagSlugs("en"),
    ]);

  // A tag slug is a language-neutral ASCII identifier, so unlike an article
  // the same slug serves both trees — but they are still two distinct URLs,
  // /blog/tag/x and /en/blog/tag/x. `pairEntries` takes fully-formed paths and
  // does not add the /en prefix itself (every other caller passes an
  // already-localised path from its own helper), so the English side has to be
  // localised here. Passing the bare slug path for both languages emitted the
  // Arabic URL twice, which deduplicated down to one and silently dropped
  // every English tag archive from the sitemap.
  const tagSlugs = [...new Set([...tagsAr, ...tagsEn])].sort();
  const tagRoutes = tagSlugs.flatMap((slug) =>
    pairEntries(
      tagsAr.includes(slug) ? `/blog/tag/${slug}` : null,
      tagsEn.includes(slug) ? localizedPath(`/blog/tag/${slug}`, "en") : null,
      { changeFrequency: "weekly", priority: 0.6 }
    )
  );

  return [
    ...staticRoutes,
    ...legalRoutes,
    ...categoryRoutes,
    ...legendRoutes,
    ...worldRoutes,
    ...legacyWorldRoutes,
    ...blogContentRoutes(blogAr, blogEn, "article", articlePath, {
      changeFrequency: "weekly",
      priority: 0.8,
    }),
    ...blogContentRoutes(blogAr, blogEn, "event", eventPath, {
      changeFrequency: "weekly",
      priority: 0.8,
    }),
    ...blogContentRoutes(blogAr, blogEn, "legend", legendPath, {
      changeFrequency: "weekly",
      priority: 0.8,
    }),
    ...blogContentRoutes(blogAr, blogEn, "extinct", extinctPath, {
      changeFrequency: "weekly",
      priority: 0.8,
    }),
    ...blogContentRoutes(blogAr, blogEn, "endangered", endangeredPath, {
      changeFrequency: "weekly",
      priority: 0.8,
    }),
    ...idPairedRoutes(animalsAr, animalsEn, animalPath, {
      changeFrequency: "weekly",
      priority: 0.8,
    }),
    ...idPairedRoutes(comparisonAr, comparisonEn, comparePath, {
      changeFrequency: "weekly",
      priority: 0.8,
    }),
    ...tagRoutes,
  ];
}