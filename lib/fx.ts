"use client";

import { useCallback, useEffect, useRef } from "react";

function motionAllowed() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Pulls an element a little way towards the cursor while it hovers, then
 * springs it back. Writes a transform straight to the node — no re-render.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.28) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !motionAllowed()) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;

    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      node.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      if (Math.abs(tx - x) > 0.05 || Math.abs(ty - y) > 0.05) raf = requestAnimationFrame(loop);
      else raf = 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      const r = node.getBoundingClientRect();
      tx = (e.clientX - (r.left + r.width / 2)) * strength;
      ty = (e.clientY - (r.top + r.height / 2)) * strength;
      kick();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      kick();
    };

    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
      node.style.transform = "";
    };
  }, [strength]);

  return ref;
}

/**
 * Handlers for a 3D tilt + specular sheen. They set `--rx`, `--ry` (degrees)
 * and `--mx`, `--my` (percent) on the element they are attached to; the
 * `.luxe-tilt` / `.luxe-sheen` CSS turns those into the effect.
 */
export function useTiltHandlers(maxDeg = 7) {
  const frame = useRef(0);

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== "mouse") return;
      const el = e.currentTarget;
      const { clientX, clientY } = e;
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        const r = el.getBoundingClientRect();
        const px = (clientX - r.left) / r.width;
        const py = (clientY - r.top) / r.height;
        el.style.setProperty("--rx", `${((0.5 - py) * maxDeg).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${((px - 0.5) * maxDeg).toFixed(2)}deg`);
        el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      });
    },
    [maxDeg]
  );

  const onPointerLeave = useCallback((e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    if (frame.current) {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    }
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }, []);

  return { onPointerMove, onPointerLeave };
}

/**
 * Tracks the pointer inside a section as `--sx` / `--sy` (px), for spotlight
 * backgrounds that follow the cursor.
 */
export function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !motionAllowed()) return;
    let raf = 0;
    let cx = 0;
    let cy = 0;
    const onMove = (e: PointerEvent) => {
      const r = node.getBoundingClientRect();
      cx = e.clientX - r.left;
      cy = e.clientY - r.top;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        node.style.setProperty("--sx", `${cx}px`);
        node.style.setProperty("--sy", `${cy}px`);
        // Normalised -1..1 for layered parallax.
        node.style.setProperty("--px", ((cx / r.width) * 2 - 1).toFixed(3));
        node.style.setProperty("--py", ((cy / r.height) * 2 - 1).toFixed(3));
      });
    };
    node.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      node.removeEventListener("pointermove", onMove);
    };
  }, []);

  return ref;
}
