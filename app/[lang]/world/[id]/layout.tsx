import { notFound } from "next/navigation";
import { resolveWorld } from "@/lib/seo/fetchForMetadata";

/**
 * 404-before-streaming guard — see ../../legend/[slug]/layout.tsx for why this
 * is a layout.
 *
 * Resolves through `resolveWorld` rather than `getWorldForMetadata`, because
 * the route serves legacy `sub_category` groupings as well as `worlds` rows
 * (see that function). Checking only the table here 404'd every legacy world
 * before its page ever ran — the layout renders outside the page's Suspense
 * boundary, so this guard, not page.tsx, is what decides the status code.
 */
export default async function WorldLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!(await resolveWorld(id))) notFound();
  return children;
}
