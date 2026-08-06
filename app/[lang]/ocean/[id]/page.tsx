import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegendScreen from "@/components/legend/LegendScreen";
import LegendJsonLd from "@/components/seo/LegendJsonLd";
import {
  getLegendForMetadata,
  getLegendPageForHydration,
  getHomeFeedForHydration,
} from "@/lib/seo/fetchForMetadata";
import { buildLegendMetadata } from "@/lib/seo/legendMetadata";
import { resolveRouteLang } from "@/lib/seo/site";

// Same LegendScreen as /legend/[slug]; ocean-category rows are published under
// this prefix instead. Metadata and canonical come from the shared builder,
// which picks the prefix off the row's category so the two routes can never
// disagree about which URL is canonical.

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}): Promise<Metadata> {
  const { lang, id } = await params;
  return buildLegendMetadata(id, resolveRouteLang(lang));
}

export default async function OceanLegendPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang: langParam, id } = await params;
  const lang = resolveRouteLang(langParam);
  const [data, pageData, feedData] = await Promise.all([
    getLegendForMetadata(id),
    getLegendPageForHydration(id),
    getHomeFeedForHydration(),
  ]);

  // A real 404 status rather than a 200 carrying "not found" copy — see the
  // same guard in ../../legend/[slug]/page.tsx.
  if (!data || !pageData) notFound();

  return (
    <>
      <LegendJsonLd legend={data.legend} videos={data.videos} world={data.world} lang={lang} />
      <LegendScreen slug={id} initialData={pageData} initialFeedData={feedData} />
    </>
  );
}
