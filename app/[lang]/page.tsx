import type { Metadata } from "next";
import Home from "@/components/home/Home";
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  OG_LOCALE,
  languageAlternates,
  localizedPath,
  resolveRouteLang,
} from "@/lib/seo/site";

// Routing mirror of app/page.tsx under the /[lang]/ prefix — see
// app/[lang]/layout.tsx. Unlike its unprefixed sibling, the language here
// comes from the URL segment rather than Accept-Language: a social scraper
// sends no useful Accept-Language, so header-derived language meant /en
// still previewed in Arabic, which is the whole reason this tree exists.

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: langParam } = await params;
  const lang = resolveRouteLang(langParam);
  const title =
    lang === "en"
      ? `${SITE_NAME.en} | Wildlife Documentary Archive`
      : "فاونا تيفي | أرشيف الأساطير البرية";
  const description = SITE_DESCRIPTION[lang];
  const canonical = localizedPath("/", lang);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages: languageAlternates("/") },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${canonical}`,
      type: "website",
      locale: OG_LOCALE[lang],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function Page() {
  return <Home />;
}
