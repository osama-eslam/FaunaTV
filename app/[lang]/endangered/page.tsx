import type { Metadata } from "next";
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
  readPageParam,
  listingPath,
} from "@/lib/seo/site";
import { getPosts, PAGE_SIZE, type PostList } from "../blog/lib/blog";
import { endangeredIndexPath } from "../blog/lib/knowledge";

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
    },
    twitter: { card: "summary_large_image", title, description },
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

  const feed = await getHomeFeedForHydration();

  let listing: PostList | null = null;
  try {
    listing = await getPosts(lang, page, PAGE_SIZE, "endangered");
  } catch (error) {
    console.error("[endangered] could not read the endangered list", error);
  }

  const endangered = listing?.posts ?? [];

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
            <Eyebrow label={t.endangeredEyebrow} />
            <h1 className="mt-5 font-heading text-4xl font-black leading-tight text-white md:text-5xl">
              {t.endangeredTitle}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-neutral-400">{t.endangeredLede}</p>
          </header>

          {endangered.length === 0 ? (
            <p className="mt-16 rounded-2xl border border-white/8 bg-surface px-6 py-14 text-center text-sm text-neutral-400">
              {t.endangeredEmpty}
            </p>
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
        </div>
      </main>
    </LegalPageShell>
  );
}
