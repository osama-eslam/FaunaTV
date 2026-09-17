import { notFound } from "next/navigation";
import { resolveRouteLang } from "@/lib/seo/site";
import { getPostsByTag } from "../../lib/blog";

/**
 * Decides 200-vs-404 before loading.tsx starts streaming — see
 * app/[lang]/legend/[slug]/layout.tsx. A tag with no posts in this language is
 * a dead URL on every page, so the check needs no `?page=` (a layout never
 * receives search params). A read failure is left to page.tsx, which already
 * degrades to an empty listing rather than failing the request.
 */
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  let total: number | null = null;
  try {
    total = (await getPostsByTag(resolveRouteLang(lang), slug, 1, 1)).total;
  } catch {
    // page.tsx logs and handles it.
  }
  if (total === 0) notFound();
  return children;
}
