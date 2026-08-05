import type { Metadata } from "next";
import { headers } from "next/headers";
import Home from "@/components/home/Home";
import { resolveMetadataLocale, SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/seo/site";

// Phase 1 routing mirror of app/page.tsx under the new /[lang]/ prefix —
// see app/[lang]/layout.tsx for why this file exists and duplicates its
// unprefixed sibling verbatim.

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
    alternates: { canonical: "/" },
    openGraph: { title, description, url: SITE_URL, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function Page() {
  return <Home />;
}
