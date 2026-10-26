import { notFound } from "next/navigation";
import { getLegendForMetadata } from "@/lib/seo/fetchForMetadata";
import { safe } from "@/lib/data/safe";

/** 404-before-streaming guard — see ../../legend/[slug]/layout.tsx for why this is a layout. */
export default async function OceanLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  // Only a confirmed miss is a 404. An unreachable database renders the
  // page's own fallback instead — a 404 cached over an outage would get a
  // live legend dropped from the index.
  const legend = await safe(`legend ${id}`, () => getLegendForMetadata(id));
  if (!legend.error && !legend.data) notFound();
  return children;
}
