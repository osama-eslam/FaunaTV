import type { Metadata } from "next";
import WorldScreen from "@/components/world/WorldScreen";
import WorldJsonLd from "@/components/seo/WorldJsonLd";
import { getWorldForMetadata } from "@/lib/seo/fetchForMetadata";
import { localizeWorld } from "@/lib/i18n/localize";
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  OG_LOCALE,
  languageAlternates,
  localizedPath,
  resolveRouteLang,
} from "@/lib/seo/site";

// Routing mirror of app/world/[id]/page.tsx under the /[lang]/ prefix — see
// app/[lang]/layout.tsx. Unlike its unprefixed sibling, the language here
// comes from the URL segment rather than Accept-Language: a social scraper
// sends no useful Accept-Language, so header-derived language meant /en/...
// still previewed in Arabic, which is the whole reason this tree exists.

const NOT_FOUND_TITLE = { ar: "العالم غير موجود", en: "World not found" } as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}): Promise<Metadata> {
  const { lang: langParam, id } = await params;
  const lang = resolveRouteLang(langParam);
  const worldRow = await getWorldForMetadata(id);

  if (!worldRow) {
    return {
      title: { absolute: `${NOT_FOUND_TITLE[lang]} — ${SITE_NAME[lang]}` },
      robots: { index: false, follow: true },
    };
  }

  const world = localizeWorld(worldRow, lang);
  const basePath = `/world/${world.id}`;
  const canonical = localizedPath(basePath, lang);
  const title = `${world.name} — ${SITE_NAME[lang]}`;
  const description = SITE_DESCRIPTION[lang];

  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages: languageAlternates(basePath) },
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
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang: langParam, id } = await params;
  const lang = resolveRouteLang(langParam);
  const world = await getWorldForMetadata(id);

  return (
    <>
      {world && <WorldJsonLd world={world} lang={lang} />}
      <WorldScreen id={id} />
    </>
  );
}
