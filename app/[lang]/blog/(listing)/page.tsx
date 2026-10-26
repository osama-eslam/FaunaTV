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
import { postListingGraph } from "../lib/listingJsonLd";
import { getPosts, PAGE_SIZE, type PostList } from "../lib/blog";
import { safe } from "@/lib/data/safe";
import ContentUnavailable from "@/components/layout/ContentUnavailable";

/**
 * The blog index.
 *
 * Lives under app/[lang]/ like every other page: that is where the root layout
 * is, and next.config.ts rewrites the unprefixed `/blog` onto `/ar/blog`
 * internally, so the address bar still reads `/blog`.
 *
 * Articles are per-language rows in the blog's own Supabase project, so this
 * listing shows Arabic articles on /blog and English ones on /en/blog. The two
 * are different articles, not two renderings of one.
 */

/**
 * Read on every request — see BLOG_REVALIDATE in ./lib/blog.
 *
 * Written as a literal, not a re-export of that constant, because Next 16
 * evaluates route segment config statically at build time: an imported binding
 * here fails the build with "Invalid segment configuration export detected".
 */
export const revalidate = 0;

const PATH = "/blog";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const [{ lang: langParam }, query] = await Promise.all([params, searchParams]);
  const lang = resolveRouteLang(langParam);
  const t = getStrings(lang).blog;
  const description = clampDescription(t.lede);

  // Page 2 is not a duplicate of page 1, so it canonicalises to itself and
  // carries its own title — see listingPath() in lib/seo/site.ts.
  const page = readPageParam(query.page);
  const path = listingPath(PATH, { page: page > 1 ? page : undefined });
  const title = page > 1 ? `${t.title} — ${t.pageSuffix(page)}` : t.title;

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

export default async function BlogIndexPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ lang: langParam }, query] = await Promise.all([params, searchParams]);
  const lang = resolveRouteLang(langParam);
  const t = getStrings(lang).blog;
  const page = readPageParam(query.page);

  const chrome = await getChromeNav(lang);

  // A database hiccup should cost the reader the article list, not the whole
  // page: header, footer and every internal link out of here still render.
  // A read failure throws rather than rendering an empty 200: that would be a
  // soft 404 a crawler indexes as an empty section, and a throwing render
  // keeps the last good page in the cache. A page past the end of the
  // listing, or a listing with nothing published, is a real 404.
  const result = await safe(`blog listing`, () => getPosts(lang, page, PAGE_SIZE));
  // Rendered on each request, so the fallback is never cached — the next
  // visit after the database is back gets the real listing.
  if (result.error) return <ContentUnavailable lang={lang} />;
  const listing: PostList = result.data;
  if (listing.total === 0 || page > listing.totalPages) notFound();

  const posts = listing.posts;

  return (
    <LegalPageShell chrome={chrome}>
      {/* CollectionPage + ItemList + BreadcrumbList for this exact page of the
          listing — see lib/seo/structuredData.ts. */}
      <JsonLd
        data={postListingGraph({
          lang,
          basePath: PATH,
          page,
          title: t.title,
          lede: t.lede,
          posts: posts,
        })}
      />
      <ContentPage
        eyebrow={t.eyebrow}
        title={t.title}
        lede={t.lede}
      >

        {posts.length === 0 ? (
          <EmptyNotice>{t.empty}</EmptyNotice>
        ) : (
          <>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} language={lang} />
              ))}
            </div>

            {(
              <Pagination
                page={listing.page}
                totalPages={listing.totalPages}
                basePath={PATH}
                labels={{
                  previous: t.previous,
                  next: t.next,
                  status: t.pageStatus
                    .replace("{page}", String(listing.page))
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
