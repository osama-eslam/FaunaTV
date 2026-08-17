"use client";

import PosterCard from "@/components/ui/PosterCard";
import Eyebrow from "@/components/ui/Eyebrow";
import Link from "@/components/ui/Link";
import { CrownIcon } from "@/components/ui/Icon";
import { useT } from "@/lib/i18n/useT";
import type { ShelfCardData } from "@/lib/cardProjection";

/**
 * A category landing page.
 *
 * Renders the same `PosterCard` the homepage shelves use, in a grid rather
 * than a rail. Reusing the card is what keeps a premium section from looking
 * like a different website: the badge, the hover treatment, the aspect ratio
 * and the ambient glow are all decided in one place already.
 *
 * The premium lock is *not* implemented here, and that is deliberate. Cards
 * stay clickable for everyone, because a non-subscriber is meant to reach the
 * item's page, see what it is, and meet the subscription CTA there — that CTA
 * already exists as PremiumLock on the legend route, driven by the server's
 * access decision. Making the card itself inert would mean a second lock UI
 * and a second access check, and the two would drift.
 *
 * What a non-subscriber cannot get, at any point in that journey, is the
 * payload: chapters, videos and timeline are withheld by RLS in the database
 * (`has_legend_access`), not by anything on this page.
 */
export default function CategoryScreen({
  name,
  description,
  items,
  isPremiumSection,
}: {
  name: string;
  description: string | null;
  items: ShelfCardData[];
  isPremiumSection: boolean;
}) {
  const t = useT();

  return (
    <main className="mx-auto w-full max-w-[1500px] px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <header className="max-w-3xl">
        <Eyebrow label={isPremiumSection ? t.categoryPage.premiumEyebrow : t.categoryPage.eyebrow} />

        {/* The seal repeats the one on the homepage premium band
            (components/sections/PremiumSections.tsx) so arriving here from
            that rail feels continuous. aria-hidden because the Eyebrow above
            already states the tier in words. */}
        <div className="mt-5 flex items-start gap-3.5">
          {isPremiumSection && (
            <span
              aria-hidden="true"
              className="mt-1 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent-gold/30 bg-gradient-to-b from-accent-gold/[0.14] to-transparent shadow-[0_0_28px_-10px_rgba(201,169,106,0.5)] sm:flex md:h-12 md:w-12"
            >
              <CrownIcon className="h-5 w-5 text-accent-gold" />
            </span>
          )}
          <h1 className="font-heading text-3xl leading-[1.15] font-black text-white md:text-5xl">
            {name}
          </h1>
        </div>

        {description && (
          <p className="mt-4 text-[15px] leading-[1.9] text-neutral-400">{description}</p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {items.length > 0 && (
            <span className="text-[12.5px] text-neutral-500">
              {t.categoryPage.itemCount(items.length)}
            </span>
          )}
          {isPremiumSection && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-gold/40 bg-accent-gold/[0.08] px-3 py-1 text-[11px] font-bold text-accent-gold">
              <CrownIcon className="h-3 w-3" />
              {t.categoryPage.lockedNote}
            </span>
          )}
        </div>
      </header>

      {items.length === 0 ? (
        /* An empty category is an ordinary state here, not an error: a section
           exists from the moment it is created, and its first item arrives
           later. The public homepage hides empty sections entirely — this page
           is reachable by direct link, so it explains itself instead. */
        <div className="mt-14 rounded-[24px] border border-dashed border-white/12 bg-white/[0.02] px-6 py-20 text-center">
          <p className="font-heading text-lg font-black text-white">
            {t.categoryPage.emptyTitle}
          </p>
          <p className="mx-auto mt-3 max-w-md text-[13.5px] leading-relaxed text-neutral-400">
            {t.categoryPage.emptyBody}
          </p>
          <Link
            href="/"
            className="mt-7 inline-flex rounded-full border border-white/15 px-5 py-2 text-[12.5px] font-bold text-neutral-300 transition-colors duration-300 hover:border-accent-gold/50 hover:text-accent-gold"
          >
            {t.categoryPage.backToHome}
          </Link>
        </div>
      ) : (
        <ul className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {items.map((item) => (
            <li key={item.id}>
              <PosterCard item={item} variant="collection" />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
