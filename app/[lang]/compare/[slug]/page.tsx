import type { Metadata } from "next";
import Image from "next/image";
import { getChromeNav } from "@/lib/chromeServer";
import LegalPageShell from "@/components/legal/LegalPageShell";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbList } from "@/lib/seo/structuredData";
import Link from "@/components/ui/Link";
import Badge from "@/components/ui/Badge";
import RelatedRail from "@/components/blog/RelatedRail";
import WatchOnFaunaTv from "@/components/blog/WatchOnFaunaTv";
import { getStrings } from "@/lib/i18n/strings";
import { ORGANIZATION_ID, contentRights, websiteId } from "@/lib/seo/entity";
import {
  canonicalUrl,
  openGraphFor,
  pairAlternates,
  resolveRouteLang,
  twitterFor,
} from "@/lib/seo/site";
import {
  animalPath,
  comparePath,
  compareIndexPath,
  getComparison,
  getComparisonTranslation,
  entityGone,
  getRelatedEntities,
  type AnimalSummary,
} from "../../blog/lib/knowledge";
import { safe } from "@/lib/data/safe";
import { comparisonIsSubstantial, substanceRobots } from "@/lib/seo/contentQuality";
import ContentUnavailable, { unavailableMetadata } from "@/components/layout/ContentUnavailable";

/**
 * Cached and served from the edge, regenerated at most every five minutes.
 *
 * Raised from five minutes. With ~1,200 detail pages, a five-minute window
 * meant the first visitor to any given page after five minutes of quiet paid
 * for a full cold re-render — measured at 1.7s for a blog article and 5.3s for
 * an animal profile, because each one re-runs its Supabase reads. Those cold
 * renders are what "the site hangs" felt like on a page nobody had opened
 * recently, and at this corpus size they were the common case rather than the
 * rare one.
 *
 * An hour is safe here because this is an archive: articles and species files
 * are written by scripts/blog-engine in batches, not edited continuously. When
 * something does need to go live immediately, revalidate it by tag rather than
 * shortening this window for every page on the site.
 *
 * Nothing on the page reads the visitor's session. The literal is required:
 * Next 16 evaluates segment config statically.
 *
 * Now five minutes: the read underneath is cached across requests
 * (blogCached in app/[lang]/blog/lib/blog.ts), so a regeneration mostly
 * rebuilds from the data cache instead of re-running the Supabase reads that
 * made short windows slow. The short window bounds how long a page rendered
 * during an outage can stay cached.
 */
export const revalidate = 300;

/**
 * Empty on purpose: nothing is prerendered at build time, and every slug —
 * including one published after the deploy — renders on its first visit and
 * is then cached. Without this export a dynamic segment is never cached.
 */
export function generateStaticParams() {
  return [];
}

type Params = { lang: string; slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const result = await safe(`comparison ${slug}`, () => getComparison(lang, decodeURIComponent(slug)));
  if (result.error) return unavailableMetadata(lang);
  const comparison = result.data;
  if (!comparison) return {};

  const title = comparison.seo_title ?? comparison.title;
  const description = comparison.seo_description ?? comparison.summary;

  // Canonical is computed, never read from the row's `canonical_url` column:
  // that column was generated against a different host. See canonicalUrl().
  const canonical = canonicalUrl(comparePath(lang, comparison.translated_slug));

  const otherLang = lang === "en" ? "ar" : "en";
  const other = await getComparisonTranslation(comparison.id, otherLang);

  const languages = pairAlternates({
    [lang]: canonical,
    ...(other ? { [otherLang]: canonicalUrl(comparePath(otherLang, other.slug)) } : {}),
  } as { ar?: string; en?: string });

  const images = comparison.media?.public_url
    ? [{ url: comparison.media.public_url, alt: comparison.image_alt ?? comparison.title }]
    : null;

  return {
    title,
    description,
    // Thin comparisons are noindex (and so ad-free) until expanded — see
    // lib/seo/contentQuality.ts.
    robots: substanceRobots(comparisonIsSubstantial(lang, comparison as unknown as Record<string, unknown>)),
    alternates: { canonical, languages },
    openGraph: openGraphFor({
      lang,
      title,
      description,
      url: canonical,
      type: "article",
      images,
      publishedTime: comparison.published_at,
      modifiedTime: comparison.updated_at,
    }),
    twitter: twitterFor({ title, description, images }),
    keywords: comparison.keywords?.length ? comparison.keywords : undefined,
  };
}

function ProseSection({ heading, text }: { heading?: string; text: string | null }) {
  if (!text) return null;
  return (
    <section className="mt-10">
      {heading && <h2 className="font-heading text-xl font-bold text-white">{heading}</h2>}
      <p className="mt-3 text-sm leading-relaxed text-neutral-300">{text}</p>
    </section>
  );
}

/** One side of the "vs" header — links out to the full animal profile rather than duplicating its facts. */
function AnimalSide({ animal, language }: { animal: AnimalSummary | null; language: "en" | "ar" }) {
  if (!animal) return <div className="flex-1" />;
  return (
    <Link href={animalPath(language, animal.translated_slug)} className="group flex-1">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-edge-hairline bg-white/[0.03]">
        {animal.media?.public_url ? (
          <Image
            src={animal.media.public_url}
            alt={animal.image_alt ?? ""}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-cine group-hover:scale-[1.03]"
          />
        ) : (
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-accent-gold/12 to-transparent" />
        )}
        {animal.conservation_status && (
          <Badge tone="solid" className="absolute end-3 top-3">
            {animal.conservation_status}
          </Badge>
        )}
      </div>
      <h2 className="mt-4 font-heading text-xl font-bold text-white transition-colors group-hover:text-accent-gold">
        {animal.common_name}
      </h2>
      {animal.scientific_name && <p className="mt-1 text-xs italic text-neutral-500">{animal.scientific_name}</p>}
    </Link>
  );
}

export default async function ComparisonProfilePage({ params }: { params: Promise<Params> }) {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const t = getStrings(lang).knowledge;

  const [result, chrome] = await Promise.all([
    safe(`comparison ${slug}`, () => getComparison(lang, decodeURIComponent(slug))),
    getChromeNav(lang),
  ]);
  if (result.error) return <ContentUnavailable lang={lang} />;
  const found = result.data;

  // A slug that no longer resolves is either renamed — 308 to its new URL, so
  // the Arabic-slug corpus retired in migration 0004 keeps its inbound links —
  // or genuinely gone, and then a real 404 rather than a soft-404 page
  // carrying "not found" text.
  const comparison = found ?? (await entityGone("comparison", lang, decodeURIComponent(slug)));

  const related = await getRelatedEntities("comparison", comparison.id, lang);

  // Same computed canonical the <link rel="canonical"> uses, so the markup and
  // the tag can never disagree. See canonicalUrl().
  const canonical = canonicalUrl(comparePath(lang, comparison.translated_slug));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#comparison`,
        name: comparison.title,
        description: comparison.seo_description ?? comparison.summary,
        url: canonical,
        image: comparison.media?.public_url ?? undefined,
        // These three were missing entirely, which left the comparison corpus
        // as the only section whose pages declared no language and no owner.
        inLanguage: lang,
        isPartOf: { "@id": websiteId(lang) },
        publisher: { "@id": ORGANIZATION_ID },
        ...contentRights(lang),
        datePublished: comparison.published_at ?? undefined,
        dateModified: comparison.updated_at,
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
        /**
         * The two species being compared, each typed as a taxon and each
         * pointing at its own profile page through `url`.
         *
         * The `url` is the part that matters beyond markup tidiness: it turns
         * every comparison into a machine-readable edge between two animal
         * pages, so the species graph is legible to a crawler that only ever
         * parses JSON-LD and never follows an anchor.
         */
        about: [comparison.animal_a, comparison.animal_b]
          .filter((a): a is AnimalSummary => Boolean(a))
          .map((a) => ({
            "@type": "Thing",
            additionalType: "https://schema.org/Taxon",
            name: a.common_name,
            alternateName: a.scientific_name ?? undefined,
            url: canonicalUrl(animalPath(lang, a.translated_slug)),
            image: a.media?.public_url ?? undefined,
          })),
      },
      breadcrumbList(
        lang,
        [
          { name: getStrings(lang).knowledge.compareTitle, path: "/compare" },
          { name: comparison.title },
        ],
        `${canonical}#breadcrumb`
      ),
    ],
  };

  return (
    <LegalPageShell chrome={chrome}>
      <JsonLd data={jsonLd} />

      <main className="relative z-10 flex-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-[0.15]"
          style={{
            background:
              "radial-gradient(ellipse 70% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
          }}
        />

        <article className="relative mx-auto w-full max-w-4xl px-6 pb-28 pt-32 md:px-10 md:pt-44">
          <Link
            href={compareIndexPath(lang)}
            className="text-micro font-bold tracking-[0.28em] text-accent-gold transition-opacity hover:opacity-70"
          >
            {t.compareTitle}
          </Link>

          <h1 className="mt-6 font-heading text-3xl font-black leading-tight text-white md:text-5xl">
            {comparison.title}
          </h1>

          <div className="relative mt-10 flex items-start gap-4 sm:gap-8">
            <AnimalSide animal={comparison.animal_a} language={lang} />
            <span
              aria-hidden="true"
              className="mt-[calc(50%-1.25rem)] flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-gold text-xs font-black uppercase tracking-wide text-background"
            >
              {t.compareVs}
            </span>
            <AnimalSide animal={comparison.animal_b} language={lang} />
          </div>

          {comparison.faunatv_legend_slug && (
            <div className="mt-8">
              <WatchOnFaunaTv
                legendSlug={comparison.faunatv_legend_slug}
                isPremium={false}
                language={lang}
                label={t.watchOnFaunaTv}
              />
            </div>
          )}

          <p className="mt-8 text-base leading-relaxed text-neutral-300">{comparison.summary}</p>

          <ProseSection heading={t.keyDifferencesHeading} text={comparison.key_differences} />
          <ProseSection heading={t.similaritiesHeading} text={comparison.similarities} />
          <ProseSection text={comparison.body} />

          {comparison.sources.length > 0 && (
            <section className="mt-12 rounded-2xl border border-edge-hairline bg-white/[0.02] p-6">
              <h2 className="font-heading text-sm font-bold tracking-[0.18em] text-neutral-300">Sources</h2>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-neutral-500">
                {comparison.sources.map((source, i) => (
                  <li key={i}>
                    {source.url ? (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-white/20 underline-offset-2 hover:text-neutral-300"
                      >
                        {source.title}
                      </a>
                    ) : (
                      <span className="text-neutral-400">{source.title}</span>
                    )}
                    {source.publisher && <span> — {source.publisher}</span>}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <RelatedRail
            related={related}
            language={lang}
            labels={{
              articles: t.relatedArticlesHeading,
              events: t.relatedEventsHeading,
              legends: t.relatedLegendsHeading,
              animals: t.relatedAnimalsHeading,
              comparisons: t.relatedComparisonsHeading,
            }}
          />
        </article>
      </main>
    </LegalPageShell>
  );
}
