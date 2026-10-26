import { resolveRouteLang } from "@/lib/seo/site";
import { getPost, postGone } from "../lib/blog";
import { safe } from "@/lib/data/safe";

/**
 * Decides 200 / 308 / 404 before the response starts streaming — see
 * app/[lang]/legend/[slug]/layout.tsx. Without it, loading.tsx commits a 200
 * first, a missing slug becomes a soft 404 and a renamed slug's redirect
 * degrades to a client-side one. The lookup is deduped with page.tsx by cache(),
 * which is why the call mirrors page.tsx's two-argument form exactly.
 */
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const decoded = decodeURIComponent(slug);
  // Only a confirmed miss is a 404 or a redirect — an outage renders the
  // page's own fallback instead of a 404 that would be cached over it.
  const found = await safe(`getPost ${decoded}`, () => getPost(lang, decoded));
  if (!found.error && !found.data) await postGone(lang, "article", decoded);
  return children;
}
