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

/**
 * Cached and served from the edge, regenerated at most every five minutes.
 * It used to render on every request, so each crawler hit waited on a database
 * round-trip — slow responses are what make Googlebot lower its crawl rate.
 * Nothing on the page reads the visitor's session. The literal is required:
 * Next 16 evaluates segment config statically.
 */
export const revalidate = 300;

/**
 * Empty on purpose: nothing is prerendered at build time, and every slug —
 * including one published after the deploy — renders on its first visit and
 * is then cached. Without this export a dynamic segment is never cached.
 */
export function generateStaticParams() {
  return [];
}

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

  return (
    <>
      <LegendJsonLd legend={data.legend} videos={data.videos} world={data.world} lang={lang} />
      <LegendScreen slug={slug} initialData={pageData} initialFeedData={feedData} />
    </>
  );
}
