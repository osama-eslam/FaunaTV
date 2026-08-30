"use client";

import PosterCard from "@/components/ui/PosterCard";
import Eyebrow from "@/components/ui/Eyebrow";
import Link from "@/components/ui/Link";
import { useT } from "@/lib/i18n/useT";
import type { ShelfCardData } from "@/lib/cardProjection";

/**
 * A category landing page.
 *
 * Renders the same `PosterCard` the homepage shelves use, in a grid rather
 * than a rail. Reusing the card is what keeps a section from looking like a
 * different website: the badge, the hover treatment, the aspect ratio and the
 * ambient glow are all decided in one place already.
 */
export default function CategoryScreen({
  name,
  description,
  items,
}: {
  name: string;
  description: string | null;
  items: ShelfCardData[];
}) {
  const t = useT();

  return (
    <main className="mx-auto w-full max-w-[1500px] px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <header className="max-w-3xl">
        <Eyebrow label={t.categoryPage.eyebrow} />

        <h1 className="mt-5 font-heading text-3xl leading-[1.15] font-black text-white md:text-5xl">
          {name}
        </h1>

        {description && (
          <p className="mt-4 text-[15px] leading-[1.9] text-neutral-400">{description}</p>
        )}

        <div className="mt-6">
          {items.length > 0 && (
            <span className="text-[12.5px] text-neutral-500">
              {t.categoryPage.itemCount(items.length)}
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
