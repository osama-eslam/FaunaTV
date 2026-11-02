"use client";

import { getStrings } from "@/lib/i18n/strings";
import { useLanguage } from "@/lib/i18n/language";

/**
 * The headline numbers under the Hero — the archive's real counts.
 *
 * These used to be "presentation-only" figures that grew with the wall clock
 * (500+ legends, 120+ documentaries…) regardless of what the archive held, and
 * a count-up hook that started from 0 meant the server HTML said "0+" for all
 * three. AdSense reviews a site for trustworthiness: inflated numbers are a
 * misrepresentation risk, and a raw-HTML homepage of zeros reads as an empty
 * site. Both were part of the "low value content" rejection. The numbers are
 * now the live `stats`, rendered as final values on the server.
 */
export default function HeroStats({
  stats,
}: {
  stats: { legendsCount: number; documentariesCount: number; worldsCount: number };
}) {
  const { lang } = useLanguage();
  const labels = getStrings(lang).heroStats;
  const items = [
    { id: "legends", value: stats.legendsCount, label: labels.legends },
    { id: "documentaries", value: stats.documentariesCount, label: labels.documentaries },
    { id: "worlds", value: stats.worldsCount, label: labels.worlds },
  ].filter((item) => item.value > 0);

  if (items.length === 0) return null;

  return (
    <div className="flex items-center gap-7 sm:gap-10">
      {items.map((item, i) => (
        <div key={item.id} className="flex items-center gap-7 sm:gap-10">
          {i > 0 && (
            <span aria-hidden="true" className="h-8 w-px bg-white/12 sm:h-9" />
          )}
          <div className="text-center">
            <div
              dir="ltr"
              className="font-heading text-h3 leading-none font-black text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.9)]"
            >
              {item.value}
            </div>
            <div className="mt-2 text-nano font-semibold tracking-[0.14em] text-neutral-400 sm:text-micro">
              {item.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
