import type { Metadata } from "next";
import LegalPageShell from "@/components/legal/LegalPageShell";
import PremiumCollection from "@/components/premium/PremiumCollection";
import PremiumSectionHeader from "@/components/premium/PremiumSectionHeader";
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
  const premiumLegends = feed.legends.filter((legend) => legend.is_premium);

  return (
    <LegalPageShell initialFeedData={feed}>
      <main className="relative z-10 flex-1">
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
