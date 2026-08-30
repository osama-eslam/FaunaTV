import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPageShell from "@/components/legal/LegalPageShell";
import PostCard from "@/components/blog/PostCard";
import Pagination from "@/components/blog/Pagination";
import Eyebrow from "@/components/ui/Eyebrow";
import Link from "@/components/ui/Link";
import { getStrings } from "@/lib/i18n/strings";
import { getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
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
} from "@/lib/seo/site";
import { blogBasePath, getPostsByTag, PAGE_SIZE, type PostList } from "../../lib/blog";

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

  const base = `${t.tagHeading}: ${slug}`;
  const title = page > 1 ? `${base} — ${t.pageSuffix(page)}` : base;
  const description = clampDescription(`${t.title} — ${slug}. ${t.lede}`);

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
    },
    twitter: { card: "summary_large_image", title, description },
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

  const feed = await getHomeFeedForHydration();

  let listing: PostList | null = null;
  try {
    listing = await getPostsByTag(lang, slug, page, PAGE_SIZE);
  } catch (error) {
    console.error(`[blog] could not read posts for tag "${slug}"`, error);
  }

  // A tag that matches nothing at all is a 404, not an empty page: an unknown
  // slug is a dead URL and should say so rather than return 200 with a shell.
  if (listing && listing.total === 0 && page === 1) notFound();

  const posts = listing?.posts ?? [];

  return (
    <LegalPageShell initialFeedData={feed}>
      <main className="relative z-10 flex-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-[0.15]"
          style={{
            background:
              "radial-gradient(ellipse 70% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
          }}
        />

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-28 pt-32 md:px-10 md:pt-44">
          <header className="max-w-3xl">
            <Eyebrow label={t.tagHeading} />
            <h1 className="mt-5 font-heading text-4xl font-black leading-tight text-white md:text-5xl">
              {posts[0] ? slug : slug}
            </h1>
            <Link
              href={blogBasePath(lang)}
              className="mt-5 inline-block text-sm font-semibold text-neutral-400 transition-colors hover:text-accent-gold"
            >
              {t.backToBlog}
            </Link>
          </header>

          {posts.length === 0 ? (
            <p className="mt-16 rounded-2xl border border-white/8 bg-surface px-6 py-14 text-center text-sm text-neutral-400">
              {listing ? t.emptyTag : t.unavailable}
            </p>
          ) : (
            <>
              <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <PostCard key={post.id} post={post} language={lang} />
                ))}
              </div>

              {listing && (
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
        </div>
      </main>
    </LegalPageShell>
  );
}
