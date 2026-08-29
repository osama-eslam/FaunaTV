import type { Metadata } from "next";
import type { PostListResponse } from "@kc-cms/blog";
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
} from "@/lib/seo/site";
import { blog, BLOG_BASE_PATH, PAGE_SIZE } from "../../lib/blog";

/**
 * Articles under one tag.
 *
 * The tag arrives URL-encoded (tags are free text in the CMS and may contain
 * spaces or non-Latin characters), so it is decoded once here and re-encoded
 * on the way back into any href.
 */

/**
 * Read the CMS on every request — see BLOG_REVALIDATE in ./lib/blog.
 *
 * Written as a literal, not as a re-export of that constant, because Next 16
 * evaluates route segment config statically at build time: an imported binding
 * here fails the build with "Invalid segment configuration export detected".
 * If the policy changes, change it in lib/blog.ts and in all four routes.
 */
export const revalidate = 0;

type Params = { lang: string; slug: string };

function tagPath(tag: string): string {
  return `${BLOG_BASE_PATH}/tag/${encodeURIComponent(tag)}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const t = getStrings(lang).blog;
  const tag = decodeURIComponent(slug);

  const title = `${t.tagHeading}: ${tag}`;
  const description = clampDescription(`${t.title} — ${tag}. ${t.lede}`);
  const path = tagPath(tag);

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

/** `?page=` is one-based and anything unreadable falls back to the first page. */
function readPage(raw: string | string[] | undefined): number {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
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
  const tag = decodeURIComponent(slug);
  const page = readPage(query.page);

  const feed = await getHomeFeedForHydration();

  // Same reasoning as the index: a CMS outage costs the listing, not the page.
  let listing: PostListResponse | null = null;
  try {
    listing = await blog.getPostsByTag(tag, page, PAGE_SIZE);
  } catch (error) {
    console.error(`[blog] could not read posts for tag "${tag}" from the CMS`, error);
  }

  const posts = listing?.data ?? [];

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
              {tag}
            </h1>
            <Link
              href={BLOG_BASE_PATH}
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
                  <PostCard key={post.slug} post={post} locale={lang} />
                ))}
              </div>

              {listing && (
                <Pagination
                  pagination={listing.pagination}
                  basePath={tagPath(tag)}
                  labels={{
                    previous: t.previous,
                    next: t.next,
                    status: t.pageStatus
                      .replace("{page}", String(listing.pagination.page))
                      .replace("{total}", String(listing.pagination.totalPages)),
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
