"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { trackPageview } from "@/lib/analytics/track";

/**
 * Site-wide route cross-fade. No persistent chrome lives in the root
 * layout — every screen (Home, WorldScreen, LegendScreen) renders its own
 * Header/Footer — so a full-page fade+scale keyed by pathname is safe here
 * with nothing to visually fight.
 *
 * The fade is now the `.route-transition` keyframe in globals.css rather than
 * a framer-motion `<AnimatePresence>`, and the reason is where this component
 * sits: it is imported by app/[lang]/layout.tsx, so it was the one import
 * putting framer-motion into the chunk that *every* route on the site
 * downloads, parses and evaluates before it can hydrate — to fade one element
 * for 220ms. Pages that genuinely need the library (FeaturedDocumentary,
 * AmbientBackdrop, the admin dashboard) still import it and still pay for it;
 * the legal pages, the blog, the auth screens and the 404 no longer do.
 *
 * `key={pathname}` is what drives it: React tears down the old subtree and
 * mounts a new element, and a newly mounted element runs its `animation` from
 * the start. The keyframe is neutralised under `prefers-reduced-motion`
 * alongside every other animation in the stylesheet, which is what the old
 * `useReducedMotion()` early-return did by hand.
 *
 * The transition is now enter-only, where framer-motion cross-faded the
 * outgoing page out at the same time. See the note on `.route-transition` in
 * globals.css for why that trade is worth making.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // Public-site pageviews only — the admin dashboard's own navigation isn't
  // visitor traffic and would skew the numbers it's displaying.
  useEffect(() => {
    if (!pathname.startsWith("/super-admin")) trackPageview(pathname);
  }, [pathname]);

  return (
    <div key={pathname} className="route-transition">
      {children}
    </div>
  );
}
