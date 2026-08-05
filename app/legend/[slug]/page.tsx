import type { Metadata } from "next";
import { headers } from "next/headers";
import LegendScreen from "@/components/legend/LegendScreen";
import LegendJsonLd from "@/components/seo/LegendJsonLd";
import { getLegendForMetadata, getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { buildLegendMetadata } from "@/lib/seo/legendMetadata";
import { resolveMetadataLocale } from "@/lib/seo/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lang = resolveMetadataLocale((await headers()).get("accept-language"));
  return buildLegendMetadata(slug, lang);
}

export default async function LegendPage({
  params,
}: {
  params: Promise<{ slug: string }>;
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
