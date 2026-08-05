import type { Metadata } from "next";
import { localizeLegend } from "@/lib/i18n/localize";
import type { Language } from "@/lib/i18n/language";
import { getLegendForMetadata } from "./fetchForMetadata";
import {
  SITE_URL,
  SITE_NAME,
  OG_LOCALE,
  languageAlternates,
  localizedPath,
  type MetadataLang,
} from "./site";

const NOT_FOUND_TITLE = { ar: "الأسطورة غير موجودة", en: "Legend not found" } as const;

/**
 * Shared by app/legend/[slug]/page.tsx and app/ocean/[id]/page.tsx — both
 * render the same LegendScreen for a legends-table row, just at different URL
 * prefixes.
 *
 * `lang` is the language the copy is written in; `canonicalLang` is the URL
 * tree this request arrived on. They are separate because the unprefixed
 * routes still pick their copy from Accept-Language while always canonicalising
 * to the Arabic URL — pointing a canonical tag somewhere that changes with a
 * request header would tell crawlers a different story on every visit.
 */
export async function buildLegendMetadata(
  slugOrId: string,
  lang: Language,
  canonicalLang: MetadataLang = "ar"
): Promise<Metadata> {
  const data = await getLegendForMetadata(slugOrId);

  if (!data) {
    return {
      title: { absolute: `${NOT_FOUND_TITLE[lang]} — ${SITE_NAME[lang]}` },
      robots: { index: false, follow: true },
    };
  }

  const legend = localizeLegend(data.legend, lang);
  const description = (legend.quote || legend.desc_text || legend.title || "").trim();
  const path = legend.category === "ocean" ? "ocean" : "legend";
  const basePath = `/${path}/${legend.slug}`;
  const canonical = localizedPath(basePath, canonicalLang);
  const image = legend.backdrop_image_url || legend.card_image_url;
  const title = `${legend.name} — ${SITE_NAME[lang]}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages: languageAlternates(basePath) },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${canonical}`,
      type: "article",
      locale: OG_LOCALE[lang],
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}
