import type { Metadata } from "next";
import LegendScreen from "@/components/legend/LegendScreen";
import LegendJsonLd from "@/components/seo/LegendJsonLd";
import { getLegendForMetadata, getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { buildLegendMetadata } from "@/lib/seo/legendMetadata";
import { resolveRouteLang } from "@/lib/seo/site";

// Phase 1 routing mirror of app/legend/[slug]/page.tsx under the new
// /[lang]/ prefix — see app/[lang]/layout.tsx for why this file exists and
// duplicates its unprefixed sibling verbatim (lang is accepted because the
// route now carries it, but isn't used yet).

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang: langParam, slug } = await params;
  // The URL segment is the authority here, not Accept-Language. A social
  // scraper sends no useful Accept-Language, so deriving the language from
  // the header meant /en/... still previewed in Arabic — the whole reason
  // this URL tree exists.
  const lang = resolveRouteLang(langParam);
  return buildLegendMetadata(slug, lang, lang);
}

export default async function LegendPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const [data, feedData] = await Promise.all([
    getLegendForMetadata(slug),
    getHomeFeedForHydration(),
  ]);

  return (
    <>
      {data && (
        <LegendJsonLd legend={data.legend} videos={data.videos} world={data.world} lang={lang} />
      )}
      <LegendScreen
        slug={slug}
        initialData={data ? { legend: data.legend, videos: data.videos } : undefined}
        initialFeedData={feedData}
      />
    </>
  );
}
