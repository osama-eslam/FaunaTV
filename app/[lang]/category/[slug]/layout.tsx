import { notFound } from "next/navigation";
import { getCategory } from "@/lib/categories";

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
  if (!(await getCategory(slug))) notFound();
  return children;
}
