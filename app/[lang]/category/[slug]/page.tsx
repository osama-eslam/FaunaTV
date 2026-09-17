import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryScreen from "@/components/category/CategoryScreen";
import { getCategories, getCategory, categoryName, categoryDescription } from "@/lib/categories";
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
} from "@/lib/seo/site";

/**
 * Cached and served from the edge, regenerated at most every five minutes.
 * It used to render on every request, so each crawler hit waited on a database
 * round-trip — slow responses are what make Googlebot lower its crawl rate.
 * Nothing on the page reads the visitor's session. The literal is required:
 * Next 16 evaluates segment config statically.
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
  const category = await getCategory(slug);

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

  return {
    title: { absolute: title },
    description,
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
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);

  const [category, categories] = await Promise.all([getCategory(slug), getCategories()]);

  // A real 404 rather than a 200 carrying "not found" copy — same guard as
  // the legend and world routes.
  if (!category) notFound();

  const rows = await getLegendsInCategory(category.slug);
  const items = rows.map((row) => toCard(row, lang, categories));

  return (
    <CategoryScreen
      name={categoryName(category, lang)}
      description={categoryDescription(category, lang)}
      items={items}
    />
  );
}
