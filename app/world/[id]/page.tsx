import type { Metadata } from "next";
import { headers } from "next/headers";
import WorldScreen from "@/components/world/WorldScreen";
import WorldJsonLd from "@/components/seo/WorldJsonLd";
import { getWorldForMetadata } from "@/lib/seo/fetchForMetadata";
import { localizeWorld } from "@/lib/i18n/localize";
import {
  resolveMetadataLocale,
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  OG_LOCALE,
  languageAlternates,
} from "@/lib/seo/site";

const NOT_FOUND_TITLE = { ar: "العالم غير موجود", en: "World not found" } as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const lang = resolveMetadataLocale((await headers()).get("accept-language"));
  const worldRow = await getWorldForMetadata(id);

  if (!worldRow) {
    return {
      title: { absolute: `${NOT_FOUND_TITLE[lang]} — ${SITE_NAME[lang]}` },
      robots: { index: false, follow: true },
    };
  }

  const world = localizeWorld(worldRow, lang);
  const canonical = `/world/${world.id}`;
  const title = `${world.name} — ${SITE_NAME[lang]}`;
  const description = SITE_DESCRIPTION[lang];

  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages: languageAlternates(canonical) },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${canonical}`,
      type: "website",
      locale: OG_LOCALE[lang],
      images: world.cover_image_url ? [{ url: world.cover_image_url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: world.cover_image_url ? [world.cover_image_url] : undefined,
    },
  };
}

export default async function WorldPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lang = resolveMetadataLocale((await headers()).get("accept-language"));
  const world = await getWorldForMetadata(id);

  return (
    <>
      {world && <WorldJsonLd world={world} lang={lang} />}
      <WorldScreen id={id} />
    </>
  );
}
