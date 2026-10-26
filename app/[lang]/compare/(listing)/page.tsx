import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { getChromeNav } from "@/lib/chromeServer";
import ContentPage from "@/components/layout/ContentPage";
import EmptyNotice from "@/components/ui/EmptyNotice";
import LegalPageShell from "@/components/legal/LegalPageShell";
import ComparisonCard from "@/components/blog/ComparisonCard";
import Pagination from "@/components/blog/Pagination";
import { getStrings } from "@/lib/i18n/strings";
import {
  SITE_NAME,
  clampDescription,
  languageAlternates,
  localizedPath,
  localizedUrl,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  resolveRouteLang,
  readPageParam,
  listingPath,
  SOCIAL_IMAGES,
} from "@/lib/seo/site";
import { collectionPageGraph } from "@/lib/seo/structuredData";
import {
  getComparisons,
  compareIndexPath,
  comparePath,
  COMPARISONS_PAGE_SIZE,
  type ComparisonList,
} from "../../blog/lib/knowledge";
import { safe } from "@/lib/data/safe";
import ContentUnavailable from "@/components/layout/ContentUnavailable";

/**
 * The animal comparisons index — same architecture as /animals: lives under
 * app/[lang]/, rewritten onto /ar or /en by next.config.ts, reusing the site
 * chrome and card/pagination components.
 */

/** Read on every request — literal, per Next 16 static segment-config analysis. */
export const revalidate = 0;

const PATH = "/compare";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const [{ lang: langParam }, query] = await Promise.all([params, searchParams]);
  const lang = resolveRouteLang(langParam);
  const t = getStrings(lang).knowledge;
  const description = clampDescription(t.compareLede);

  // Page 2 is not a duplicate of page 1, so it canonicalises to itself and
  // carries its own title — see listingPath() in lib/seo/site.ts.
  const page = readPageParam(query.page);
  const path = listingPath(PATH, { page: page > 1 ? page : undefined });
  const title =
    page > 1 ? `${t.compareTitle} — ${getStrings(lang).blog.pageSuffix(page)}` : t.compareTitle;

  return {
    title,
    description,
    alternates: {
      canonical: localizedPath(path, lang),
      languages: languageAlternates(path),
    },
    openGraph: {
      title: `${title} | ${SITE_NAME[lang]}`,
      description,
      url: localizedUrl(path, lang),
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE_ALTERNATE[lang],
      images: SOCIAL_IMAGES,
    },
    twitter: { card: "summary_large_image", title, description, images: SOCIAL_IMAGES },
  };
}

export default async function CompareIndexPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ lang: langParam }, query] = await Promise.all([params, searchParams]);
  const lang = resolveRouteLang(langParam);
  const t = getStrings(lang).knowledge;
  const page = readPageParam(query.page);

  const chrome = await getChromeNav(lang);

  // A database hiccup costs the listing, not the whole page.
  // A read failure throws rather than rendering an empty 200: that would be a
  // soft 404 a crawler indexes as an empty section, and a throwing render
  // keeps the last good page in the cache. A page past the end of the
  // listing, or a listing with nothing published, is a real 404.
  const result = await safe(`compare listing`, () => getComparisons(lang, { page, pageSize: COMPARISONS_PAGE_SIZE }));
  // Rendered on each request, so the fallback is never cached — the next
  // visit after the database is back gets the real listing.
  if (result.error) return <ContentUnavailable lang={lang} />;
  const listing: ComparisonList = result.data;
  if (listing.total === 0 || page > listing.totalPages) notFound();

  const comparisons = listing.comparisons;

  const graph = collectionPageGraph({
    lang,
    path: listingPath(PATH, { page: page > 1 ? page : undefined }),
    name: t.compareTitle,
    description: clampDescription(t.compareLede),
    trail: [{ name: t.compareTitle }],
    startPosition: (page - 1) * COMPARISONS_PAGE_SIZE + 1,
    items: comparisons.map((comparison) => ({
      name: comparison.title,
      path: comparePath(lang, comparison.translated_slug),
      image: comparison.media?.public_url,
    })),
  });

  return (
    <LegalPageShell chrome={chrome}>
      <JsonLd data={graph} />
      <ContentPage
        eyebrow={t.compareEyebrow}
        title={t.compareTitle}
        lede={t.compareLede}
      >

        {comparisons.length === 0 ? (
          <EmptyNotice>{t.compareEmpty}</EmptyNotice>
        ) : (
          <>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {comparisons.map((comparison) => (
                <ComparisonCard key={comparison.id} comparison={comparison} language={lang} vsLabel={t.compareVs} />
              ))}
            </div>

            {(
              <Pagination
                page={listing.page}
                totalPages={listing.totalPages}
                basePath={compareIndexPath(lang)}
                labels={{
                  previous: getStrings(lang).blog.previous,
                  next: getStrings(lang).blog.next,
                  status: getStrings(lang)
                    .blog.pageStatus.replace("{page}", String(listing.page))
                    .replace("{total}", String(listing.totalPages)),
                }}
              />
            )}
          </>
        )}
      </ContentPage>
    </LegalPageShell>
  );
}
