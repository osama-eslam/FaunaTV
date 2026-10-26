import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { animalGroupLabel } from "@/lib/i18n/taxonomy";
import ContentPage from "@/components/layout/ContentPage";
import { getChromeNav } from "@/lib/chromeServer";
import EmptyNotice from "@/components/ui/EmptyNotice";
import LegalPageShell from "@/components/legal/LegalPageShell";
import JsonLd from "@/components/seo/JsonLd";
import AnimalCard from "@/components/blog/AnimalCard";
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
  readStringParam,
  listingPath,
  SOCIAL_IMAGES,
} from "@/lib/seo/site";
import { collectionPageGraph } from "@/lib/seo/structuredData";
import {
  getAnimals,
  getAnimalGroups,
  animalsIndexPath,
  animalPath,
  ANIMALS_PAGE_SIZE,
  type AnimalList,
} from "../../blog/lib/knowledge";
import { safe } from "@/lib/data/safe";
import ContentUnavailable from "@/components/layout/ContentUnavailable";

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
  if (group) parts.push(animalGroupLabel(group, lang));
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
      images: SOCIAL_IMAGES,
    },
    twitter: { card: "summary_large_image", title, description, images: SOCIAL_IMAGES },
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

  const chrome = await getChromeNav(lang);

  // A read failure renders the fallback, never an empty grid: an empty 200 is
  // a soft 404 that a crawler would index as "this site has no animals". The
  // listing renders on each request, so the fallback is never cached.
  const result = await safe("animals listing", () =>
    Promise.all([getAnimals(lang, { page, group, pageSize: ANIMALS_PAGE_SIZE }), getAnimalGroups()])
  );
  if (result.error) return <ContentUnavailable lang={lang} />;
  const [listing, groups]: [AnimalList, Array<{ group: string; count: number }>] = result.data;

  // ?group=<unknown> and ?page=<past the end> are not pages of this listing.
  if (group && !groups.some((g) => g.group === group)) notFound();
  if (page > listing.totalPages) notFound();

  const animals = listing.animals;
  const groupLabel = group ? animalGroupLabel(group, lang) : null;

  // CollectionPage + ItemList + BreadcrumbList for exactly this view. The group
  // filter and the page number are both part of the path so the markup's URL
  // matches the canonical this same view declares in generateMetadata — a
  // JSON-LD `@id` that disagrees with the canonical is markup Google discards.
  const graph = collectionPageGraph({
    lang,
    path: listingPath(PATH, { group, page: page > 1 ? page : undefined }),
    name: groupLabel ? `${t.animalsTitle} — ${groupLabel}` : t.animalsTitle,
    description: clampDescription(t.animalsLede),
    trail: [{ name: t.animalsTitle }],
    startPosition: (page - 1) * ANIMALS_PAGE_SIZE + 1,
    items: animals.map((animal) => ({
      name: animal.common_name,
      path: animalPath(lang, animal.translated_slug),
      image: animal.media?.public_url,
    })),
  });

  return (
    <LegalPageShell chrome={chrome}>
      <JsonLd data={graph} />
      <ContentPage
        eyebrow={t.animalsEyebrow}
        title={t.animalsTitle}
        lede={t.animalsLede}
      >

        {groups.length > 0 && (
          <nav
            aria-label={t.animalGroupAll}
            className="mt-10 flex flex-wrap gap-2.5"
          >
            <Link
              href={animalsIndexPath(lang)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                !group
                  ? "chip-luxe-active"
                  : "chip-luxe"
              }`}
            >
              {t.animalGroupAll}
            </Link>
            {groups.map((g) => (
              <Link
                key={g.group}
                href={`${animalsIndexPath(lang)}?group=${encodeURIComponent(g.group)}`}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  group === g.group
                    ? "chip-luxe-active"
                    : "chip-luxe"
                }`}
              >
                {animalGroupLabel(g.group, lang)} <span className="opacity-60">({g.count})</span>
              </Link>
            ))}
          </nav>
        )}

        {animals.length === 0 ? (
          <EmptyNotice>{t.animalsEmpty}</EmptyNotice>
        ) : (
          <>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {animals.map((animal) => (
                <AnimalCard key={animal.id} animal={animal} language={lang} />
              ))}
            </div>

            {(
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
      </ContentPage>
    </LegalPageShell>
  );
}
