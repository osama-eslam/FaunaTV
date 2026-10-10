import type { Metadata } from "next";
import LegalPageShell from "@/components/legal/LegalPageShell";
import { getChromeNav } from "@/lib/chromeServer";
import LegalDirectory, { type DirectoryGroup } from "@/components/legal/LegalDirectory";
import LegalContactPanel from "@/components/legal/LegalContactPanel";
import JsonLd from "@/components/seo/JsonLd";
import { getStrings } from "@/lib/i18n/strings";
import {
  DOCUMENTS,
  GROUP_LABELS,
  GROUP_ORDER,
  docsInGroup,
  latestUpdate,
  legalPath,
} from "@/lib/legal/registry";
import { formatLegalDate } from "@/lib/legal/entity";
import { contentRights } from "@/lib/seo/entity";
import {
  SITE_NAME,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  clampDescription,
  languageAlternates,
  localizedPath,
  localizedUrl,
  resolveRouteLang,
  SOCIAL_IMAGES,
} from "@/lib/seo/site";
import { ClockIcon } from "@/components/ui/Icon";

/** The Trust Center: one entry point to every policy on the site. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = resolveRouteLang((await params).lang);
  const t = getStrings(lang);
  const title = t.legal.hubTitle;
  const description = clampDescription(t.legal.hubSubtitle);

  return {
    title,
    description,
    alternates: {
      canonical: localizedPath("/legal", lang),
      languages: languageAlternates("/legal"),
    },
    openGraph: {
      title: `${title} | ${SITE_NAME[lang]}`,
      description,
      url: localizedUrl("/legal", lang),
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE_ALTERNATE[lang],
      images: SOCIAL_IMAGES,
    },
    twitter: { card: "summary_large_image", title, description, images: SOCIAL_IMAGES },
  };
}

export default async function LegalHubPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = resolveRouteLang((await params).lang);
  const t = getStrings(lang);
  const chrome = await getChromeNav(lang);
  const updated = latestUpdate();

  const groups: DirectoryGroup[] = GROUP_ORDER.map((group) => ({
    id: group,
    title: GROUP_LABELS[group][lang].title,
    description: GROUP_LABELS[group][lang].description,
    entries: docsInGroup(group).map((doc) => ({
      slug: doc.slug,
      short: doc.content[lang].short,
      summary: doc.content[lang].summary,
      keywords: [...doc.content[lang].keywords],
    })),
  })).filter((group) => group.entries.length > 0);

  // A CollectionPage listing every policy, so a crawler reading the hub
  // understands it as an index of the set rather than as one more page.
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${localizedUrl("/legal", lang)}#webpage`,
    url: localizedUrl("/legal", lang),
    name: t.legal.hubTitle,
    description: t.legal.hubSubtitle,
    inLanguage: lang,
    dateModified: updated,
    ...contentRights(lang),
    hasPart: DOCUMENTS.map((doc) => ({
      "@type": "WebPage",
      name: doc.content[lang].title,
      url: localizedUrl(legalPath(doc.slug), lang),
    })),
  };

  return (
    <LegalPageShell chrome={chrome}>
      <JsonLd data={collection} />

      <main className="relative z-10 flex-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-[0.15]"
          style={{
            background:
              "radial-gradient(ellipse 70% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
          }}
        />

        <div className="wide-container relative pb-28 pt-32 md:pt-44">
          <header className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-14 bg-gradient-to-l from-accent-gold to-transparent"
              />
              <span className="text-caption font-bold tracking-[0.28em] text-accent-gold">
                {t.legal.hubEyebrow}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-4xl leading-[1.15] font-black text-white md:text-6xl">
              {t.legal.hubTitle}
            </h1>

            <p className="mt-6 text-body leading-[1.95] text-neutral-400 md:text-lg">
              {t.legal.hubSubtitle}
            </p>

            <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-edge bg-white/[0.03] px-4 py-2 text-caption text-neutral-400">
              <ClockIcon className="h-3.5 w-3.5 text-accent-gold/70" />
              <span>{t.legal.lastReviewed}</span>
              <time dateTime={updated} className="font-semibold text-neutral-200">
                {formatLegalDate(updated, lang)}
              </time>
            </p>
          </header>

          <div className="mt-14">
            <LegalDirectory
              groups={groups}
              lang={lang}
              labels={{
                filterPlaceholder: t.legal.filterPlaceholder,
                filterAria: t.legal.filterAria,
                noResults: t.legal.filterNoResults,
                count: t.legal.filterCount,
              }}
            />
          </div>

          <LegalContactPanel lang={lang} />
        </div>
      </main>
    </LegalPageShell>
  );
}
