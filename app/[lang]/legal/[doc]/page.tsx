import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPageShell from "@/components/legal/LegalPageShell";
import LegalDocumentScreen from "@/components/legal/LegalDocumentScreen";
import LegalJsonLd from "@/components/seo/LegalJsonLd";
import { getLegalDoc, legalSlugs } from "@/lib/legal/registry";
import { getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import { buildLegalMetadata } from "@/lib/seo/legalMetadata";
import { LANGS, resolveRouteLang } from "@/lib/seo/site";

/**
 * Every legal document in both languages, from one route.
 *
 * Fully prerendered: the set is known at build time and the text only changes
 * when a content file does, so there is no reason for any of these to be
 * rendered on demand. That also means a policy page cannot be slow or fail at
 * request time — which matters when the page is the thing an AdSense reviewer
 * or a regulator loads.
 */
export function generateStaticParams() {
  return LANGS.flatMap((lang) => legalSlugs().map((doc) => ({ lang, doc })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; doc: string }>;
}): Promise<Metadata> {
  const { lang, doc } = await params;
  return buildLegalMetadata(doc, resolveRouteLang(lang));
}

export default async function LegalDocumentPage({
  params,
}: {
  params: Promise<{ lang: string; doc: string }>;
}) {
  const { lang: langParam, doc: slug } = await params;
  const lang = resolveRouteLang(langParam);

  const doc = getLegalDoc(slug);
  // A real 404 rather than an empty document shell — an indexed URL for a
  // policy that does not exist is worse than no URL at all.
  if (!doc) notFound();

  const feed = await getHomeFeedForHydration();

  return (
    <LegalPageShell initialFeedData={feed}>
      <LegalJsonLd doc={doc} lang={lang} />
      <LegalDocumentScreen doc={doc} lang={lang} />
    </LegalPageShell>
  );
}
