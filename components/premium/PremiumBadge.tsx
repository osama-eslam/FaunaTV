"use client";

import { CrownIcon, LockIcon, CheckIcon } from "@/components/ui/Icon";
import { useT } from "@/lib/i18n/useT";
import { usePremiumStatus } from "@/lib/premium/usePremiumStatus";

/**
 * The Premium marker on a poster card.
 *
 * ------------------------------------------------------------------
 * Two different facts, deliberately kept apart
 * ------------------------------------------------------------------
 * **The crown is a property of the content.** It is driven by `is_premium` on
 * the legend row, so it looks identical to a subscriber and to a signed-out
 * visitor. Someone paid *because* this content is set apart, and stripping the
 * mark once they can read it would quietly delete the thing they bought.
 *
 * **The lock is a property of the viewer.** It says whether this particular
 * reader may open it — which is a different question, and the one that changes
 * when they subscribe. So the badge keeps its crown forever and swaps only the
 * small glyph beside it: a padlock while the reader has no access, a tick once
 * they do.
 *
 * Nothing here is enforcement. The answer comes from the server (see
 * lib/premium/usePremiumStatus.ts) and RLS withholds the payload regardless of
 * which glyph is drawn — forging the status response changes this icon and
 * nothing else.
 *
 * Before the answer arrives, neither glyph is drawn. Showing a padlock for a
 * beat on every card a subscriber scrolls past would be a small, repeated
 * insult to someone who is paying, and the crown alone is already correct.
 *
 * Positioned at the top *inline-end* corner using logical properties
 * (`end-3`), not `right-3`. The card art fills the frame and the title block
 * sits along the bottom, so the top corner is the only region that is
 * reliably clear — and in the Arabic tree, under `dir="rtl"`, the logical
 * corner flips with the text while a hard-coded `right` would not.
 *
 * `pointer-events-none` because the whole card is already one link: an
 * interactive badge inside it would either swallow the click or add a second
 * tab stop to every premium card in a shelf. The information reaches assistive
 * technology through the visually-hidden text instead, so the crown is never
 * the only carrier of the meaning.
 */
export default function PremiumBadge({
  size = "md",
  /** Lets an outright purchase of *this* legend read as unlocked. */
  legendId,
}: {
  size?: "sm" | "md";
  legendId?: string;
}) {
  const t = useT();
  const { ready, status } = usePremiumStatus();
  const small = size === "sm";

  const unlocked =
    status.isPremium || (legendId ? status.entitledLegendIds.includes(legendId) : false);

  const glyph = small ? "h-[9px] w-[9px]" : "h-[10.5px] w-[10.5px]";

  return (
    <div
      className={`pointer-events-none absolute top-3 end-3 z-20 inline-flex items-center rounded-full border bg-gradient-to-b from-black/70 to-black/55 shadow-[0_2px_10px_-2px_rgba(0,0,0,0.8),inset_0_1px_0_0_rgba(221,192,138,0.22)] backdrop-blur-md ${
        small ? "gap-1 px-2 py-[3px]" : "gap-1.5 px-2.5 py-1"
      } ${unlocked && ready ? "border-accent-gold/70" : "border-accent-gold/45"}`}
    >
      <CrownIcon
        className={`shrink-0 text-accent-gold ${small ? "h-[11px] w-[11px]" : "h-[13px] w-[13px]"}`}
      />
      <span
        className={`font-bold tracking-[0.14em] text-accent-gold ${
          small ? "text-[8.5px]" : "text-[9.5px]"
        }`}
      >
        {t.premium.badge}
      </span>

      {/* Drawn only once the server has answered — see the note above. */}
      {ready &&
        (unlocked ? (
          <CheckIcon className={`${glyph} shrink-0 text-accent-gold`} />
        ) : (
          <LockIcon className={`${glyph} shrink-0 text-accent-gold/70`} />
        ))}

      <span className="sr-only">
        {ready && unlocked ? t.premium.badgeAriaUnlocked : t.premium.badgeAria}
      </span>
    </div>
  );
}
