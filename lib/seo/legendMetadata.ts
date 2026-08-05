import type { Metadata } from "next";
import { localizeLegend } from "@/lib/i18n/localize";
import type { Language } from "@/lib/i18n/language";
import { getLegendForMetadata } from "./fetchForMetadata";
import { SITE_URL, SITE_NAME } from "./site";

const NOT_FOUND_TITLE = { ar: "الأسطورة غير موجودة", en: "Legend not found" } as const;

/** Shared by app/legend/[slug]/page.tsx and app/ocean/[id]/page.tsx — both render the same LegendScreen for a legends-table row, just at different URL prefixes. */
export async function buildLegendMetadata(slugOrId: string, lang: Language): Promise<Metadata> {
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
  const canonical = `/${path}/${legend.slug}`;
  const image = legend.backdrop_image_url || legend.card_image_url;
  const title = `${legend.name} — ${SITE_NAME[lang]}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${canonical}`,
      type: "article",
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
