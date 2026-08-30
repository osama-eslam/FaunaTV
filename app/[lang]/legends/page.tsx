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
import { legendsIndexPath } from "../blog/lib/knowledge";

/**
 * The Wildlife Legends index — content_kind='legend' rows from the same
 * blog_articles table the blog itself reads. These are the individual
 * animals whose stories Fauna TV has documentaries about; WatchOnFaunaTv
 * appears on the detail page wherever faunatv_legend_slug is confirmed.
 */

/** Read on every request — literal, per Next 16 static segment-config analysis. */
export const revalidate = 0;

const PATH = "/legends";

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
  const description = clampDescription(t.legendsLede);

  // Page 2 is not a duplicate of page 1, so it canonicalises to itself and
  // carries its own title — see listingPath() in lib/seo/site.ts.
  const page = readPageParam(query.page);
  const path = listingPath(PATH, { page: page > 1 ? page : undefined });
  const title =
    page > 1 ? `${t.legendsTitle} — ${getStrings(lang).blog.pageSuffix(page)}` : t.legendsTitle;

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

export default async function LegendsIndexPage({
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
    listing = await getPosts(lang, page, PAGE_SIZE, "legend");
  } catch (error) {
    console.error("[legends] could not read the legend list", error);
  }

  const legends = listing?.posts ?? [];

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
            <Eyebrow label={t.legendsEyebrow} />
            <h1 className="mt-5 font-heading text-4xl font-black leading-tight text-white md:text-5xl">
              {t.legendsTitle}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-neutral-400">{t.legendsLede}</p>
          </header>

          {legends.length === 0 ? (
            <p className="mt-16 rounded-2xl border border-white/8 bg-surface px-6 py-14 text-center text-sm text-neutral-400">
              {t.legendsEmpty}
            </p>
          ) : (
            <>
              <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {legends.map((post) => (
                  <PostCard key={post.id} post={post} language={lang} />
                ))}
              </div>

              {listing && (
                <Pagination
                  page={listing.page}
                  totalPages={listing.totalPages}
                  basePath={legendsIndexPath(lang)}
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
