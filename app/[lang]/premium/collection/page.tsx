import type { Metadata } from "next";
import LegalPageShell from "@/components/legal/LegalPageShell";
import PremiumAtmosphere from "@/components/premium/PremiumAtmosphere";
import PremiumCollection from "@/components/premium/PremiumCollection";
import PremiumSectionHeader from "@/components/premium/PremiumSectionHeader";
import { rotationSeed, shuffled } from "@/lib/premium/rotation";
import { LinkButton } from "@/components/ui/Button";
import { getStrings } from "@/lib/i18n/strings";
import { getHomeFeedForHydration } from "@/lib/seo/fetchForMetadata";
import {
  SITE_NAME,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  clampDescription,
  languageAlternates,
  localizedPath,
  localizedUrl,
  resolveRouteLang,
} from "@/lib/seo/site";

/**
 * Premium Service — the curated collection surface.
 *
 * Fully indexable, and deliberately so. The `legends` rows are public (only
 * the chapters, timeline and videos are gated), so this page is a genuine
 * catalogue of what a subscription contains rather than a members-only wall.
 * Hiding it from crawlers would cost the discovery the page exists to create,
 * and would leak nothing either way.
 *
 * It reuses the same feed fetch as every other shell page, then filters — no
 * additional query, and no chance of this list disagreeing with the shelves on
 * the home page.
 */

/**
 * Regenerate every half minute.
 *
 * This is what makes the rotation in lib/premium/rotation.ts visible. Without
 * it the page is prerendered once at build and the "random" arrangement is
 * random exactly once, then frozen until the next deploy — the same centrepiece
 * for every visitor for as long as the deploy lives.
 *
 * Thirty seconds rather than per-request: the arrangement changes often enough
 * that returning to the page shows something new, while one Supabase read still
 * serves everyone who arrives inside the window. `force-dynamic` would rotate
 * for literally every visit and cost a full feed query each time, which is a
 * poor trade for a marketing surface whose content changes weekly at most.
 */
export const revalidate = 30;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = resolveRouteLang((await params).lang);
  const t = getStrings(lang);
  const title = t.premium.collectionTitle;
  const description = clampDescription(t.premium.collectionSubtitle);

  return {
    title,
    description,
    alternates: {
      canonical: localizedPath("/premium/collection", lang),
      languages: languageAlternates("/premium/collection"),
    },
    openGraph: {
      title: `${title} | ${SITE_NAME[lang]}`,
      description,
      url: localizedUrl("/premium/collection", lang),
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE_ALTERNATE[lang],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function PremiumCollectionPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = resolveRouteLang((await params).lang);
  const t = getStrings(lang);

  const feed = await getHomeFeedForHydration();
  // Rotated here rather than inside the client component, so the HTML that ships
  // is already the arrangement the visitor sees — no post-hydration reshuffle,
  // and the hero's `priority` preload points at the image actually rendered.
  const premiumLegends = shuffled(
    feed.legends.filter((legend) => legend.is_premium),
    rotationSeed()
  );

  return (
    <LegalPageShell initialFeedData={feed}>
      {/* Inside <main>, not beside it, and that placement is the whole reason
          this layer is visible at all.

          LegalPageShell's root is `relative … bg-background`. `relative` with
          no z-index creates no stacking context, so a `-z-10` child sitting
          next to <main> painted *behind* that opaque background and could
          never be seen. <main> below carries `relative z-10` — a real stacking
          context — so a negative-z child of it paints behind the page's
          content while the context as a whole still sits above the shell's
          background. It also keeps the layer out of the Footer, which has no
          z-index of its own to defend itself with. */}
      <main className="relative z-10 flex-1">
        <PremiumAtmosphere />
        <PremiumSectionHeader
          eyebrow={t.premium.collectionEyebrow}
          title={t.premium.collectionTitle}
          subtitle={t.premium.collectionSubtitle}
        />

        <div className="relative mx-auto w-full max-w-[1500px] px-6 pb-28 md:px-10">
          <PremiumCollection legends={premiumLegends} />

          <div className="mt-16 flex flex-wrap justify-center gap-3 border-t border-white/10 pt-12">
            <LinkButton href="/premium" variant="accent">
              {t.premium.subscribeCta}
            </LinkButton>
            <LinkButton href="/" variant="secondary">
              {t.premium.backToArchive}
            </LinkButton>
          </div>
        </div>
      </main>
    </LegalPageShell>
  );
}
