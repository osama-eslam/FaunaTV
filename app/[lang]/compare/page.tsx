import type { Metadata } from "next";
import LegalPageShell from "@/components/legal/LegalPageShell";
import ComparisonCard from "@/components/blog/ComparisonCard";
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
import {
  getComparisons,
  compareIndexPath,
  COMPARISONS_PAGE_SIZE,
  type ComparisonList,
} from "../blog/lib/knowledge";

/**
 * The animal comparisons index — same architecture as /animals: lives under
 * app/[lang]/, rewritten onto /ar or /en by next.config.ts, reusing the site
 * chrome and card/pagination components.
 */

/** Read on every request — literal, per Next 16 static segment-config analysis. */
export const revalidate = 0;

const PATH = "/compare";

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
  const description = clampDescription(t.compareLede);

  // Page 2 is not a duplicate of page 1, so it canonicalises to itself and
  // carries its own title — see listingPath() in lib/seo/site.ts.
  const page = readPageParam(query.page);
  const path = listingPath(PATH, { page: page > 1 ? page : undefined });
  const title =
    page > 1 ? `${t.compareTitle} — ${getStrings(lang).blog.pageSuffix(page)}` : t.compareTitle;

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

export default async function CompareIndexPage({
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

  // A database hiccup costs the listing, not the whole page.
  let listing: ComparisonList | null = null;
  try {
    listing = await getComparisons(lang, { page, pageSize: COMPARISONS_PAGE_SIZE });
  } catch (error) {
    console.error("[compare] could not read the comparison list", error);
  }

  const comparisons = listing?.comparisons ?? [];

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
            <Eyebrow label={t.compareEyebrow} />
            <h1 className="mt-5 font-heading text-4xl font-black leading-tight text-white md:text-5xl">
              {t.compareTitle}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-neutral-400">{t.compareLede}</p>
          </header>

          {comparisons.length === 0 ? (
            <p className="mt-16 rounded-2xl border border-white/8 bg-surface px-6 py-14 text-center text-sm text-neutral-400">
              {t.compareEmpty}
            </p>
          ) : (
            <>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {comparisons.map((comparison) => (
                  <ComparisonCard key={comparison.id} comparison={comparison} language={lang} vsLabel={t.compareVs} />
                ))}
              </div>

              {listing && (
                <Pagination
                  page={listing.page}
                  totalPages={listing.totalPages}
                  basePath={compareIndexPath(lang)}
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
