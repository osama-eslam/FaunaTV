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
    <main className="page-container pt-32 pb-20 md:pt-40">
      <header className="glass-luxe luxe-page-head relative max-w-none overflow-hidden rounded-[2rem] px-6 py-12 md:px-14 md:py-16">
        <Eyebrow label={t.categoryPage.eyebrow} />

        <h1 className="text-silk mt-6 font-heading text-[clamp(2.4rem,1.6rem+3vw,4rem)] leading-[1.12] font-black">
          {name}
        </h1>

        {description && (
          <p className="mt-4 text-body leading-[1.9] text-neutral-400">{description}</p>
        )}

        <div className="mt-6">
          {items.length > 0 && (
            <span className="text-caption text-neutral-500">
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
        <div className="glass-luxe mt-14 rounded-[28px] px-6 py-20 text-center">
          <p className="font-heading text-lg font-black text-white">
            {t.categoryPage.emptyTitle}
          </p>
          <p className="mx-auto mt-3 max-w-md text-caption leading-relaxed text-neutral-400">
            {t.categoryPage.emptyBody}
          </p>
          <Link
            href="/"
            className="btn-ghost-luxe mt-7 inline-flex rounded-full px-6 py-2.5 text-caption font-bold transition-colors duration-300"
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
