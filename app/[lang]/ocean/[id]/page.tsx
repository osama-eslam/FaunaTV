import type { Metadata } from "next";
import LegendScreen from "@/components/legend/LegendScreen";
import LegendJsonLd from "@/components/seo/LegendJsonLd";
import { getLegendForMetadata, getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { buildLegendMetadata } from "@/lib/seo/legendMetadata";
import { resolveRouteLang } from "@/lib/seo/site";

// Routing mirror of app/ocean/[id]/page.tsx under the /[lang]/ prefix — see
// app/[lang]/layout.tsx. Unlike its unprefixed sibling, the language here
// comes from the URL segment rather than Accept-Language: a social scraper
// sends no useful Accept-Language, so header-derived language meant /en/...
// still previewed in Arabic, which is the whole reason this tree exists.

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}): Promise<Metadata> {
  const { lang: langParam, id } = await params;
  const lang = resolveRouteLang(langParam);
  return buildLegendMetadata(id, lang, lang);
}

export default async function OceanLegendPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang: langParam, id } = await params;
  const lang = resolveRouteLang(langParam);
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
