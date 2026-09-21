import type { Metadata } from "next";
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
import { endangeredIndexPath } from "../../blog/lib/knowledge";

/**
 * The Endangered Animals index — content_kind='endangered' rows from the same
 * blog_articles table the blog itself reads, same architecture as /events.
 */

/** Read on every request — literal, per Next 16 static segment-config analysis. */
export const revalidate = 0;

const PATH = "/endangered";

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
  const description = clampDescription(t.endangeredLede);

  const page = readPageParam(query.page);
  const path = listingPath(PATH, { page: page > 1 ? page : undefined });
  const title =
    page > 1
      ? `${t.endangeredTitle} — ${getStrings(lang).blog.pageSuffix(page)}`
      : t.endangeredTitle;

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

export default async function EndangeredIndexPage({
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

  let listing: PostList | null = null;
  try {
    listing = await getPosts(lang, page, PAGE_SIZE, "endangered");
  } catch (error) {
    console.error("[endangered] could not read the endangered list", error);
  }

  const endangered = listing?.posts ?? [];

  return (
    <LegalPageShell chrome={chrome}>
      {/* CollectionPage + ItemList + BreadcrumbList for this exact page of the
          listing — see lib/seo/structuredData.ts. */}
      <JsonLd
        data={postListingGraph({
          lang,
          basePath: PATH,
          page,
          title: t.endangeredTitle,
          lede: t.endangeredLede,
          posts: endangered,
        })}
      />
      <ContentPage
        eyebrow={t.endangeredEyebrow}
        title={t.endangeredTitle}
        lede={t.endangeredLede}
      >

        {endangered.length === 0 ? (
          <EmptyNotice>{t.endangeredEmpty}</EmptyNotice>
        ) : (
          <>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {endangered.map((post) => (
                <PostCard key={post.id} post={post} language={lang} />
              ))}
            </div>

            {listing && (
              <Pagination
                page={listing.page}
                totalPages={listing.totalPages}
                basePath={endangeredIndexPath(lang)}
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
