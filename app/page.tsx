import type { Metadata } from "next";
import { headers } from "next/headers";
import Home from "@/components/home/Home";
import {
  resolveMetadataLocale,
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  OG_LOCALE,
  languageAlternates,
} from "@/lib/seo/site";

export async function generateMetadata(): Promise<Metadata> {
  const lang = resolveMetadataLocale((await headers()).get("accept-language"));
  const title =
    lang === "en"
      ? `${SITE_NAME.en} | Wildlife Documentary Archive`
      : "فاونا تيفي | أرشيف الأساطير البرية";
  const description = SITE_DESCRIPTION[lang];

  return {
    title: { absolute: title },
    description,
    // Canonical stays unprefixed regardless of Accept-Language: a canonical
    // that moved with a request header would tell crawlers a different story
    // on every visit. The hreflang set is what points them at /en.
    alternates: { canonical: "/", languages: languageAlternates("/") },
    openGraph: { title, description, url: SITE_URL, type: "website", locale: OG_LOCALE[lang] },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function Page() {
  return <Home />;
}
