import type { Metadata } from "next";
import { headers } from "next/headers";
import LegendScreen from "@/components/legend/LegendScreen";
import LegendJsonLd from "@/components/seo/LegendJsonLd";
import { getLegendForMetadata, getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { buildLegendMetadata } from "@/lib/seo/legendMetadata";
import { resolveMetadataLocale } from "@/lib/seo/site";

// Phase 1 routing mirror of app/legend/[slug]/page.tsx under the new
// /[lang]/ prefix — see app/[lang]/layout.tsx for why this file exists and
// duplicates its unprefixed sibling verbatim (lang is accepted because the
// route now carries it, but isn't used yet).

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lang = resolveMetadataLocale((await headers()).get("accept-language"));
  return buildLegendMetadata(slug, lang);
}

export default async function LegendPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { slug } = await params;
  const lang = resolveMetadataLocale((await headers()).get("accept-language"));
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
