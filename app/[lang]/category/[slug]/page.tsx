import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryScreen from "@/components/category/CategoryScreen";
import { getChromeNav } from "@/lib/chromeServer";
import LegalPageShell from "@/components/legal/LegalPageShell";
import OceanArchiveScreen from "@/components/ocean/OceanArchiveScreen";
import JsonLd from "@/components/seo/JsonLd";
import { getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { getOceanWorld } from "@/lib/ocean/content";
import { OCEAN_CATEGORY_SLUG } from "@/lib/ocean/marine";
import { animalPath, comparePath } from "@/app/[lang]/blog/lib/knowledge";
import { postPath } from "@/app/[lang]/blog/lib/blog";
import { collectionPageGraph } from "@/lib/seo/structuredData";
import { getCategories, getCategoryStrict, categoryName, categoryDescription } from "@/lib/categories";
import { safe } from "@/lib/data/safe";
import ContentUnavailable, { unavailableMetadata } from "@/components/layout/ContentUnavailable";
import { getLegendsInCategory } from "@/lib/categoryContent";
import { toCard } from "@/lib/cardProjection";
import {
  SITE_NAME,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  languageAlternates,
  localizedPath,
  localizedUrl,
  describe,
  resolveRouteLang,
  SOCIAL_IMAGES,
} from "@/lib/seo/site";

/**
 * Cached and served from the edge, regenerated at most every five minutes.
 *
 * Raised from five minutes. With ~1,200 detail pages, a five-minute window
 * meant the first visitor to any given page after five minutes of quiet paid
 * for a full cold re-render — measured at 1.7s for a blog article and 5.3s for
 * an animal profile, because each one re-runs its Supabase reads. Those cold
 * renders are what "the site hangs" felt like on a page nobody had opened
 * recently, and at this corpus size they were the common case rather than the
 * rare one.
 *
 * An hour is safe here because this is an archive: articles and species files
 * are written by scripts/blog-engine in batches, not edited continuously. When
 * something does need to go live immediately, revalidate it by tag rather than
 * shortening this window for every page on the site.
 *
 * Nothing on the page reads the visitor's session. The literal is required:
 * Next 16 evaluates segment config statically.
 *
 * Now five minutes again: the reads underneath are cached across requests on
 * their own (lib/cache/server.ts, the hourly feed cache), so a regeneration
 * inside that hour rebuilds from the data cache instead of re-running the
 * Supabase reads that made short windows slow.
 */
export const revalidate = 300;

/**
 * Empty on purpose: nothing is prerendered at build time, and every slug —
 * including one published after the deploy — renders on its first visit and
 * is then cached. Without this export a dynamic segment is never cached.
 */
export function generateStaticParams() {
  return [];
}

/**
 * The category landing page — one route for every section that exists now and
 * every section added later.
 *
 * ------------------------------------------------------------------
 * Why /category/[slug] and not /one-vs-one
 * ------------------------------------------------------------------
 * A top-level `app/[lang]/[slug]` segment would match `/premium`, `/login`,
 * `/legal` and `/profile` too, and Next resolves static segments first only
 * until someone adds a category slug that collides with a future page. The
 * prefix makes the namespace explicit and unbreakable, which matters more
 * here than three characters of URL — and it is the same shape `/world/[id]`
 * already uses for the site's other grouping.
 *
 * ------------------------------------------------------------------
 * Why there is no generateStaticParams
 * ------------------------------------------------------------------
 * Categories are editable from the admin panel at runtime. Pre-rendering the
 * list at build time would mean a section created on Tuesday 404s until the
 * next deploy — precisely the "no developer needed" requirement this design
 * exists to satisfy. The pages are dynamic and cheap: one cached category
 * lookup plus one indexed query.
 */

const NOT_FOUND_TITLE = { ar: "القسم غير موجود", en: "Section not found" } as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const categoryResult = await safe(`category ${slug}`, () => getCategoryStrict(slug));
  if (categoryResult.error) return unavailableMetadata(lang);
  const category = categoryResult.data;

  if (!category) {
    return {
      title: { absolute: `${NOT_FOUND_TITLE[lang]} — ${SITE_NAME[lang]}` },
      robots: { index: false, follow: true },
    };
  }

  const name = categoryName(category, lang);
  const basePath = `/category/${category.slug}`;
  const title = `${name} — ${SITE_NAME[lang]}`;
  // The category's own description when an editor wrote one, so the set of
  // section pages does not ship one identical snippet and get collapsed in
  // search results.
  const description = describe(lang, categoryDescription(category, lang) ?? name);

  /*
   * An empty section is `noindex`, and this is the single most consequential
   * line on the page.
   *
   * A category exists from the moment an editor creates it, and its first
   * legend arrives later. Until then its landing page is a masthead, a title
   * and the "nothing here yet" panel — under 150 characters of text, no items,
   * and nothing a reader would ever want from a search result. It was being
   * submitted as indexable, listed in the sitemap, and given a self-referencing
   * canonical, so Google was invited to index a shell.
   *
   * That is the shape of page Google's "low content" classifiers act on, and
   * publishing one on purpose is worse than publishing none: an indexed empty
   * page is a page whose quality the whole domain is measured against.
   *
   * `follow` stays on. The page still links to the sections that do have
   * content, and there is no reason to spend crawl equity on that link.
   *
   * The ocean section is exempt because it is not a legend grid at all — it
   * renders species files, comparisons and long reads from a second database,
   * so an empty `legends` query says nothing about whether that page has
   * content. Exempting it by slug keeps the branch in one place rather than
   * threading a flag through.
   *
   * A failed query collapses into the same answer. Indexing a page because the
   * database blinked is the wrong direction to fail in: at worst the page is
   * deindexed when the data comes back and re-crawled, whereas the alternative
   * publishes a shell that may stay indexed for months.
   */
  const isOcean = category.slug === OCEAN_CATEGORY_SLUG;
  const itemsResult = isOcean
    ? null
    : await safe(`category legends ${category.slug}`, () => getLegendsInCategory(category.slug));
  if (itemsResult?.error) return unavailableMetadata(lang);
  const items = itemsResult ? itemsResult.data : null;
  const isEmpty = items !== null && items.length === 0;

  return {
    title: { absolute: title },
    description,
    robots: isEmpty
      ? { index: false, follow: true }
      : { index: true, follow: true },
    alternates: {
      canonical: localizedPath(basePath, lang),
      languages: languageAlternates(basePath),
    },
    openGraph: {
      title,
      description,
      url: localizedUrl(basePath, lang),
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE_ALTERNATE[lang],
      images: SOCIAL_IMAGES,
    },
    twitter: { card: "summary_large_image", title, description, images: SOCIAL_IMAGES },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);

  const [categoryResult, categories] = await Promise.all([
    safe(`category ${slug}`, () => getCategoryStrict(slug)),
    getCategories(),
  ]);
  if (categoryResult.error) return <ContentUnavailable lang={lang} />;
  const category = categoryResult.data;

  // A real 404 rather than a 200 carrying "not found" copy — same guard as
  // the legend and world routes.
  if (!category) notFound();

  const name = categoryName(category, lang);

  /*
   * Both branches below now render inside `LegalPageShell`, so both need the
   * header and footer nav. Fetched once, here, rather than per branch.
   *
   * `cache()`d and shared: `getChromeNav()` reads the same fetch the ocean
   * aggregator does, so the two cost one set of queries between them, not two.
   */
  const chrome = await getChromeNav(lang);

  /*
   * The ocean section gets its own surface.
   *
   * ------------------------------------------------------------------
   * Why one category is special-cased here
   * ------------------------------------------------------------------
   * Every other category is a set of legends and nothing else, which the
   * shared grid presents perfectly well. Ocean is not: the site also holds
   * thirty-nine marine species files, six comparisons, and marine events,
   * extinctions and long reads — all of it in a second Supabase project, none
   * of it a legend, and none of it reachable from this page before now. A
   * generic component cannot show material that only one category has.
   *
   * The branch is deliberately the whole extent of the special case. It reads
   * a different aggregate and renders a different screen, and everything
   * around it — the 404 guard, the metadata, the revalidate window, the
   * canonical — is the same code every other section runs. A new category
   * created in the admin panel tomorrow still needs no deploy.
   */
  if (category.slug === OCEAN_CATEGORY_SLUG) {
    const feedResult = await safe("category feed", getHomeFeedForHydration);
    if (feedResult.error) return <ContentUnavailable lang={lang} />;
    const world = await getOceanWorld(lang, feedResult.data, {
      // A dedicated section page can carry more of each kind than a band on
      // the descent does — this is the page a reader came to the sea for.
      articles: 10,
      events: 10,
      extinct: 6,
      endangered: 6,
    });

    /*
     * The ItemList names every destination on the page, not just the legends.
     * That is the entire argument for this page existing: it is the one URL
     * that ties the site's marine material together, and a crawler should see
     * it linking outward to species files, comparisons and articles rather
     * than looking like a second copy of the legend listing.
     */
    const oceanJsonLd = collectionPageGraph({
      lang,
      path: `/category/${category.slug}`,
      name,
      description: describe(lang, categoryDescription(category, lang) ?? name),
      trail: [{ name }],
      items: [
        ...world.legends.map((item) => ({
          name: item.title,
          path: localizedPath(item.href, lang),
          image: item.image,
        })),
        ...world.species.map((item) => ({
          name: item.name,
          path: animalPath(lang, item.slug),
          image: item.image,
        })),
        ...world.duels.map((item) => ({
          name: item.title,
          path: comparePath(lang, item.slug),
          image: null,
        })),
        ...[...world.events, ...world.extinct, ...world.endangered, ...world.articles].map(
          (post) => ({
            name: post.title,
            path: postPath(lang, post.content_kind, post.slug),
            image: post.media?.public_url ?? null,
          })
        ),
      ],
    });

    return (
      <LegalPageShell chrome={chrome}>
        <JsonLd data={oceanJsonLd} />
        <OceanArchiveScreen
          name={name}
          description={categoryDescription(category, lang)}
          world={world}
          lang={lang}
        />
      </LegalPageShell>
    );
  }

  const rowsResult = await safe(`category legends ${category.slug}`, () =>
    getLegendsInCategory(category.slug)
  );
  if (rowsResult.error) return <ContentUnavailable lang={lang} />;
  const items = rowsResult.data.map((row) => toCard(row, lang, categories));

  /**
   * The ocean branch above already returns inside `LegalPageShell`, so it had
   * the site chrome and this one did not. Ten pages — five legend-backed
   * categories across both language trees — were rendering as a bare grid:
   *
   *   - no Header, so no primary nav, no search, no language switch;
   *   - no Footer, so not one catalog link and no ad unit either, since the
   *     footer placement lives in `Footer`;
   *   - `CategoryScreen` opens its own `<main>`, so the landmark itself was
   *     fine — it was everything around it that was missing.
   *
   * That combination is the exact shape AdSense's low-content review flags: a
   * page whose only links are the ones it happens to list, with no way onward
   * and no advertising technology anywhere in its source. `/category/battles`
   * took it furthest — zero rows, no chrome, a 141-character page.
   *
   * `LegalPageShell` is Header + children + Footer in a flex column and nothing
   * else, so reusing it here costs the category layout nothing; it is only the
   * name that reads oddly. `chrome` was already fetched for the ocean branch
   * above, so this adds no extra query.
   *
   * @see components/legal/LegalPageShell.tsx
   */

  /**
   * The category hubs were the last major page type on the site emitting no
   * structured data at all — no CollectionPage, no ItemList, no breadcrumb.
   * They are primary navigation and the entry point to a whole section, so to
   * a crawler they looked like ordinary prose pages that happen to contain
   * links, and a result for one showed its bare URL instead of a labelled
   * path.
   *
   * `collectionPageGraph` is the same helper the seven knowledge listings
   * already use, so a category hub is now described exactly the way /animals
   * and /blog are — including the `isPartOf` pointing at this language tree's
   * WebSite node rather than at a single shared one.
   */
  const jsonLd = collectionPageGraph({
    lang,
    path: `/category/${category.slug}`,
    name,
    description: describe(lang, categoryDescription(category, lang) ?? name),
    trail: [{ name }],
    items: items.map((item) => ({
      name: item.title,
      path: localizedPath(item.href, lang),
      image: item.image,
    })),
  });

  return (
    <LegalPageShell chrome={chrome}>
      <JsonLd data={jsonLd} />
      <CategoryScreen
        name={name}
        description={categoryDescription(category, lang)}
        items={items}
      />
    </LegalPageShell>
  );
}
