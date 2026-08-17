import type { Metadata } from "next";
import LegalPageShell from "@/components/legal/LegalPageShell";
import PremiumPlans, { type PlanCardData } from "@/components/premium/PremiumPlans";
import PremiumHero, { type HeroPoster } from "@/components/premium/PremiumHero";
import PremiumValues from "@/components/premium/PremiumValues";
import PremiumTrust from "@/components/premium/PremiumTrust";
import PremiumFaq from "@/components/premium/PremiumFaq";
import { LinkButton } from "@/components/ui/Button";
import { getStrings } from "@/lib/i18n/strings";
import { pickText } from "@/lib/i18n/pick";
import { getPricedPlans } from "@/lib/premium/plans";
import { formatMoney } from "@/lib/premium/currency";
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
 * The membership page.
 *
 * A Server Component that resolves every price before the browser sees the
 * page: the client receives finished, formatted strings and a plan id, and has
 * no part in deciding what anything costs. The one interactive island is
 * PremiumPlans.
 *
 * The page is composed of four movements rather than a single card grid —
 * what this is (hero), what changes (values), what it costs (plans), and what
 * a reader is still unsure about (trust, then FAQ). Someone arriving from a
 * locked legend already knows what they want and lands on the plans via the
 * hero CTA's anchor; someone arriving from the header nav has not decided
 * anything yet, and reads down.
 *
 * Reuses LegalPageShell for the Header/Footer chrome rather than introducing a
 * third page shell — it already does exactly this job (server-fed feed,
 * indexable body).
 */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = resolveRouteLang((await params).lang);
  const t = getStrings(lang);
  const title = t.premium.pageTitle;
  const description = clampDescription(t.premium.pageSubtitle);

  return {
    title,
    description,
    alternates: {
      canonical: localizedPath("/premium", lang),
      languages: languageAlternates("/premium"),
    },
    openGraph: {
      title: `${title} | ${SITE_NAME[lang]}`,
      description,
      url: localizedUrl("/premium", lang),
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE_ALTERNATE[lang],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

// Prices depend on the visitor's country (an edge header) and a live exchange
// rate, so this page can never be a shared static artefact.
export const dynamic = "force-dynamic";

export default async function PremiumPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ legend?: string }>;
}) {
  const lang = resolveRouteLang((await params).lang);
  const { legend } = await searchParams;
  const t = getStrings(lang);

  const [{ plans }, feed] = await Promise.all([
    getPricedPlans(lang),
    getHomeFeedForHydration(),
  ]);

  const cards: PlanCardData[] = plans.map(
    ({
      plan,
      price,
      compareAt,
      savingsPercent,
      isBestValue,
      perMonthDisplay,
      savingsVsBaseline,
    }) => ({
      id: plan.id,
      name: lang === "en" ? plan.name_en : plan.name_ar,
      description: lang === "en" ? plan.description_en : plan.description_ar,
      interval: plan.billing_interval,
      priceDisplay: price.display,
      // Both null unless an offer is configured in the database. Nothing in
      // this file synthesises a "was" figure.
      compareAtDisplay: compareAt?.display ?? null,
      savingsPercent,
      isBestValue,
      perMonthDisplay,
      savingsVsBaseline: savingsVsBaseline
        ? {
            percent: savingsVsBaseline.percent,
            baselineName:
              lang === "en"
                ? savingsVsBaseline.baseline.name_en
                : savingsVsBaseline.baseline.name_ar,
          }
        : null,
      usdDisplay: formatMoney(price.usdMinor, "USD", lang),
      isFallback: price.isFallback,
      requestedCurrency: price.requestedCurrency,
      // Keyed by the interval rather than by the plan id: ids are database
      // rows an administrator can add, intervals are a three-value check
      // constraint, so this lookup cannot miss and leave a card with no
      // feature list.
      features: t.premium.planFeatures[plan.billing_interval],
    })
  );

  // Real covers from the rows the shell already loaded, so the hero can never
  // show artwork for something the collection does not contain.
  const posters: HeroPoster[] = feed.legends
    .filter((row) => row.is_premium)
    .filter((row) => row.card_image_url)
    .slice(0, 5)
    .map((row) => ({
      id: row.id,
      src: row.card_image_url,
      alt: pickText(lang, row.name, row.name_en),
    }));

  return (
    <LegalPageShell initialFeedData={feed}>
      <main className="relative z-10 flex-1">
        <PremiumHero
          kicker={t.premium.heroKicker}
          titleLead={t.premium.heroTitleLead}
          titleAccent={t.premium.heroTitleAccent}
          lede={t.premium.heroLede}
          posters={posters}
          // The titles of the three reassurance panels lower down, reused as a
          // one-line summary. Same three facts, stated once before the reader
          // has scrolled and once in full beside the prices.
          assurances={t.premium.trust.map((item) => item.title)}
        >
          {/* An in-page anchor, not a route change: the plans are the next
              section down, and navigating away and back would lose the
              `?legend=` context a reader arrived from a paywall with. */}
          <LinkButton href="#plans" variant="accent">
            {t.premium.heroPrimaryCta}
          </LinkButton>
          <LinkButton href="/premium/collection" variant="secondary">
            {t.premium.viewCollection}
          </LinkButton>
        </PremiumHero>

        <PremiumValues
          eyebrow={t.premium.valueEyebrow}
          title={t.premium.valueTitle}
          values={t.premium.values}
        />

        {/* ---- Plans ------------------------------------------------- */}
        <section
          id="plans"
          aria-labelledby="premium-pricing-title"
          className="relative scroll-mt-28"
        >
          {/* A seam of light where the page turns from editorial to
              transactional — the same hairline used on premium cards, so the
              transition is marked without a hard rule across the page. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-gold/25 to-transparent"
          />

          <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
            <div className="max-w-2xl">
              <span className="text-[11.5px] font-bold tracking-[0.26em] text-accent-gold">
                {t.premium.pricingEyebrow}
              </span>
              <h2
                id="premium-pricing-title"
                className="mt-5 font-heading text-[28px] leading-[1.2] font-black text-white md:text-[42px]"
              >
                {t.premium.pricingTitle}
              </h2>
              <p className="mt-5 text-[15px] leading-[1.95] text-neutral-400">
                {t.premium.pricingSubtitle}
              </p>
            </div>

            <div className="mt-14">
              <PremiumPlans plans={cards} legendId={legend} />
            </div>

            <div className="mt-14">
              <PremiumTrust items={t.premium.trust} />
            </div>
          </div>
        </section>

        {/* ---- FAQ + the catalogue this buys -------------------------- */}
        <div className="mx-auto w-full max-w-4xl px-6 pb-28 md:px-10">
          <PremiumFaq title={t.premium.faqTitle} items={t.premium.faq} />

          <section
            aria-labelledby="premium-collection-link"
            className="mt-20 rounded-[24px] border border-accent-gold/20 bg-gradient-to-b from-accent-gold/[0.07] to-transparent p-8 text-center md:p-12"
          >
            <h2
              id="premium-collection-link"
              className="font-heading text-2xl font-black text-white md:text-[30px]"
            >
              {t.premium.collectionTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[14.5px] leading-[1.9] text-neutral-400">
              {t.premium.collectionSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <LinkButton href="/premium/collection" variant="accent" size="sm">
                {t.premium.viewCollection}
              </LinkButton>
              <LinkButton href="/" variant="secondary" size="sm">
                {t.premium.backToArchive}
              </LinkButton>
            </div>
          </section>
        </div>
      </main>
    </LegalPageShell>
  );
}
