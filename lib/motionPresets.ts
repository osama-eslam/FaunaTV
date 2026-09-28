"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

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
  // Always false on the first render, on the server and the client alike —
  // deriving it from `typeof IntersectionObserver` made the server render
  // every grid as revealed and the client as hidden, a hydration mismatch.
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(frame);
    }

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
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/**
 * The motion preference read as an external store rather than during render.
 * A media query only exists in the browser, so reading it while rendering
 * makes the first client render disagree with the server HTML for exactly
 * those visitors who ask for reduced motion. useSyncExternalStore is React's
 * answer to that: it hydrates against `getServerSnapshot` and then re-renders
 * if the real client value differs — the same approach lib/i18n/language.tsx
 * already uses for the stored language.
 */
function subscribeReducedMotion(onChange: () => void): () => void {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/** The server has no media queries; assume motion is allowed. */
function getReducedMotionServerSnapshot(): boolean {
  return false;
}

/**
 * The visitor's motion preference, hydration-safe.
 *
 * Exported so the home page does not have to reach for framer-motion's
 * `useReducedMotion` to answer the same question. That import was the only
 * thing pulling an animation library into the home page's first-load
 * JavaScript — AmbientBackdrop and FeaturedDocumentary each wanted one boolean
 * out of it — and a boolean is not worth a library on the critical path.
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
}

/**
 * True on a touch screen — no hover, no pointer to follow.
 *
 * Same store pattern and the same reason: read during render, a media query
 * that only exists in the browser makes the first client render disagree with
 * the server HTML.
 */
const COARSE_POINTER_QUERY = "(pointer: coarse)";

function subscribeCoarsePointer(onChange: () => void): () => void {
  const query = window.matchMedia(COARSE_POINTER_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getCoarsePointerSnapshot(): boolean {
  return window.matchMedia(COARSE_POINTER_QUERY).matches;
}

/** The server has no pointer; assume a fine one and let the client correct it. */
function getCoarsePointerServerSnapshot(): boolean {
  return false;
}

export function useCoarsePointer(): boolean {
  return useSyncExternalStore(
    subscribeCoarsePointer,
    getCoarsePointerSnapshot,
    getCoarsePointerServerSnapshot
  );
}

export function useCountUp(target: number, durationMs = 1400) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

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
  }, [target, durationMs, reducedMotion]);

  // Reduced motion lands on the final number directly instead of animating —
  // derived here rather than pushed through setState, so the animation state
  // never needs a synchronous write from inside the effect.
  return reducedMotion ? target : value;
}
