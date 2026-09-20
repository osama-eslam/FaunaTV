"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, [data-card]";

/**
 * A gold ring that trails the native cursor and opens up over anything
 * clickable, plus a hairline scroll-progress bar across the top of the page.
 *
 * The native cursor is never hidden — the ring is an accent, not a
 * replacement, so nothing about pointing precision changes. Only mounted for
 * fine pointers and skipped entirely under reduced motion.
 */
export default function LuxeCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    let barRaf = 0;
    const updateBar = () => {
      barRaf = 0;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => {
      if (!barRaf) barRaf = requestAnimationFrame(updateBar);
    };
    updateBar();
    window.addEventListener("scroll", onScroll, { passive: true });

    const ring = ringRef.current;
    const dot = dotRef.current;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ring || !dot || !fine || reduced) {
      return () => window.removeEventListener("scroll", onScroll);
    }

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let scale = 1;
    let targetScale = 1;
    let raf = 0;
    let visible = false;

    /**
     * The loop only runs while the ring has somewhere to be.
     *
     * It used to start on mount and never stop — a second `requestAnimationFrame`
     * loop, alongside the backdrop's, writing two transforms every frame for
     * the whole life of the page. Before the pointer has entered the window
     * there is nothing to follow, and the ring is invisible anyway; after it
     * leaves, the ring is hidden again. Both were animating an element nobody
     * could see, from the first moment of hydration onwards.
     *
     * It now starts on the first mouse movement and parks itself once the
     * ring has settled on its target, waking again on the next move. Idle
     * cost is zero; the movement itself is unchanged.
     */
    const SETTLED = 0.05;

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      scale += (targetScale - scale) * 0.15;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale})`;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;

      // Once the ring has caught up with the cursor and the hover scale has
      // resolved, there is nothing left to interpolate until the next event.
      const atRest =
        Math.abs(x - rx) < SETTLED &&
        Math.abs(y - ry) < SETTLED &&
        Math.abs(targetScale - scale) < SETTLED;
      if (atRest) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        rx = x;
        ry = y;
        ring.style.opacity = "1";
        dot.style.opacity = "1";
      }
      const hit = (e.target as Element | null)?.closest?.(INTERACTIVE);
      targetScale = hit ? 1.9 : 1;
      ring.dataset.hover = hit ? "1" : "0";
      wake();
    };
    const onDown = () => {
      targetScale *= 0.8;
      wake();
    };
    const onUp = () => {
      targetScale /= 0.8;
      wake();
    };
    const onLeave = () => {
      visible = false;
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      if (barRaf) cancelAnimationFrame(barRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px]">
        <div
          ref={barRef}
          className="luxe-progress h-full w-full origin-left [transform:scaleX(0)] rtl:origin-right"
        />
      </div>
      <div ref={ringRef} aria-hidden="true" className="luxe-cursor-ring" />
      <div ref={dotRef} aria-hidden="true" className="luxe-cursor-dot" />
    </>
  );
}
