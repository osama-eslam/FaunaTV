import { notFound } from "next/navigation";
import { getLegendForMetadata } from "@/lib/seo/fetchForMetadata";
import { safe } from "@/lib/data/safe";

/**
 * Exists purely to decide 200-vs-404 before the response starts streaming.
 *
 * The route used to carry a `loading.tsx`, which put page.tsx behind a
 * Suspense boundary; Next.js flushes the shell — status line included — as
 * soon as that boundary is reached, so a `notFound()` inside page.tsx rendered
 * the 404 body under a `200 OK` (Google's "soft 404").
 *
 * Every content route's `loading.tsx` has since been removed — see the
 * "no loading.tsx on content routes" note in app/[lang]/layout.tsx — but this
 * guard stays: any Suspense boundary added to the page later would bring the
 * same problem back, and a layout resolves before any of them. The lookup is
 * free: both React's
 * `cache()` and `unstable_cache` dedupe it against the identical call in
 * page.tsx and generateMetadata.
 */
export default async function LegendLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // Only a confirmed miss is a 404. An unreachable database renders the
  // page's own fallback instead — a 404 cached over an outage would get a
  // live legend dropped from the index.
  const legend = await safe(`legend ${slug}`, () => getLegendForMetadata(slug));
  if (!legend.error && !legend.data) notFound();
  return children;
}
