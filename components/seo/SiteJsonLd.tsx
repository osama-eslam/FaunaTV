import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  localizedUrl,
  type MetadataLang,
} from "@/lib/seo/site";
import JsonLd from "./JsonLd";

/**
 * Site-wide Organization + WebSite structured data, emitted once per page by
 * the root layout.
 *
 * Both blocks are language-aware: they used to be module-level constants
 * naming the site in Arabic on every page, so an English page described itself
 * to crawlers under a name that appears nowhere on it. `@id`s are stable and
 * shared across both languages — Organization is one entity with two names,
 * not two organizations — while `url`/`inLanguage` follow the page's own tree.
 */
export default function SiteJsonLd({ lang }: { lang: MetadataLang }) {
  const other: MetadataLang = lang === "ar" ? "en" : "ar";
  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: SITE_NAME[lang],
    alternateName: SITE_NAME[other],
    description: SITE_DESCRIPTION[lang],
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/icon.png`,
    },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: SITE_NAME[lang],
    alternateName: SITE_NAME[other],
    description: SITE_DESCRIPTION[lang],
    url: localizedUrl("/", lang),
    inLanguage: lang,
    publisher: { "@id": organizationId },
  };

  return (
    <>
      <JsonLd data={organization} />
      <JsonLd data={website} />
    </>
  );
}
