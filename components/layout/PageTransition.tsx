"use client";

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { trackPageview } from "@/lib/analytics/track";

/**
 * Site-wide route cross-fade. No persistent chrome lives in the root
 * layout — every screen (Home, WorldScreen, LegendScreen) renders its own
 * Header/Footer — so a full-page fade+scale keyed by pathname is safe here
 * with nothing to visually fight.
 *
 * Deliberately not `mode="wait"`: a sequential exit-then-enter would add
 * latency to every navigation. The default concurrent crossfade keeps both
 * animating together (~220ms total) instead.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  // Public-site pageviews only — the admin dashboard's own navigation isn't
  // visitor traffic and would skew the numbers it's displaying.
  useEffect(() => {
    if (!pathname.startsWith("/super-admin")) trackPageview(pathname);
  }, [pathname]);

  if (prefersReducedMotion) return <>{children}</>;

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
