import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { isPrimarySuperAdmin } from "@/lib/superAdmin/allowlist";
import LegendScreen from "@/components/legend/LegendScreen";
import LegendJsonLd from "@/components/seo/LegendJsonLd";
import {
  getLegendForMetadata,
  getLegendPageForHydration,
  getHomeFeedForHydration,
} from "@/lib/seo/fetchForMetadata";
import { buildLegendMetadata } from "@/lib/seo/legendMetadata";
import { resolveLegendGate } from "@/lib/premium/legendGate";
import { resolveRouteLang } from "@/lib/seo/site";

// Same LegendScreen as /legend/[slug]; ocean-category rows are published under
// this prefix instead. Metadata and canonical come from the shared builder,
// which picks the prefix off the row's category so the two routes can never
// disagree about which URL is canonical.

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}): Promise<Metadata> {
  const { lang, id } = await params;
  return buildLegendMetadata(id, resolveRouteLang(lang));
}

export default async function OceanLegendPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang: langParam, id } = await params;
  const lang = resolveRouteLang(langParam);
  const [data, pageData, feedData] = await Promise.all([
    getLegendForMetadata(id),
    getLegendPageForHydration(id),
    getHomeFeedForHydration(),
  ]);

  // A real 404 status rather than a 200 carrying "not found" copy — see the
  // same guard in ../../legend/[slug]/page.tsx.
  if (!data || !pageData) notFound();

  // Is this the platform owner? Resolved from the verified session, on the
  // server, so the code generator is never sent to anyone else. The API it
  // talks to re-checks the same address on every call, which is where the
  // actual protection lives.
  const ownerCheck = await createSupabaseReadOnlyServerClient();
  const {
    data: { user: viewer },
  } = await ownerCheck.auth.getUser();
  const isOwner = isPrimarySuperAdmin(viewer?.email);


  // The same premium gate /legend/[slug] applies. It was missing here, and
  // because LegendScreen defaults `access` to permissive, an ocean-category
  // premium legend rendered four empty sections where the paywall belongs —
  // the content was never exposed (RLS withheld it), but the page did not say
  // why it was bare or offer any way to unlock it.
  const gate = await resolveLegendGate(pageData);

  return (
    <>
      <LegendJsonLd legend={data.legend} videos={data.videos} world={data.world} lang={lang} />
      <LegendScreen
        isOwner={isOwner}
        slug={id}
        initialData={gate.pageData}
        initialFeedData={feedData}
        access={gate.access}
      />
    </>
  );
}
