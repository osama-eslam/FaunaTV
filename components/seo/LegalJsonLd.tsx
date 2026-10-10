import { getStrings } from "@/lib/i18n/strings";
import type { LegalDoc } from "@/lib/legal/types";
import { legalPath } from "@/lib/legal/registry";
import { ORGANIZATION_ID, contentRights, websiteId } from "@/lib/seo/entity";
import { localizedUrl, type MetadataLang } from "@/lib/seo/site";
import JsonLd from "./JsonLd";

/**
 * Structured data for a legal document: the page itself, plus the breadcrumb
 * trail that leads to it.
 *
 * `WebPage` rather than `Article` — these are standing policy documents, not
 * dated editorial pieces, and marking them as Articles invites Google to treat
 * them as news-style content in ways that do not fit. `dateModified` is the
 * signal that actually matters here, and it comes from the document's own
 * `updated` field, so it can never drift from the date rendered on the page.
 *
 * Both blocks reference the site-wide `@id`s emitted once by the root layout's
 * SiteJsonLd, so the whole graph resolves to a single Organization and WebSite.
 */
export default function LegalJsonLd({
  doc,
  lang,
}: {
  doc: LegalDoc;
  lang: MetadataLang;
}) {
  const t = getStrings(lang);
  const content = doc.content[lang];
  const url = localizedUrl(legalPath(doc.slug), lang);

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: content.title,
    description: content.summary,
    inLanguage: lang,
    dateModified: doc.updated,
    isPartOf: { "@id": websiteId(lang) },
    publisher: { "@id": ORGANIZATION_ID },
    ...contentRights(lang),
    // The organisation node itself, not an anonymous Thing that merely
    // shares its name — a policy is about the publisher, and saying so by
    // reference is what connects it to the rest of the entity graph.
    about: { "@id": ORGANIZATION_ID },
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.common.home, item: localizedUrl("/", lang) },
      { "@type": "ListItem", position: 2, name: t.legal.breadcrumb, item: localizedUrl("/legal", lang) },
      { "@type": "ListItem", position: 3, name: content.short, item: url },
    ],
  };

  return (
    <>
      <JsonLd data={webPage} />
      <JsonLd data={breadcrumbs} />
    </>
  );
}
