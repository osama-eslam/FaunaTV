import type { Metadata } from "next";
import { localizeLegend } from "@/lib/i18n/localize";
import { getLegendForMetadata } from "./fetchForMetadata";
import { safe } from "@/lib/data/safe";
import { unavailableMetadata } from "@/components/layout/ContentUnavailable";
import {
  SITE_NAME,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  languageAlternates,
  localizedPath,
  localizedUrl,
  describe,
  type MetadataLang,
} from "./site";

const NOT_FOUND_TITLE = { ar: "الأسطورة غير موجودة", en: "Legend not found" } as const;

/** Legends in the `ocean` category are published under /ocean/... instead of /legend/... */
export function legendBasePath(category: string, slug: string): string {
  return `/${category === "ocean" ? "ocean" : "legend"}/${slug}`;
}

/**
 * Shared by app/[lang]/legend/[slug]/page.tsx and app/[lang]/ocean/[id]/page.tsx
 * — both render the same LegendScreen for a legends-table row, just at
 * different URL prefixes.
 *
 * `lang` is both the language the copy is written in and the URL tree the
 * request arrived on; they can no longer diverge. They used to: the unprefixed
 * routes picked their copy from Accept-Language while always canonicalising to
 * the Arabic URL, so an English-speaking crawler was served an English title
 * and description on top of an Arabic page body under an Arabic canonical.
 */
export async function buildLegendMetadata(
  slugOrId: string,
  lang: MetadataLang
): Promise<Metadata> {
  const result = await safe(`legend ${slugOrId}`, () => getLegendForMetadata(slugOrId));
  if (result.error) return unavailableMetadata(lang);
  const data = result.data;

  if (!data) {
    return {
      title: { absolute: `${NOT_FOUND_TITLE[lang]} — ${SITE_NAME[lang]}` },
      robots: { index: false, follow: true },
    };
  }

  const legend = localizeLegend(data.legend, lang);
  const description = describe(lang, legend.quote, legend.desc_text, legend.title);
  const basePath = legendBasePath(legend.category, legend.slug);
  const image = legend.backdrop_image_url || legend.card_image_url;
  const title = `${legend.name} — ${SITE_NAME[lang]}`;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: localizedPath(basePath, lang),
      languages: languageAlternates(basePath),
    },
    openGraph: {
      title,
      description,
      url: localizedUrl(basePath, lang),
      type: "article",
      publishedTime: legend.created_at,
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE_ALTERNATE[lang],
      // `alt` matters here: it is the text a screen reader announces for a
      // shared preview card, and the only description of the image a crawler
      // that can't see it ever gets.
      images: image ? [{ url: image, alt: legend.name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [{ url: image, alt: legend.name }] : undefined,
    },
  };
}
