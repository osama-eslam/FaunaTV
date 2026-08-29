import type { Metadata } from "next";
import type { PostListResponse } from "@kc-cms/blog";
import LegalPageShell from "@/components/legal/LegalPageShell";
import PostCard from "@/components/blog/PostCard";
import Pagination from "@/components/blog/Pagination";
import Eyebrow from "@/components/ui/Eyebrow";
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
import { blog, BLOG_BASE_PATH, PAGE_SIZE } from "./lib/blog";

/**
 * The blog index.
 *
 * Lives under app/[lang]/ like every other page on the public site — that is
 * where the root layout is, and next.config.ts rewrites the unprefixed
 * `/blog` onto `/ar/blog` internally, so the address bar still reads `/blog`.
 * A tree at app/blog would have no root layout at all and would never be
 * reached through that rewrite.
 *
 * The articles themselves come from the CMS in whatever language they were
 * written in; only the chrome around them follows `lang`.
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = resolveRouteLang((await params).lang);
  const t = getStrings(lang).blog;
  const description = clampDescription(t.lede);

  return {
    title: t.title,
    description,
    alternates: {
      canonical: localizedPath(BLOG_BASE_PATH, lang),
      languages: languageAlternates(BLOG_BASE_PATH),
    },
    openGraph: {
      title: `${t.title} | ${SITE_NAME[lang]}`,
      description,
      url: localizedUrl(BLOG_BASE_PATH, lang),
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE_ALTERNATE[lang],
    },
    twitter: { card: "summary_large_image", title: t.title, description },
  };
}

/** `?page=` is one-based and anything unreadable falls back to the first page. */
function readPage(raw: string | string[] | undefined): number {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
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
  const page = readPage(query.page);

  const feed = await getHomeFeedForHydration();

  // A CMS outage should cost the reader the article list, not the whole page:
  // the header, the footer and every internal link out of here still render.
  // The failure is logged rather than swallowed silently.
  let listing: PostListResponse | null = null;
  try {
    listing = await blog.getPosts(page, PAGE_SIZE);
  } catch (error) {
    console.error("[blog] could not read the post list from the CMS", error);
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
            <Eyebrow label={t.eyebrow} />
            <h1 className="mt-5 font-heading text-4xl font-black leading-tight text-white md:text-5xl">
              {t.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-neutral-400">{t.lede}</p>
          </header>

          {posts.length === 0 ? (
            <p className="mt-16 rounded-2xl border border-white/8 bg-surface px-6 py-14 text-center text-sm text-neutral-400">
              {listing ? t.empty : t.unavailable}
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
                  basePath={BLOG_BASE_PATH}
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
