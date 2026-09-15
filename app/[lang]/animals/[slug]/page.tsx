import type { Metadata } from "next";
import Image from "next/image";
import LegalPageShell from "@/components/legal/LegalPageShell";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbList } from "@/lib/seo/structuredData";
import Link from "@/components/ui/Link";
import RelatedRail from "@/components/blog/RelatedRail";
import WatchOnFaunaTv from "@/components/blog/WatchOnFaunaTv";
import { getStrings } from "@/lib/i18n/strings";
import { getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { canonicalUrl, resolveRouteLang } from "@/lib/seo/site";
import {
  animalPath,
  animalsIndexPath,
  getAnimal,
  getAnimalTranslation,
  entityGone,
  getRelatedEntities,
  type Measurement,
} from "../../blog/lib/knowledge";

/** Read on every request — literal, per Next 16 static segment-config analysis. */
export const revalidate = 0;

type Params = { lang: string; slug: string };

/** "180–250 kg" or "up to 250 kg" or the note when nothing was measured. */
function formatMeasurement(m: Measurement, unitLabel: string, unknownLabel: string): string {
  if (m.min != null && m.max != null && m.min !== m.max) return `${m.min}–${m.max} ${unitLabel}`;
  if (m.max != null) return `${m.max} ${unitLabel}`;
  if (m.min != null) return `${m.min} ${unitLabel}`;
  return m.note ?? unknownLabel;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const animal = await getAnimal(lang, decodeURIComponent(slug));
  if (!animal) return {};

  const title = animal.seo_title ?? animal.common_name;
  const description = animal.seo_description ?? animal.summary;

  // Canonical is computed, never read from the row's `canonical_url` column:
  // that column was generated against a different host. See canonicalUrl().
  const canonical = canonicalUrl(animalPath(lang, animal.translated_slug));

  const other = await getAnimalTranslation(animal.id, lang === "en" ? "ar" : "en");
  const languages: Record<string, string> = { [lang]: canonical };
  if (other) {
    const otherLang = lang === "en" ? "ar" : "en";
    languages[otherLang] = canonicalUrl(animalPath(otherLang, other.slug));
  }
  languages["x-default"] = languages.ar ?? canonical;

  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "article",
      images: animal.media?.public_url ? [animal.media.public_url] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: animal.media?.public_url ? [animal.media.public_url] : undefined,
    },
    keywords: animal.keywords?.length ? animal.keywords : undefined,
  };
}

/** A labelled fact row — skipped entirely (not just hidden) when the value is null. */
function Fact({ label, value }: { label: string; value: string | null }) {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-0.5 border-b border-edge-hairline py-3">
      <dt className="text-micro font-bold uppercase tracking-wide text-neutral-500">{label}</dt>
      <dd className="text-sm text-neutral-200">{value}</dd>
    </div>
  );
}

function ProseSection({ heading, text }: { heading: string; text: string | null }) {
  if (!text) return null;
  return (
    <section className="mt-10">
      <h2 className="font-heading text-xl font-bold text-white">{heading}</h2>
      <p className="mt-3 text-sm leading-relaxed text-neutral-300">{text}</p>
    </section>
  );
}

export default async function AnimalProfilePage({ params }: { params: Promise<Params> }) {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const t = getStrings(lang).knowledge;

  const [found, feed] = await Promise.all([
    getAnimal(lang, decodeURIComponent(slug)),
    getHomeFeedForHydration(),
  ]);

  // A slug that no longer resolves is either renamed — 308 to its new URL, so
  // the Arabic-slug corpus retired in migration 0004 keeps its inbound links —
  // or genuinely gone, and then a real 404 rather than a soft-404 page
  // carrying "not found" text.
  const animal = found ?? (await entityGone("animal", lang, decodeURIComponent(slug)));

  const related = await getRelatedEntities("animal", animal.id, lang);

  // Same computed canonical the <link rel="canonical"> uses, so the markup and
  // the tag can never disagree. See canonicalUrl().
  const canonical = canonicalUrl(animalPath(lang, animal.translated_slug));

  // One graph rather than a lone Thing: the animal itself, and the breadcrumb
  // trail Home → Animal Guide → this animal. The page had no BreadcrumbList at
  // all, so a result for it showed the raw URL where a legend page showed a
  // labelled path.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Thing",
        "@id": `${canonical}#animal`,
        name: animal.common_name,
        alternateName: animal.scientific_name ?? undefined,
        description: animal.seo_description ?? animal.summary,
        url: canonical,
        image: animal.media?.public_url ?? undefined,
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
      },
      breadcrumbList(
        lang,
        [
          { name: getStrings(lang).knowledge.animalsTitle, path: "/animals" },
          { name: animal.common_name },
        ],
        `${canonical}#breadcrumb`
      ),
    ],
  };

  return (
    <LegalPageShell initialFeedData={feed}>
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
            href={animalsIndexPath(lang)}
            className="text-micro font-bold tracking-[0.28em] text-accent-gold transition-opacity hover:opacity-70"
          >
            {t.animalsTitle}
          </Link>

          <header className="mt-6">
            <h1 className="font-heading text-3xl font-black leading-tight text-white md:text-5xl">
              {animal.common_name}
            </h1>
            {animal.scientific_name && (
              <p className="mt-2 text-base italic text-neutral-400">{animal.scientific_name}</p>
            )}
            {animal.conservation_status && (
              <span className="mt-4 inline-block rounded-full bg-accent-gold px-3 py-1 text-micro font-bold text-background">
                {t.conservationStatusLabel}: {animal.conservation_status}
              </span>
            )}
          </header>

          {animal.media?.public_url && (
            <figure className="mt-8">
              <Image
                src={animal.media.public_url}
                alt={animal.image_alt ?? ""}
                width={animal.media.width ?? 1200}
                height={animal.media.height ?? 800}
                priority
                className="w-full rounded-2xl border border-edge-hairline object-cover"
              />
              {/* Attribution is the condition under which most Commons images may legally appear here. */}
              {animal.media.attribution && (
                <figcaption className="mt-3 text-micro leading-relaxed text-neutral-500">
                  {animal.media.source_page ? (
                    <a
                      href={animal.media.source_page}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="underline decoration-white/20 underline-offset-2 hover:text-neutral-300"
                    >
                      {animal.media.attribution}
                    </a>
                  ) : (
                    animal.media.attribution
                  )}
                </figcaption>
              )}
            </figure>
          )}

          {animal.faunatv_legend_slug && (
            <div className="mt-8">
              <WatchOnFaunaTv
                legendSlug={animal.faunatv_legend_slug}
                isPremium={false}
                language={lang}
                label={t.watchOnFaunaTv}
              />
            </div>
          )}

          <p className="mt-8 text-base leading-relaxed text-neutral-300">{animal.summary}</p>

          {/* The measured facts — a labelled definition list, skipping anything not documented. */}
          <dl className="mt-10 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            <Fact
              label={t.taxonomyHeading}
              value={[animal.taxon_class, animal.taxon_order, animal.taxon_family, animal.taxon_genus]
                .filter(Boolean)
                .join(" • ") || null}
            />
            <Fact
              label={t.weightLabel}
              value={formatMeasurement(animal.weight, "kg", "").trim() || null}
            />
            <Fact
              label={t.lengthLabel}
              value={formatMeasurement(animal.length, "cm", "").trim() || null}
            />
            <Fact
              label={t.heightLabel}
              value={formatMeasurement(animal.height, "cm", "").trim() || null}
            />
            <Fact
              label={t.lifespanLabel}
              value={
                animal.lifespan_wild_years != null || animal.lifespan_max_years != null
                  ? [
                      animal.lifespan_wild_years != null ? `${animal.lifespan_wild_years}y (wild)` : null,
                      animal.lifespan_max_years != null ? `${animal.lifespan_max_years}y (max documented)` : null,
                    ]
                      .filter(Boolean)
                      .join(" · ")
                  : animal.lifespan_note
              }
            />
            <Fact
              label={t.speedLabel}
              value={animal.top_speed_kmh != null ? `${animal.top_speed_kmh} km/h` : animal.speed_note}
            />
            {(animal.bite_force_psi != null || animal.bite_force_note) && (
              <Fact
                label={t.biteForceLabel}
                value={animal.bite_force_psi != null ? `${animal.bite_force_psi} PSI` : animal.bite_force_note}
              />
            )}
            {animal.is_venomous && <Fact label={t.biteForceLabel} value={animal.venom_note ?? "Venomous"} />}
          </dl>

          <ProseSection heading={t.habitatHeading} text={[animal.habitat, animal.distribution].filter(Boolean).join(" ") || null} />
          <ProseSection heading={t.dietHeading} text={[animal.diet, animal.hunting_behaviour].filter(Boolean).join(" ") || null} />
          <ProseSection heading={t.threatsHeading} text={[animal.predators, animal.threats].filter(Boolean).join(" ") || null} />
          <ProseSection heading={t.defensesHeading} text={animal.defences} />
          <ProseSection heading={t.sensesHeading} text={[animal.senses, animal.abilities].filter(Boolean).join(" ") || null} />
          <ProseSection
            heading={t.reproductionHeading}
            text={[animal.reproduction, animal.social_behaviour].filter(Boolean).join(" ") || null}
          />

          {animal.facts.length > 0 && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-bold text-white">{t.factsHeading}</h2>
              <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-neutral-300">
                {animal.facts.map((fact, i) => (
                  <li key={i}>{fact}</li>
                ))}
              </ul>
            </section>
          )}

          {animal.sources.length > 0 && (
            <section className="mt-12 rounded-2xl border border-edge-hairline bg-white/[0.02] p-6">
              <h2 className="font-heading text-sm font-bold tracking-[0.18em] text-neutral-300">Sources</h2>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-neutral-500">
                {animal.sources.map((source, i) => (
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
