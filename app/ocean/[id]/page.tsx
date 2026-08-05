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
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const lang = resolveMetadataLocale((await headers()).get("accept-language"));
  return buildLegendMetadata(id, lang);
}

export default async function OceanLegendPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lang = resolveMetadataLocale((await headers()).get("accept-language"));
  const [data, feedData] = await Promise.all([
    getLegendForMetadata(id),
    getHomeFeedForHydration(),
  ]);

  return (
    <>
      {data && (
        <LegendJsonLd legend={data.legend} videos={data.videos} world={data.world} lang={lang} />
      )}
      <LegendScreen
        slug={id}
        initialData={data ? { legend: data.legend, videos: data.videos } : undefined}
        initialFeedData={feedData}
      />
    </>
  );
}
