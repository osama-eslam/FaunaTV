"use client";

import { useCountUp } from "@/lib/motionPresets";
import { getGrowingStats } from "@/lib/heroGrowth";
import { useLanguage } from "@/lib/i18n/language";

/**
 * Presentation-only headline numbers under the Hero — see lib/heroGrowth.ts
 * for why these are deliberately NOT the live `stats` prop (still accepted
 * here, and still computed correctly upstream, just intentionally unused —
 * do not wire it back in).
 */
function StatValue({ target }: { target: number }) {
  const value = useCountUp(target);
  return <>{value}</>;
}

export default function HeroStats({
  stats: _stats,
}: {
  stats: { legendsCount: number; documentariesCount: number; worldsCount: number };
}) {
  void _stats;
  const { lang } = useLanguage();
  const items = getGrowingStats(lang);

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
              className="font-heading text-2xl leading-none font-black text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.9)] sm:text-[28px]"
            >
              <StatValue target={item.value} />
              <span className="text-accent-gold">+</span>
            </div>
            <div className="mt-2 text-[10.5px] font-semibold tracking-[0.14em] text-neutral-400 sm:text-[11.5px]">
              {item.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
