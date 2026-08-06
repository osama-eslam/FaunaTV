import { notFound } from "next/navigation";
import { getWorldForMetadata } from "@/lib/seo/fetchForMetadata";

/** 404-before-streaming guard — see ../../legend/[slug]/layout.tsx for why this is a layout. */
export default async function WorldLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!(await getWorldForMetadata(id))) notFound();
  return children;
}
