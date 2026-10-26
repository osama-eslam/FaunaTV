import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EmptyNotice from "@/components/ui/EmptyNotice";
import { getChromeNav } from "@/lib/chromeServer";
import ContentPage from "@/components/layout/ContentPage";
import LegalPageShell from "@/components/legal/LegalPageShell";
import PostCard from "@/components/blog/PostCard";
import Pagination from "@/components/blog/Pagination";
import Link from "@/components/ui/Link";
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
import {
  blogBasePath,
  getPostsByTag,
  getTag,
  tagName,
  PAGE_SIZE,
  MIN_INDEXABLE_TAG_ARTICLES,
  type PostList,
} from "../../lib/blog";
import { postListingGraph } from "../../lib/listingJsonLd";
import JsonLd from "@/components/seo/JsonLd";
import { safe, safeOr } from "@/lib/data/safe";
import ContentUnavailable from "@/components/layout/ContentUnavailable";

/**
 * Articles under one tag.
 *
 * Tags are stored as stable ASCII slugs with bilingual display names, so the
 * URL is the same in both languages while the heading reads in the reader's.
 * That is deliberate: a tag slug is an identifier, not content.
 */

/** Read on every request — literal, per Next 16 static segment-config analysis. */
export const revalidate = 0;

type Params = { lang: string; slug: string };

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const [{ lang: langParam, slug }, query] = await Promise.all([params, searchParams]);
  const lang = resolveRouteLang(langParam);
  const t = getStrings(lang).blog;

  // Page 2 is not a duplicate of page 1, so it canonicalises to itself and
  // carries its own title — see listingPath() in lib/seo/site.ts.
  const page = readPageParam(query.page);
  const path = listingPath(`/blog/tag/${slug}`, { page: page > 1 ? page : undefined });

  // The tag's display name in the reader's language, not the ASCII slug the
  // URL is keyed on — see getTag() in lib/blog.ts.
  const name = tagName(await safeOr(`tag ${slug}`, () => getTag(slug), null), lang, slug);

  // A tag with only one or two articles is a thin archive — see
  // MIN_INDEXABLE_TAG_ARTICLES. Shares the page's own query via `cache()`.
  // A failed read also lands on `noindex`: better to miss one crawl than to
  // index an archive whose contents could not be checked.
  const total = await getPostsByTag(lang, slug, page, PAGE_SIZE)
    .then((listing) => listing.total)
    .catch(() => 0);
  const indexable = total >= MIN_INDEXABLE_TAG_ARTICLES;

  const base = `${t.tagHeading}: ${name}`;
  const title = page > 1 ? `${base} — ${t.pageSuffix(page)}` : base;
  const description = clampDescription(`${t.title} — ${name}. ${t.lede}`);

  return {
    title,
    description,
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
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

export default async function BlogTagPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ lang: langParam, slug }, query] = await Promise.all([params, searchParams]);
  const lang = resolveRouteLang(langParam);
  const t = getStrings(lang).blog;
  const page = readPageParam(query.page);

  const chrome = await getChromeNav(lang);

  const result = await safe(`tag listing ${slug}`, () =>
    Promise.all([getPostsByTag(lang, slug, page, PAGE_SIZE), getTag(slug)])
  );
  // Rendered on each request, so the fallback is never cached.
  if (result.error) return <ContentUnavailable lang={lang} />;
  const [listing, tag]: [PostList, Awaited<ReturnType<typeof getTag>>] = result.data;
  const name = tagName(tag, lang, slug);

  // A tag that matches nothing, or a page past its end, is a 404 rather than
  // a 200 with an empty shell.
  if (listing.total === 0 || page > listing.totalPages) notFound();

  const posts = listing.posts;

  return (
    <LegalPageShell chrome={chrome}>
      {/* The archive is a collection of articles under one tag, and its
          breadcrumb runs Home → Blog → tag rather than stopping at Home. */}
      <JsonLd
        data={postListingGraph({
          lang,
          basePath: `/blog/tag/${slug}`,
          page,
          title: `${t.tagHeading}: ${name}`,
          lede: `${t.title} — ${name}. ${t.lede}`,
          posts,
          trail: [{ name: t.title, path: "/blog" }, { name }],
        })}
      />
      <ContentPage
        eyebrow={t.tagHeading}
        title={name}
        headerExtra={
          <Link
            href={blogBasePath(lang)}
            className="mt-5 inline-block text-body font-semibold text-neutral-400 transition-colors hover:text-accent-gold"
          >
            {t.backToBlog}
          </Link>
        }
      >
        {posts.length === 0 ? (
          <EmptyNotice>{listing ? t.emptyTag : t.unavailable}</EmptyNotice>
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
                basePath={`/blog/tag/${slug}`}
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
