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
import { resolveLegendGate } from "@/lib/premium/legendGate";
import { resolveRouteLang } from "@/lib/seo/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  return buildLegendMetadata(slug, resolveRouteLang(lang));
}

export default async function LegendPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const [data, pageData, feedData] = await Promise.all([
    getLegendForMetadata(slug),
    getLegendPageForHydration(slug),
    getHomeFeedForHydration(),
  ]);

  // Belt-and-braces with the layout's guard: a real 404 status, never a 200
  // carrying "legend not found" text. That is a soft 404 — Google's own term
  // for it — and it leaves a dead URL indexed and competing with live pages.
  if (!data || !pageData) notFound();

  // Premium access is decided here, on the server, and only for a legend that
  // actually is premium — a free legend costs no round trip. The same
  // has_legend_access() function backs the RLS policies that withheld the
  // chapters, so the lock the reader sees and the rows the database returned
  // can never disagree. Shared with /ocean/[id], which renders the identical
  // screen and must reach the identical decision.
  const gate = await resolveLegendGate(pageData, lang);

  return (
    <>
      <LegendJsonLd legend={data.legend} videos={data.videos} world={data.world} lang={lang} />
      <LegendScreen
        slug={slug}
        initialData={gate.pageData}
        initialFeedData={feedData}
        access={gate.access}
      />
    </>
  );
}
