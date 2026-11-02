"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { adsAllowedOnPath } from "@/lib/seo/contentQuality";

/**
 * One Google AdSense display unit.
 *
 * ---------------------------------------------------------------------------
 * WHY THIS FILE HAD TO BE WRITTEN
 * ---------------------------------------------------------------------------
 *
 * Until now the site shipped the AdSense *loader* and nothing else: there was
 * not a single `<ins class="adsbygoogle">` anywhere in the codebase, so the
 * account had no inventory on any of its 1,174 URLs. `ads.txt` and a privacy
 * policy tell a reviewer the site is monetisation-ready; ad units are what
 * prove it. Both were missing the second half.
 *
 * ## The markup is deliberately server-rendered
 *
 * `<ins class="adsbygoogle">` is written into the HTML on the server, not
 * created after mount. That is what Google's own AdSense documentation asks
 * for, and it is the only way a crawler or a review tool running without
 * script execution can see that the page carries ad code. A unit created in a
 * `useEffect` exists only for a browser that got far enough to hydrate, which
 * is the failure mode described in the head script in app/[lang]/layout.tsx.
 *
 * ## The `push({})` is what turns the markup into a request
 *
 * The loader does not scan the document on load. It waits to be told, once per
 * unit, via `(window.adsbygoogle = window.adsbygoogle || []).push({})`. So the
 * server-rendered tag alone would stay an empty box forever.
 *
 * The queue is stubbed *before* the push rather than assumed to exist: if the
 * loader was blocked by CSP, blocked by an extension, or simply slower than
 * hydration, `push` would otherwise throw a TypeError and take the rest of the
 * page's client code with it. Stubbing first is what makes the failure a
 * silently empty unit instead of a broken page.
 *
 * ## Why the push waits for the loader at all
 *
 * Pushing into the array before `adsbygoogle.js` arrives is safe and is
 * exactly how Google's own snippet works — the loader drains whatever is
 * queued when it executes. So this does not poll, does not add a listener, and
 * does not wait for consent: Consent Mode v2's denied defaults are registered
 * in the document head ahead of the loader, so a unit pushed here is served as
 * a non-personalised ad with no advertising cookie set, which is what lets the
 * site show ads to an EU/UK reader who has not answered the banner yet.
 *
 * ## Slot ids come from the environment
 *
 * `NEXT_PUBLIC_ADSENSE_SLOT_*` — the numeric unit ids from the AdSense dashboard
 * (`Account → Ad inventory`). They are per-format identifiers, not secrets, and
 * they differ per account, so they cannot be committed as literals. An unset
 * one renders nothing rather than a unit that would log an "invalid slot" error
 * on every page view; see `AD_SLOTS` below for the three to paste in.
 */

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/** The publisher account, matching public/ads.txt and the CSP. */
const ADSENSE_CLIENT = "ca-pub-7122533733437182";

/**
 * The three units the layout places. Fill each from the AdSense dashboard; a
 * missing entry simply omits that placement rather than emitting a broken one.
 */
export const AD_SLOTS = {
  /** Under the header block on a listing — after the intro, before the grid. */
  inContent: process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_CONTENT ?? "",
  /** End of a long article or story, after the last paragraph. */
  endOfContent: process.env.NEXT_PUBLIC_ADSENSE_SLOT_END_OF_CONTENT ?? "",
  /** Above the footer, site-wide. */
  footer: process.env.NEXT_PUBLIC_ADSENSE_SLOT_FOOTER ?? "",
} as const;

export type AdSlotName = keyof typeof AD_SLOTS;

/**
 * Reserved height, so a unit that has not been filled yet does not collapse
 * the paragraph above it and then shove the page down when it arrives. The
 * floor is deliberately taller than a 90px mobile banner: an
 * under-estimate costs CLS on fill, an over-estimate costs a little whitespace.
 */
export default function AdSlot({
  slot,
  className = "",
}: {
  slot: AdSlotName;
  className?: string;
}) {
  const pathname = usePathname() ?? "/";
  // Same rule as the loader in app/[lang]/layout.tsx: no unit, and no reserved
  // blank box, on pages built around third-party video.
  const slotId = adsAllowedOnPath(pathname) ? AD_SLOTS[slot] : "";
  const pushed = useRef(false);

  useEffect(() => {
    // No unit id means no `<ins>` was rendered, and a push with nothing to
    // fill makes the loader throw "All ins elements … already have ads".
    if (!slotId || pushed.current) return;
    pushed.current = true;
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.push({});
  }, [slotId]);

  if (!slotId) return null;

  return (
    <aside
      aria-label="advertisement"
      className={`my-10 flex min-h-[280px] w-full items-center justify-center overflow-hidden md:my-14 ${className}`}
    >
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}