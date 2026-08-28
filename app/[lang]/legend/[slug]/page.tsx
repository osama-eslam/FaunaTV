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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  return buildLegendMetadata(slug, resolveRouteLang(lang));
}

export default async function LegendPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: langParam, slug } = await params;
  const lang = resolveRouteLang(langParam);
  const [data, pageData, feedData] = await Promise.all([
    getLegendForMetadata(slug),
    getLegendPageForHydration(slug),
    getHomeFeedForHydration(),
  ]);

  // Belt-and-braces with the layout's guard: a real 404 status, never a 200
  // carrying "legend not found" text. That is a soft 404 — Google's own term
  // for it — and it leaves a dead URL indexed and competing with live pages.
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


  // Premium access is decided here, on the server, and only for a legend that
  // actually is premium — a free legend costs no round trip. The same
  // has_legend_access() function backs the RLS policies that withheld the
  // chapters, so the lock the reader sees and the rows the database returned
  // can never disagree. Shared with /ocean/[id], which renders the identical
  // screen and must reach the identical decision.
  const gate = await resolveLegendGate(pageData);

  return (
    <>
      <LegendJsonLd legend={data.legend} videos={data.videos} world={data.world} lang={lang} />
      <LegendScreen
        isOwner={isOwner}
        slug={slug}
        initialData={gate.pageData}
        initialFeedData={feedData}
        access={gate.access}
      />
    </>
  );
}
