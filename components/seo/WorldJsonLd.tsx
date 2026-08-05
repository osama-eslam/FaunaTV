import type { WorldRow } from "@/lib/supabase";
import type { Language } from "@/lib/i18n/language";
import { localizeWorld } from "@/lib/i18n/localize";
import { SITE_URL, SITE_NAME } from "@/lib/seo/site";
import JsonLd from "./JsonLd";

/** BreadcrumbList for a World page — mirrors the visual Home → World trail. */
export default function WorldJsonLd({ world: worldRow, lang }: { world: WorldRow; lang: Language }) {
  const world = localizeWorld(worldRow, lang);
  const url = `${SITE_URL}/world/${world.id}`;

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME[lang], item: SITE_URL },
      { "@type": "ListItem", position: 2, name: world.name, item: url },
    ],
  };

  return <JsonLd data={breadcrumb} />;
}
