"use client";

import { useEffect, useRef, useState } from "react";

/**
 * One-shot scroll reveal.
 *
 * A block rises once, the first time it enters the viewport, then the observer
 * disconnects and it is left alone for the rest of the session. The previous
 * implementation re-animated a section every time it scrolled back into view,
 * which kept observers and style recalculation running the whole way down the
 * page — and made scrolling back up feel restless rather than premium.
 *
 * The reveal class is added imperatively rather than through state, so a
 * section never re-renders just to animate, and the animation itself is pure
 * CSS (`.reveal` / `.reveal-in`) with no animation library mounted per section.
 *
 * Apply the `reveal` class to the same element that receives the ref.
 */
export function useReveal<T extends HTMLElement>(delayMs = 0) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (delayMs) node.style.animationDelay = `${delayMs}ms`;

    const show = () => node.classList.add("reveal-in");

    // Without IntersectionObserver, show immediately rather than never.
    if (typeof IntersectionObserver === "undefined") {
      show();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        show();
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [delayMs]);

  return ref;
}

/**
 * Subtle scroll-driven parallax translate, generalized from Hero's own
 * hand-rolled scroll listener. Owns only the translate (no baked-in base
 * scale — callers that need edge coverage keep their own `scale-*` class),
 * so it composes cleanly with any element. A no-op under
 * prefers-reduced-motion.
 */
export function useParallax<T extends HTMLElement>(strength = 0.12) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let ticking = false;

    const apply = () => {
      ticking = false;
      const rect = node.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top, 0), rect.height);
      node.style.transform = `translate3d(0, ${(progress * strength).toFixed(1)}px, 0)`;
    };

    apply();
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(apply);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [strength]);

  return ref;
}

/**
 * One-shot reveal for a whole grid of items: a single IntersectionObserver
 * on the container flips `revealed` once, so callers can stagger many
 * children (via CSS `--stagger-index` delays) without mounting one
 * observer per card.
 */
export function useGridReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setRevealed(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, revealed };
}

/**
 * A one-shot, ease-out count-up from 0 to `target`, driven by a single
 * requestAnimationFrame loop (cheap and bounded — it stops itself once the
 * duration elapses, no ongoing timers). Under prefers-reduced-motion it
 * skips straight to `target` with no animation.
 */
function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function useCountUp(target: number, durationMs = 1400) {
  const [value, setValue] = useState(() => (prefersReducedMotion() ? target : 0));

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);

  return value;
}
