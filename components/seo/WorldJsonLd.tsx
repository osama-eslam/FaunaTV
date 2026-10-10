import type { WorldRow } from "@/lib/supabase";
import { localizeWorld } from "@/lib/i18n/localize";
import { getStrings } from "@/lib/i18n/strings";
import { ORGANIZATION_ID, contentRights, websiteId } from "@/lib/seo/entity";
import { localizedUrl, describe, type MetadataLang } from "@/lib/seo/site";
import JsonLd from "./JsonLd";

/**
 * CollectionPage + BreadcrumbList for a World page — the visual Home → World
 * trail, with URLs built for the language actually being served so the markup
 * agrees with the page's canonical tag.
 */
export default function WorldJsonLd({ world: worldRow, lang }: { world: WorldRow; lang: MetadataLang }) {
  const world = localizeWorld(worldRow, lang);
  const t = getStrings(lang);
  // Encoded because a legacy world's id is its Arabic grouping key, not a
  // uuid (see lib/worldGrouping.ts). A no-op for the uuid case, and it keeps
  // this URL byte-identical to the page's own canonical tag — structured data
  // that disagrees with the canonical is structured data Google distrusts.
  const url = localizedUrl(`/world/${encodeURIComponent(world.id)}`, lang);

  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": url,
    name: world.name,
    description: describe(lang, `${world.name} — ${t.worldPage.description}`),
    url,
    image: world.cover_image_url ?? undefined,
    // This language tree's WebSite node, not one shared identifier meaning
    // two different sites depending on which URL you fetched.
    isPartOf: { "@id": websiteId(lang) },
    publisher: { "@id": ORGANIZATION_ID },
    ...contentRights(lang),
    inLanguage: lang,
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.common.home, item: localizedUrl("/", lang) },
      { "@type": "ListItem", position: 2, name: world.name, item: url },
    ],
  };

  return (
    <>
      <JsonLd data={collection} />
      <JsonLd data={breadcrumb} />
    </>
  );
}
