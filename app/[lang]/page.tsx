import type { Metadata } from "next";
import Home from "@/components/home/Home";
import EditorialIntro from "@/components/home/EditorialIntro";
import HomeArticles from "@/components/home/HomeArticles";
import JsonLd from "@/components/seo/JsonLd";
import ContentUnavailable, { unavailableMetadata } from "@/components/layout/ContentUnavailable";
import { getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { safe } from "@/lib/data/safe";
import { KNOWLEDGE_SECTIONS, ORGANIZATION_ID, contentRights, websiteId } from "@/lib/seo/entity";
import {
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  languageAlternates,
  localizedPath,
  localizedUrl,
  resolveRouteLang,
  SOCIAL_IMAGES,
} from "@/lib/seo/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = resolveRouteLang((await params).lang);
  // Deduped with the page's own read by the cache() inside the feed loader.
  if ((await safe("home feed", getHomeFeedForHydration)).error) return unavailableMetadata(lang);
  const title = `${SITE_NAME[lang]} | ${SITE_TAGLINE[lang]}`;
  const description = SITE_DESCRIPTION[lang];

  return {
    title: { absolute: title },
    description,
    // Self-referencing canonical per language: the Arabic home page claims
    // "/", the English one claims "/en", and each lists the full hreflang set
    // so the two are understood as translations rather than duplicates.
    alternates: { canonical: localizedPath("/", lang), languages: languageAlternates("/") },
    openGraph: {
      title,
      description,
      url: localizedUrl("/", lang),
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE_ALTERNATE[lang],
      images: SOCIAL_IMAGES,
    },
    twitter: { card: "summary_large_image", title, description, images: SOCIAL_IMAGES },
  };
}

/**
 * Five minutes. The feed itself is cached for an hour (getHomeFeedForHydration),
 * so a regeneration inside that hour rebuilds from the cache and costs the
 * database nothing; the short window is for the outage case. With the database
 * unreachable and nothing cached, the page renders ContentUnavailable with a
 * 200, and this window is how long that fallback can live before the next
 * request regenerates the real homepage — no deploy needed.
 */
export const revalidate = 300;

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = resolveRouteLang((await params).lang);

  const feed = await safe("home feed", getHomeFeedForHydration);
  if (feed.error)
    return (
      <>
        <ContentUnavailable lang={lang} />
        <EditorialIntro lang={lang} />
      </>
    );

  /**
   * The home page is the site's primary entity page and it emitted nothing of
   * its own — only the site-wide Organization/WebSite graph from the root
   * layout, which is identical on all ~40,000 URLs. So the one page that
   * should most clearly answer "what is FaunaTV and what does it hold?" said
   * no more than a legal notice did.
   *
   * What this adds is a `WebPage` that names the publisher and, through an
   * `ItemList` of the knowledge sections, states what the platform actually
   * covers — each entry a real route with a real corpus behind it (the list
   * lives in lib/seo/entity.ts and is the same one /llms.txt is built from).
   *
   * This is the answer an AI engine reads for "what is FaunaTV?" and for
   * "what wildlife sites publish in Arabic / in English?", and every claim in
   * it is checkable by following the URL next to it. No section is listed
   * that does not exist, and no capability is claimed that the site does not
   * have.
   */
  const url = localizedUrl("/", lang);
  const homeGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${SITE_NAME[lang]} | ${SITE_TAGLINE[lang]}`,
        description: SITE_DESCRIPTION[lang],
        inLanguage: lang,
        isPartOf: { "@id": websiteId(lang) },
        about: { "@id": ORGANIZATION_ID },
        publisher: { "@id": ORGANIZATION_ID },
        ...contentRights(lang),
        mainEntity: { "@id": `${url}#sections` },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#sections`,
        name: SITE_NAME[lang],
        numberOfItems: KNOWLEDGE_SECTIONS.length,
        itemListOrder: "https://schema.org/ItemListUnordered",
        itemListElement: KNOWLEDGE_SECTIONS.map((section, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: section.name[lang],
          description: section.summary[lang],
          url: localizedUrl(section.path, lang),
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={homeGraph} />
      <Home initialData={feed.data} lang={lang} articles={<HomeArticles lang={lang} />} />
    </>
  );
}
