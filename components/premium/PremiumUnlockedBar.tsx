"use client";

import { CrownIcon, CheckIcon } from "@/components/ui/Icon";
import { useT } from "@/lib/i18n/useT";

/**
 * The premium mark on a premium legend the reader can actually open.
 *
 * ------------------------------------------------------------------
 * Why an unlocked legend still needs a mark
 * ------------------------------------------------------------------
 * Premium is a property of the content, not of the viewer. A locked legend
 * announces that loudly — the paywall is entirely crown and gold. Once
 * unlocked, the paywall is replaced by the chapters and, without this, every
 * trace of that identity disappeared: the page a subscriber paid to reach
 * looked exactly like the free one next to it.
 *
 * That is backwards. The moment someone has paid is the moment the thing they
 * bought should feel distinct. So the crown stays; only the *sentence* changes,
 * from "this requires a subscription" to "this is yours". It is the same
 * distinction the poster badge draws, applied to the page.
 *
 * Purely presentational. It is rendered on the server's decision (the `access`
 * prop threaded down from the route), so it can never appear beside content
 * the reader was not entitled to — the content simply would not be there.
 */
export default function PremiumUnlockedBar() {
  const t = useT();

  return (
    <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-6 md:px-10">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-accent-gold/25 bg-gradient-to-b from-accent-gold/[0.08] to-transparent px-5 py-3.5">
        <span className="inline-flex items-center gap-2">
          <CrownIcon className="h-4 w-4 shrink-0 text-accent-gold" />
          <span className="text-[10px] font-bold tracking-[0.2em] text-accent-gold">
            {t.premium.badge}
          </span>
        </span>

        <span className="inline-flex items-center gap-1.5 text-[13px] text-neutral-300">
          <CheckIcon className="h-3.5 w-3.5 shrink-0 text-accent-gold" />
          {t.premium.unlockedOnAccount}
        </span>
      </div>
    </div>
  );
}
