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
import { safe } from "@/lib/data/safe";
import ContentUnavailable from "@/components/layout/ContentUnavailable";

/**
 * Cached and served from the edge, regenerated at most every five minutes.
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
 *
 * Now five minutes again: the legend row and its sections are cached across
 * requests for an hour (lib/cache/server.ts, fetchLegendExtras), so a
 * regeneration inside that hour rebuilds from the data cache instead of
 * re-running the Supabase reads that made short windows slow.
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
  const [result, pageResult, chrome] = await Promise.all([
    safe(`legend ${slug}`, () => getLegendForMetadata(slug)),
    safe(`legend page ${slug}`, () => getLegendPageForHydration(slug)),
    getChromeNav(lang),
  ]);
  if (result.error || pageResult.error) return <ContentUnavailable lang={lang} />;
  const data = result.data;
  const pageData = pageResult.data;

  // Belt-and-braces with the layout's guard: a real 404 status, never a 200
  // carrying "legend not found" text. That is a soft 404 — Google's own term
  // for it — and it leaves a dead URL indexed and competing with live pages.
  if (!data || !pageData) notFound();

  return (
    <>
      <LegendJsonLd legend={data.legend} videos={data.videos} world={data.world} lang={lang} />
      <LegendScreen slug={slug} initialData={pageData} chrome={chrome} />
    </>
  );
}
