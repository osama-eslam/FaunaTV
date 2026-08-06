import { notFound } from "next/navigation";
import { getLegendForMetadata } from "@/lib/seo/fetchForMetadata";

/** 404-before-streaming guard — see ../../legend/[slug]/layout.tsx for why this is a layout. */
export default async function OceanLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!(await getLegendForMetadata(id))) notFound();
  return children;
}
