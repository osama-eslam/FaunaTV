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
import { eventsIndexPath } from "../../blog/lib/knowledge";
import { safe } from "@/lib/data/safe";
import ContentUnavailable from "@/components/layout/ContentUnavailable";

/**
 * The Wildlife Events index — content_kind='event' rows from the same
 * blog_articles table the blog itself reads, same architecture as /blog.
 */

/** Read on every request — literal, per Next 16 static segment-config analysis. */
export const revalidate = 0;

const PATH = "/events";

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
  const description = clampDescription(t.eventsLede);

  // Page 2 is not a duplicate of page 1, so it canonicalises to itself and
  // carries its own title — see listingPath() in lib/seo/site.ts.
  const page = readPageParam(query.page);
  const path = listingPath(PATH, { page: page > 1 ? page : undefined });
  const title =
    page > 1 ? `${t.eventsTitle} — ${getStrings(lang).blog.pageSuffix(page)}` : t.eventsTitle;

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

export default async function EventsIndexPage({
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
  const result = await safe(`events listing`, () => getPosts(lang, page, PAGE_SIZE, "event"));
  // Rendered on each request, so the fallback is never cached — the next
  // visit after the database is back gets the real listing.
  if (result.error) return <ContentUnavailable lang={lang} />;
  const listing: PostList = result.data;
  if (listing.total === 0 || page > listing.totalPages) notFound();

  const events = listing.posts;

  return (
    <LegalPageShell chrome={chrome}>
      {/* CollectionPage + ItemList + BreadcrumbList for this exact page of the
          listing — see lib/seo/structuredData.ts. */}
      <JsonLd
        data={postListingGraph({
          lang,
          basePath: PATH,
          page,
          title: t.eventsTitle,
          lede: t.eventsLede,
          posts: events,
        })}
      />
      <ContentPage
        eyebrow={t.eventsEyebrow}
        title={t.eventsTitle}
        lede={t.eventsLede}
      >

        {events.length === 0 ? (
          <EmptyNotice>{t.eventsEmpty}</EmptyNotice>
        ) : (
          <>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((post) => (
                <PostCard key={post.id} post={post} language={lang} />
              ))}
            </div>

            {(
              <Pagination
                page={listing.page}
                totalPages={listing.totalPages}
                basePath={eventsIndexPath(lang)}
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
