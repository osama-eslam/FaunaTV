import type { Metadata } from "next";
import LegalPageShell from "@/components/legal/LegalPageShell";
import AnimalCard from "@/components/blog/AnimalCard";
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
  readStringParam,
  listingPath,
} from "@/lib/seo/site";
import {
  getAnimals,
  getAnimalGroups,
  animalsIndexPath,
  ANIMALS_PAGE_SIZE,
  type AnimalList,
} from "../blog/lib/knowledge";

/**
 * The animal encyclopedia index.
 *
 * Lives under app/[lang]/ like every other public page — next.config.ts
 * rewrites the unprefixed /animals onto /ar/animals internally, so the
 * address bar still reads /animals. Same architecture as /blog, reusing the
 * chrome (LegalPageShell) and card/pagination components rather than
 * duplicating them.
 */

/**
 * Read on every request. Written as a literal, not a re-export, because
 * Next 16 evaluates route segment config statically and rejects an imported
 * binding — see the identical note on every other blog-family route.
 */
export const revalidate = 0;

const PATH = "/animals";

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
  const description = clampDescription(t.animalsLede);

  // A group filter and a page number both change what this listing shows, so
  // both belong in the canonical — see listingPath() in lib/seo/site.ts.
  const page = readPageParam(query.page);
  const group = readStringParam(query.group);
  const path = listingPath(PATH, { group, page: page > 1 ? page : undefined });

  const parts = [t.animalsTitle];
  if (group) parts.push(group);
  if (page > 1) parts.push(getStrings(lang).blog.pageSuffix(page));
  const title = parts.join(" — ");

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

export default async function AnimalsIndexPage({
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
  const group = readStringParam(query.group);

  const feed = await getHomeFeedForHydration();

  // A database hiccup costs the listing, not the whole page — the header,
  // footer and every internal link out of here still render.
  let listing: AnimalList | null = null;
  let groups: Array<{ group: string; count: number }> = [];
  try {
    [listing, groups] = await Promise.all([
      getAnimals(lang, { page, group, pageSize: ANIMALS_PAGE_SIZE }),
      getAnimalGroups(),
    ]);
  } catch (error) {
    console.error("[animals] could not read the animal list", error);
  }

  const animals = listing?.animals ?? [];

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
            <Eyebrow label={t.animalsEyebrow} />
            <h1 className="mt-5 font-heading text-4xl font-black leading-tight text-white md:text-5xl">
              {t.animalsTitle}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-neutral-400">{t.animalsLede}</p>
          </header>

          {groups.length > 0 && (
            <nav
              aria-label={t.animalGroupAll}
              className="mt-10 flex flex-wrap gap-2 border-b border-white/8 pb-8"
            >
              <Link
                href={animalsIndexPath(lang)}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  !group
                    ? "bg-accent-gold text-background"
                    : "border border-white/12 text-neutral-300 hover:border-accent-gold/40 hover:text-accent-gold"
                }`}
              >
                {t.animalGroupAll}
              </Link>
              {groups.map((g) => (
                <Link
                  key={g.group}
                  href={`${animalsIndexPath(lang)}?group=${encodeURIComponent(g.group)}`}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize transition-colors ${
                    group === g.group
                      ? "bg-accent-gold text-background"
                      : "border border-white/12 text-neutral-300 hover:border-accent-gold/40 hover:text-accent-gold"
                  }`}
                >
                  {g.group} <span className="opacity-60">({g.count})</span>
                </Link>
              ))}
            </nav>
          )}

          {animals.length === 0 ? (
            <p className="mt-16 rounded-2xl border border-white/8 bg-surface px-6 py-14 text-center text-sm text-neutral-400">
              {t.animalsEmpty}
            </p>
          ) : (
            <>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {animals.map((animal) => (
                  <AnimalCard key={animal.id} animal={animal} language={lang} />
                ))}
              </div>

              {listing && (
                <Pagination
                  page={listing.page}
                  totalPages={listing.totalPages}
                  basePath={animalsIndexPath(lang)}
                  extraQuery={{ group }}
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
