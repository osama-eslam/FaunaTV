import { resolveRouteLang } from "@/lib/seo/site";
import { getPost, postGone } from "../../blog/lib/blog";

/**
 * Decides 200 / 308 / 404 before the response starts streaming — see
 * app/[lang]/legend/[slug]/layout.tsx. Without it, loading.tsx commits a 200
 * first, a missing slug becomes a soft 404 and a renamed slug's redirect
 * degrades to a client-side one. The lookup is deduped with page.tsx by cache().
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
  if (!(await getPost(lang, decoded, "endangered"))) await postGone(lang, "endangered", decoded);
  return children;
}
