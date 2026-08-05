"use client";

import { useReveal } from "@/lib/motionPresets";
import ShelfRow from "@/components/ui/ShelfRow";
import PosterCard, { type CardVariant } from "@/components/ui/PosterCard";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ShelfCardData } from "@/lib/useHomeFeed";

/**
 * A horizontal browsing rail — the homepage's one repeating layout family,
 * reused for every section that is fundamentally "a row of legends" (mixed
 * discovery, recently added). The legendary showcase, the featured
 * documentary and the category doorways each have their own dedicated
 * component instead of flowing through here, which is what keeps the page
 * from reading as the same block repeated eight times.
 */
export default function Shelf({
  id,
  eyebrow,
  title,
  subtitle,
  items,
  variant = "collection",
  trailingLabel,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  items: ShelfCardData[];
  variant?: CardVariant;
  trailingLabel?: string;
}) {
  const revealRef = useReveal<HTMLElement>();

  if (items.length === 0) return null;

  return (
    <section id={id} ref={revealRef} className="reveal relative scroll-mt-24 py-11 md:py-14">
      <div className="mx-auto w-full max-w-[1500px] px-6 md:px-10">
        <header className="mb-6 flex items-end justify-between gap-6">
          <SectionHeading className="min-w-0" eyebrow={eyebrow} title={title} subtitle={subtitle} />
          {trailingLabel && (
            <span className="hidden shrink-0 pb-1.5 text-xs font-medium text-neutral-500 sm:inline">
              {trailingLabel}
            </span>
          )}
        </header>

        <ShelfRow>
          {items.map((item) => (
            <PosterCard key={item.id} item={item} variant={variant} />
          ))}
        </ShelfRow>
      </div>
    </section>
  );
}
