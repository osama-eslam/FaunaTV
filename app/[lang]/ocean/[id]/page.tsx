import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegendScreen from "@/components/legend/LegendScreen";
import { getChromeNav } from "@/lib/chromeServer";
import LegendJsonLd from "@/components/seo/LegendJsonLd";
import {
  getLegendForMetadata,
  getLegendPageForHydration,
} from "@/lib/seo/fetchForMetadata";
import { buildLegendMetadata } from "@/lib/seo/legendMetadata";
import { resolveRouteLang } from "@/lib/seo/site";

/**
 * Cached and served from the edge, regenerated at most once an hour.
 *
 * Raised from five minutes. With ~1,200 detail pages, a five-minute window
 * meant the first visitor to any given page after five minutes of quiet paid
 * for a full cold re-render — measured at 1.7s for a blog article and 5.3s for
 * an animal profile, because each one re-runs its Supabase reads. Those cold
 * renders are what "the site hangs" felt like on a page nobody had opened
 * recently, and at this corpus size they were the common case rather than the
 * rare one.
 *
 * An hour is safe here because this is an archive: articles and species files
 * are written by scripts/blog-engine in batches, not edited continuously. When
 * something does need to go live immediately, revalidate it by tag rather than
 * shortening this window for every page on the site.
 *
 * Nothing on the page reads the visitor's session. The literal is required:
 * Next 16 evaluates segment config statically.
 */
export const revalidate = 3600;

/**
 * Empty on purpose: nothing is prerendered at build time, and every slug —
 * including one published after the deploy — renders on its first visit and
 * is then cached. Without this export a dynamic segment is never cached.
 */
export function generateStaticParams() {
  return [];
}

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
  const [data, pageData, chrome] = await Promise.all([
    getLegendForMetadata(id),
    getLegendPageForHydration(id),
    getChromeNav(lang),
  ]);

  // A real 404 status rather than a 200 carrying "not found" copy — see the
  // same guard in ../../legend/[slug]/page.tsx.
  if (!data || !pageData) notFound();

  return (
    <>
      <LegendJsonLd legend={data.legend} videos={data.videos} world={data.world} lang={lang} />
      <LegendScreen slug={id} initialData={pageData} chrome={chrome} />
    </>
  );
}
