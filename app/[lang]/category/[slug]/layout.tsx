import { notFound } from "next/navigation";
import { getCategoryStrict } from "@/lib/categories";
import { safe } from "@/lib/data/safe";

/**
 * Decides 200-vs-404 before loading.tsx starts streaming — see
 * app/[lang]/legend/[slug]/layout.tsx. The notFound() in page.tsx alone ran
 * after the 200 was committed, so an unknown section answered as a soft 404.
 */
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // Only a confirmed miss is a 404 — an outage renders the page's fallback.
  const category = await safe(`category ${slug}`, () => getCategoryStrict(slug));
  if (!category.error && !category.data) notFound();
  return children;
}
