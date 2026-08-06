import type { Metadata } from "next";
import Home from "@/components/home/Home";
import { getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import {
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  languageAlternates,
  localizedPath,
  localizedUrl,
  resolveRouteLang,
} from "@/lib/seo/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = resolveRouteLang((await params).lang);
  const title = `${SITE_NAME[lang]} | ${SITE_TAGLINE[lang]}`;
  const description = SITE_DESCRIPTION[lang];

  return {
    title: { absolute: title },
    description,
    // Self-referencing canonical per language: the Arabic home page claims
    // "/", the English one claims "/en", and each lists the full hreflang set
    // so the two are understood as translations rather than duplicates.
    alternates: { canonical: localizedPath("/", lang), languages: languageAlternates("/") },
    openGraph: {
      title,
      description,
      url: localizedUrl("/", lang),
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE_ALTERNATE[lang],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

// Rebuilt hourly so the archive stays server-rendered (and instantly served)
// without freezing the homepage at whatever was published on build day.
export const revalidate = 3600;

export default async function Page() {
  return <Home initialData={await getHomeFeedForHydration()} />;
}
