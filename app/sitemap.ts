import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import {
  LANGS,
  absoluteUrl,
  clampDescription,
  localizedPath,
  xDefaultUrl,
} from "@/lib/seo/site";
import { legendBasePath } from "@/lib/seo/legendMetadata";
import { escapeXml, xmlMediaUrl } from "@/lib/seo/sitemapXml";
import { getCategories } from "@/lib/categories";
import { getCategoryCounts } from "@/lib/categoryContent";
import { OCEAN_CATEGORY_SLUG } from "@/lib/ocean/marine";
import { DOCUMENTS, legalPath } from "@/lib/legal/registry";
import { getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { deferOnBuildFailure } from "@/lib/deferOnBuildFailure";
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
  type SitemapEntityRow,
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

/**
 * escapeXml is a no-op on today's output (encodePath leaves no `&`, `<` or `>`)
 * but keeps <loc> and hreflang safe if SITE_URL or the encoding ever changes.
 *
 * Everything else Next writes verbatim too — image URLs, video titles and
 * descriptions — and those are admin-supplied, so each is escaped where it is
 * built below. A hotlinked artwork URL with a raw `&` in its query string is
 * exactly what broke this sitemap in Search Console.
 */
function urlFor(path: string): string {
  return escapeXml(absoluteUrl(encodePath(path)));
}

/**
 * hreflang set for a page, every reference percent-encoded like the <loc>s.
 *
 * `x-default` comes from xDefaultUrl() rather than being decided here. The
 * same rule has to produce the same answer in the page's `<head>`, in the
 * section sitemaps (lib/seo/sitemapXml.ts) and here — an x-default that
 * differs between a sitemap and a page is a conflict Google resolves by
 * ignoring both.
 */
function alternatesFor(path: string): Record<string, string> {
  const ar = urlFor(path);
  const en = urlFor(localizedPath(path, "en"));
  return { ar, en, "x-default": xDefaultUrl({ ar, en })! };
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
  ar: Side,
  en: Side,
  rest: Entry
): MetadataRoute.Sitemap {
  const arPath = ar?.path ?? null;
  const enPath = en?.path ?? null;
  const entries: MetadataRoute.Sitemap = [];
  if (arPath) {
    const arUrl = urlFor(arPath);
    const enUrl = enPath ? urlFor(enPath) : arUrl;
    entries.push({
      url: arUrl,
      alternates: {
        languages: { ar: arUrl, en: enUrl, "x-default": xDefaultUrl({ ar: arUrl, en: enPath ? enUrl : undefined })! },
      },
      ...rest,
      ...imagesOf(ar),
    });
  }
  if (enPath) {
    const enUrl = urlFor(enPath);
    const arUrl = arPath ? urlFor(arPath) : enUrl;
    entries.push({
      url: enUrl,
      alternates: {
        languages: { ar: arUrl, en: enUrl, "x-default": xDefaultUrl({ ar: arPath ? arUrl : undefined, en: enUrl })! },
      },
      ...rest,
      ...imagesOf(en),
    });
  }
  return entries;
}

/**
 * One language's half of a pair: the path it is served at, plus the featured
 * image the page actually renders.
 *
 * The image is what makes this a `Side` rather than the bare path the previous
 * signature took. FaunaTV is a photography site, and until now not one of its
 * tens of thousands of sitemap URLs declared a single picture — so Google
 * Images had to discover every one of them by crawling the page and guessing
 * which `<img>` mattered. `images` on a sitemap entry is Google's own
 * image-sitemap extension and Next serializes it into the `image:` namespace
 * for us.
 */
type Side = { path: string; image?: string | null } | null;

/** `images` for an entry, or nothing at all when the row has no picture. */
function imagesOf(side: Side): { images?: string[] } {
  const loc = side?.image?.trim();
  return loc ? { images: [xmlMediaUrl(loc)] } : {};
}

type BlogRow = {
  slug: string;
  updated_at: string;
  published_at: string | null;
  content_kind: ContentKind;
  translation_group_id: string;
  image: { loc: string } | null;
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
        ar ? { path: pathFor("ar", ar.slug), image: ar.image?.loc } : null,
        en ? { path: pathFor("en", en.slug), image: en.image?.loc } : null,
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
  arRows: SitemapEntityRow[],
  enRows: SitemapEntityRow[],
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
        ar ? { path: pathFor("ar", ar.slug), image: ar.image?.loc } : null,
        { path: pathFor("en", en.slug), image: en.image?.loc },
        { lastModified: en.updated_at, ...rest }
      )
    );
  }
  for (const ar of arRows) {
    if (enById.has(ar.id)) continue;
    routes.push(
      ...pairEntries({ path: pathFor("ar", ar.slug), image: ar.image?.loc }, null, {
        lastModified: ar.updated_at,
        ...rest,
      })
    );
  }
  return routes;
}

type LegendRow = {
  id: string;
  slug: string;
  name: string | null;
  name_en: string | null;
  category: string;
  created_at: string | null;
  card_image_url: string | null;
  backdrop_image_url: string | null;
  desc_text: string | null;
  desc_text_en: string | null;
  is_premium: boolean | null;
};

type LegendVideoRow = {
  legend_id: string;
  title: string | null;
  title_en: string | null;
  youtube_id: string | null;
  youtube_id_en: string | null;
  poster_url: string | null;
  poster_url_en: string | null;
};

/**
 * `<video:video>` blocks for one legend page, **in the language of the URL
 * they are attached to**.
 *
 * The language argument is load-bearing. Every legend URL exists twice — the
 * unprefixed Arabic one and its /en counterpart — and a single shared set of
 * video entries would have described the English page with Arabic titles and
 * an Arabic synopsis, which is worse than declaring no video at all: it is a
 * page whose markup and visible content disagree. Each language reads its own
 * columns and falls back to the other only when its own is empty, because a
 * video with no title is dropped entirely.
 *
 * Google requires a title, a description and a thumbnail on every video entry,
 * plus at least one of content_loc/player_loc — so a row missing any of them is
 * skipped rather than emitted half-formed, which Search Console reports as an
 * error against the whole URL rather than against the one video.
 *
 * `requires_subscription` is honest about the premium tier: the gate in
 * lib/premium/legendGate.ts is real and RLS-enforced, and declaring a paywall
 * is what keeps a gated video eligible for a video result instead of being
 * flagged as cloaking when the crawler meets the lock the sitemap never
 * mentioned.
 */
function legendVideos(legend: LegendRow, videos: LegendVideoRow[], lang: (typeof LANGS)[number]) {
  const arabic = lang === "ar";
  const pageTitle = (arabic ? legend.name : legend.name_en) ?? legend.name_en ?? legend.name;
  const description =
    (arabic ? legend.desc_text : legend.desc_text_en) ?? legend.desc_text_en ?? legend.desc_text;
  const fallbackThumbnail = legend.card_image_url ?? legend.backdrop_image_url;
  if (!pageTitle || !description) return undefined;

  const seen = new Set<string>();
  const entries = [];
  for (const video of videos) {
    const id = (arabic ? video.youtube_id : video.youtube_id_en ?? video.youtube_id)?.trim();
    if (!id || seen.has(id)) continue;
    const thumbnail = (
      (arabic ? video.poster_url : video.poster_url_en ?? video.poster_url) ?? fallbackThumbnail
    )?.trim();
    if (!thumbnail) continue;
    seen.add(id);
    entries.push({
      title: escapeXml((arabic ? video.title : video.title_en ?? video.title)?.trim() || pageTitle),
      // Clamped before escaping, so an entity is never cut in half.
      description: escapeXml(clampDescription(description, 2048)),
      thumbnail_loc: xmlMediaUrl(thumbnail),
      player_loc: xmlMediaUrl(`https://www.youtube.com/embed/${encodeURIComponent(id)}`),
      family_friendly: "yes" as const,
      requires_subscription: legend.is_premium ? ("yes" as const) : ("no" as const),
      publication_date: legend.created_at ?? undefined,
    });
  }
  return entries.length ? entries : undefined;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [legendsRes, worldsRes, legendVideosRes] = await Promise.all([
    // The card and backdrop images ride along so each legend URL can declare
    // the artwork it actually shows. Name and description feed the video
    // entries' required title/description fields below.
    supabase
      .from("legends")
      .select(
        "id, slug, name, name_en, category, created_at, card_image_url, backdrop_image_url, desc_text, desc_text_en, is_premium"
      ),
    supabase.from("worlds").select("id, created_at"),
    // Videos are the whole point of a legend page, and none of them were
    // declared anywhere a crawler could see. A `<video:video>` block is what
    // makes a page eligible for a video result and for the Videos tab; without
    // one, Google has to infer the video from an iframe it may not render.
    supabase
      .from("legend_videos")
      .select("legend_id, title, title_en, youtube_id, youtube_id_en, poster_url, poster_url_en"),
  ]);

  // Fail loudly. Both queries used to be destructured straight to `data` and
  // read as `data ?? []`, so any error — an RLS change, an unreachable
  // database during the build — silently published a sitemap containing the
  // home page and nothing else, which reads to a crawler as "every other URL
  // was removed". A build that cannot enumerate the content should not ship.
  // The same rule applies to the knowledge-project readers below, which throw
  // on their own errors: a sitemap missing a whole corpus is a broken sitemap.
  const failure = legendsRes.error ?? worldsRes.error ?? legendVideosRes.error;
  if (failure) {
    await deferOnBuildFailure(failure);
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
    /*
     * The ocean section. Declared beside the knowledge indexes rather than
     * with the categories below, because it is one of them in every way that
     * matters here: a hub that gathers a subject across the whole corpus and
     * links outward to seven other indexes. `/category/ocean` is still listed
     * separately further down — the two are different pages with different
     * canonicals, and each declares the other's URL nowhere, so neither can be
     * read as a duplicate of the other.
     */
    ...localizedEntries("/ocean", { changeFrequency: "weekly", priority: 0.9 }),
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
  // one that actually has something on it is listed, in both languages.
  //
  // Two exclusions, both of which are the sitemap's half of a rule the page
  // itself also enforces in `generateMetadata`:
  //
  //   - Retired categories. They still resolve their labels but are hidden from
  //     navigation and from the homepage's shelves, so submitting them would
  //     advertise a page the site itself no longer links to.
  //
  //   - Active but empty categories. An editor creates a section before
  //     anything is filed under it, and until then its landing page is a
  //     masthead and a "nothing here yet" panel — around 150 characters, no
  //     items, nothing worth a search result. Submitting it here would put a
  //     URL in the sitemap whose page carries `noindex`, which is the one
  //     combination a crawler has to resolve and a sitemap exists to avoid.
  //
  // The ocean category is exempt from the second rule for the same reason the
  // page is: it renders species files, comparisons and articles from a second
  // database rather than a grid of legends, so an empty `legends` query says
  // nothing about whether that page has content.
  const categories = await getCategories();
  const legendCounts = await getCategoryCounts();
  const categoryRoutes = [
    ...categories
      .filter((category) => category.slug !== OCEAN_CATEGORY_SLUG)
      .filter((category) => (legendCounts[category.slug] ?? 0) > 0)
      .map((category) => `/category/${category.slug}`),
    // Ocean is exempt from the count filter above, but it is still only listed
    // while the category itself is active — `getCategories()` reads
    // `is_active = true`, so retiring the hub drops it from the sitemap here
    // rather than leaving a URL behind for a page that is on its way out.
    ...(categories.some((category) => category.slug === OCEAN_CATEGORY_SLUG)
      ? [`/category/${OCEAN_CATEGORY_SLUG}`]
      : []),
  ].flatMap((path) =>
    localizedEntries(path, {
      changeFrequency: "weekly",
      priority: 0.9,
    })
  );

  // ------------------------------------------------------------------ //
  // Legends — /legend/<slug>, with ocean-category rows at /ocean/<slug>   //
  // ------------------------------------------------------------------ //
  // Videos bucketed by the legend they belong to, so each legend page can
  // declare every video it embeds.
  const videosByLegend = new Map<string, LegendVideoRow[]>();
  for (const video of (legendVideosRes.data ?? []) as LegendVideoRow[]) {
    const bucket = videosByLegend.get(video.legend_id);
    if (bucket) bucket.push(video);
    else videosByLegend.set(video.legend_id, [video]);
  }

  const legendRoutes = (legends ?? []).flatMap((legend) => {
    const row = legend as LegendRow;
    // The card image first: it is the one the page leads with, and Google
    // treats the first image in an entry as the representative one. The
    // backdrop follows when it is a genuinely different file.
    const images = [row.card_image_url, row.backdrop_image_url]
      .map((url) => url?.trim())
      .filter((url): url is string => Boolean(url))
      .map(xmlMediaUrl);

    const path = legendBasePath(row.category, row.slug);
    const rowVideos = videosByLegend.get(row.id) ?? [];
    const languages = alternatesFor(path);

    // Not `localizedEntries`: that helper gives both languages one identical
    // payload, and the video blocks below differ per language.
    return LANGS.map((lang) => ({
      url: urlFor(localizedPath(path, lang)),
      alternates: { languages },
      // The legends table stores only `created_at`, so that is the honest
      // best-available modified date — it beats omitting the tag entirely.
      lastModified: row.created_at ?? undefined,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: [...new Set(images)],
      videos: legendVideos(row, rowVideos, lang),
    }));
  });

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
      tagsAr.includes(slug) ? { path: `/blog/tag/${slug}` } : null,
      tagsEn.includes(slug) ? { path: localizedPath(`/blog/tag/${slug}`, "en") } : null,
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