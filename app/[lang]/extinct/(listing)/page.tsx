import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { getChromeNav } from "@/lib/chromeServer";
import ContentPage from "@/components/layout/ContentPage";
import EmptyNotice from "@/components/ui/EmptyNotice";
import LegalPageShell from "@/components/legal/LegalPageShell";
import PostCard from "@/components/blog/PostCard";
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
import { postListingGraph } from "../../blog/lib/listingJsonLd";
import { getPosts, PAGE_SIZE, type PostList } from "../../blog/lib/blog";
import { extinctIndexPath } from "../../blog/lib/knowledge";
import { safe } from "@/lib/data/safe";
import ContentUnavailable from "@/components/layout/ContentUnavailable";

/**
 * The Extinct Animals index — content_kind='extinct' rows from the same
 * blog_articles table the blog itself reads, same architecture as /events.
 */

/** Read on every request — literal, per Next 16 static segment-config analysis. */
export const revalidate = 0;

const PATH = "/extinct";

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
  const description = clampDescription(t.extinctLede);

  const page = readPageParam(query.page);
  const path = listingPath(PATH, { page: page > 1 ? page : undefined });
  const title =
    page > 1 ? `${t.extinctTitle} — ${getStrings(lang).blog.pageSuffix(page)}` : t.extinctTitle;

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

export default async function ExtinctIndexPage({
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

  // A read failure throws rather than rendering an empty 200: that would be a
  // soft 404 a crawler indexes as an empty section, and a throwing render
  // keeps the last good page in the cache. A page past the end of the
  // listing, or a listing with nothing published, is a real 404.
  const result = await safe(`extinct listing`, () => getPosts(lang, page, PAGE_SIZE, "extinct"));
  // Rendered on each request, so the fallback is never cached — the next
  // visit after the database is back gets the real listing.
  if (result.error) return <ContentUnavailable lang={lang} />;
  const listing: PostList = result.data;
  if (listing.total === 0 || page > listing.totalPages) notFound();

  const extinct = listing.posts;

  return (
    <LegalPageShell chrome={chrome}>
      {/* CollectionPage + ItemList + BreadcrumbList for this exact page of the
          listing — see lib/seo/structuredData.ts. */}
      <JsonLd
        data={postListingGraph({
          lang,
          basePath: PATH,
          page,
          title: t.extinctTitle,
          lede: t.extinctLede,
          posts: extinct,
        })}
      />
      <ContentPage
        eyebrow={t.extinctEyebrow}
        title={t.extinctTitle}
        lede={t.extinctLede}
      >

        {extinct.length === 0 ? (
          <EmptyNotice>{t.extinctEmpty}</EmptyNotice>
        ) : (
          <>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {extinct.map((post) => (
                <PostCard key={post.id} post={post} language={lang} />
              ))}
            </div>

            {(
              <Pagination
                page={listing.page}
                totalPages={listing.totalPages}
                basePath={extinctIndexPath(lang)}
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
