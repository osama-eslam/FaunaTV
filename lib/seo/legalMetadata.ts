import type { Metadata } from "next";
import { getLegalDoc, legalPath } from "@/lib/legal/registry";
import {
  SITE_NAME,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  clampDescription,
  languageAlternates,
  localizedPath,
  localizedUrl,
  SOCIAL_IMAGES,
  type MetadataLang,
} from "./site";

/**
 * Metadata for a legal document page.
 *
 * These pages are indexable, unlike the auth screens: a policy nobody can find
 * is not a published policy, and Google's own AdSense review looks for them.
 * Each carries a self-referencing canonical in its own language plus the full
 * hreflang pair, so the Arabic and English copies are read as translations
 * rather than as duplicate content competing with each other.
 */
export function buildLegalMetadata(slug: string, lang: MetadataLang): Metadata {
  const doc = getLegalDoc(slug);
  if (!doc) return {};

  const content = doc.content[lang];
  const path = legalPath(slug);
  const description = clampDescription(content.summary);

  return {
    title: content.title,
    description,
    keywords: [...content.keywords],
    alternates: {
      canonical: localizedPath(path, lang),
      languages: languageAlternates(path),
    },
    openGraph: {
      title: `${content.title} | ${SITE_NAME[lang]}`,
      description,
      url: localizedUrl(path, lang),
      type: "article",
      modifiedTime: doc.updated,
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE_ALTERNATE[lang],
      images: SOCIAL_IMAGES,
    },
    twitter: { card: "summary_large_image", title: content.title, description, images: SOCIAL_IMAGES },
  };
}
