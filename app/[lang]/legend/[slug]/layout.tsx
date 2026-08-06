import { notFound } from "next/navigation";
import { getLegendForMetadata } from "@/lib/seo/fetchForMetadata";

/**
 * Exists purely to decide 200-vs-404 before the response starts streaming.
 *
 * `loading.tsx` puts page.tsx behind a Suspense boundary, and Next.js flushes
 * the shell — status line included — as soon as that boundary is reached. A
 * `notFound()` thrown inside page.tsx therefore rendered the 404 body under a
 * `200 OK`, which is precisely Google's "soft 404": the dead URL stays indexed
 * and keeps competing with live pages.
 *
 * A layout renders outside its segment's loading boundary, so this check
 * resolves while the status can still be set. The lookup is free: both React's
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
  if (!(await getLegendForMetadata(slug))) notFound();
  return children;
}
