import { siteGraph } from "@/lib/seo/entity";
import type { MetadataLang } from "@/lib/seo/site";
import JsonLd from "./JsonLd";

/**
 * Site-wide Organization + WebSite structured data, emitted once per page by
 * the root layout.
 *
 * The nodes themselves now live in lib/seo/entity.ts — see the long note at
 * the top of that file for why. In short: this component used to emit one
 * Organization whose `url` was always the Arabic home page, and one WebSite
 * whose `@id` was shared by both language trees while its `inLanguage` was a
 * single value that followed the current page. So an English page announced an
 * Arabic organisation, and one identifier meant two different things depending
 * on which URL you fetched.
 *
 * It is now a single `@graph`: one Organization and BOTH WebSite nodes, tied
 * together with `workTranslation`/`translationOfWork`. A crawler that only
 * ever sees Arabic URLs still learns from every page that an English property
 * exists and where it lives.
 */
export default function SiteJsonLd({ lang }: { lang: MetadataLang }) {
  return <JsonLd data={siteGraph(lang)} />;
}
