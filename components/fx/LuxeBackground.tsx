"use client";

import { useEffect, useRef } from "react";

/**
 * The site-wide living backdrop: a slow aurora of champagne, emerald and
 * midnight light, a field of gold dust that drifts, twinkles and parts around
 * the cursor, and a constellation of hairlines that ties the nearest motes to
 * the pointer.
 *
 * One fixed <canvas> behind everything (`-z-10`), drawn on a single rAF loop.
 * Cost is kept flat on purpose:
 *   - the aurora is painted into a quarter-resolution buffer and upscaled, so
 *     the softness comes from the upscale rather than from a blur filter;
 *   - the device pixel ratio is capped, and the mote count scales with the
 *     viewport area and is capped too;
 *   - each mote's halo is a pre-rendered sprite, not a gradient allocated per
 *     mote per frame;
 *   - the loop stops entirely while the tab is hidden;
 *   - under prefers-reduced-motion, on touch screens and on low-end hardware a
 *     single still frame is drawn and nothing is scheduled after it.
 *
 * The still frame on phones is not optional polish. A full-screen canvas
 * redrawn sixty times a second sits *behind* every frosted (backdrop-filter)
 * surface on the page, so each frame forced the phone to re-blur every glass
 * card too — while it was also scrolling. That is what froze and crashed
 * mobile browsers on a fast scroll.
 */

type Mote = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  depth: number;
  phase: number;
  speed: number;
  hue: 0 | 1 | 2;
};

type Orb = {
  ax: number;
  ay: number;
  rx: number;
  ry: number;
  size: number;
  speed: number;
  phase: number;
  color: [number, number, number];
  alpha: number;
};

const MAX_DPR = 1.25;
/** ~25fps. See the note in `frame` for why the cap is about invalidation. */
const MIN_FRAME_MS = 1000 / 25 - 1;
const LINK_DIST = 150;
const REPEL_DIST = 130;

const ORBS: Orb[] = [
  { ax: 0.18, ay: 0.12, rx: 0.12, ry: 0.08, size: 0.62, speed: 0.045, phase: 0, color: [207, 174, 111], alpha: 0.16 },
  { ax: 0.85, ay: 0.3, rx: 0.1, ry: 0.14, size: 0.55, speed: 0.037, phase: 2.1, color: [24, 92, 80], alpha: 0.2 },
  { ax: 0.5, ay: 0.85, rx: 0.2, ry: 0.06, size: 0.7, speed: 0.03, phase: 4.2, color: [34, 48, 110], alpha: 0.2 },
  { ax: 0.72, ay: 0.72, rx: 0.08, ry: 0.1, size: 0.4, speed: 0.052, phase: 1.3, color: [180, 110, 60], alpha: 0.1 },
  { ax: 0.3, ay: 0.55, rx: 0.14, ry: 0.12, size: 0.45, speed: 0.041, phase: 3.4, color: [110, 60, 140], alpha: 0.08 },
];

const MOTE_TINTS: [number, number, number][] = [
  [236, 210, 156],
  [255, 244, 222],
  [207, 174, 111],
];

export default function LuxeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const aurora = document.createElement("canvas");
    const actx = aurora.getContext("2d");
    if (!actx) return;

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowEnd = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
    // "still" = draw once, never loop.
    const still =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches || coarse || lowEnd;

    // One soft halo per tint, drawn once. Scaling a sprite with drawImage is a
    // texture copy; a fresh radial gradient per mote per frame was not.
    const SPRITE = 64;
    const sprites = MOTE_TINTS.map(([r, g, b]) => {
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = SPRITE;
      const sctx = sprite.getContext("2d");
      if (sctx) {
        const half = SPRITE / 2;
        const halo = sctx.createRadialGradient(half, half, 0, half, half, half);
        halo.addColorStop(0, `rgba(${r},${g},${b},0.35)`);
        halo.addColorStop(1, `rgba(${r},${g},${b},0)`);
        sctx.fillStyle = halo;
        sctx.fillRect(0, 0, SPRITE, SPRITE);
      }
      return sprite;
    });

    let w = 0;
    let h = 0;
    let dpr = 1;
    let motes: Mote[] = [];
    let raf = 0;
    let running = false;
    /** Set once the deferred start below has fired; see the note there. */
    let begun = false;
    let idleHandle = 0;
    let last = performance.now();
    let t = Math.random() * 1000;

    // The pointer as the loop sees it: a smoothed follower of the raw target,
    // so the spotlight glides instead of snapping to every mousemove.
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false, energy: 0 };
    let scrollY = window.scrollY;
    let scrollSmooth = scrollY;

    const seed = () => {
      const area = w * h;
      const count = Math.min(coarse ? 42 : 100, Math.round(area / (coarse ? 20000 : 13500)));
      motes = Array.from({ length: count }, () => {
        const depth = 0.25 + Math.random() * 0.75;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.08,
          vy: -(0.05 + Math.random() * 0.18) * depth,
          r: 0.4 + Math.random() * 1.5 * depth,
          depth,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 1.6,
          hue: Math.floor(Math.random() * 3) as 0 | 1 | 2,
        };
      });
    };

    const resize = () => {
      // A phone's address bar showing and hiding changes innerHeight on every
      // change of scroll direction. The canvas is CSS-sized to fill its box, so
      // a height-only change just stretches the (blurry) frame slightly —
      // re-allocating and redrawing it mid-scroll bought nothing.
      if (coarse && w === window.innerWidth && h > 0) return;
      dpr = Math.min(window.devicePixelRatio || 1, still ? 1 : MAX_DPR);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      aurora.width = Math.max(1, Math.round(w / 5));
      aurora.height = Math.max(1, Math.round(h / 5));
      seed();
    };

    const drawAurora = () => {
      const aw = aurora.width;
      const ah = aurora.height;
      actx.globalCompositeOperation = "source-over";
      actx.fillStyle = "#0b0b0e";
      actx.fillRect(0, 0, aw, ah);
      actx.globalCompositeOperation = "lighter";
      const base = Math.max(aw, ah);
      // Scrolling nudges the whole aurora, so the page feels like it moves
      // through the light rather than the light being pasted on the glass.
      const drift = (scrollSmooth / Math.max(h, 1)) * 0.06;
      for (const o of ORBS) {
        const cx = (o.ax + Math.sin(t * o.speed + o.phase) * o.rx) * aw;
        const cy = (o.ay + Math.cos(t * o.speed * 0.8 + o.phase) * o.ry - (drift % 1)) * ah;
        const r = o.size * base * (1 + Math.sin(t * o.speed * 1.7 + o.phase) * 0.08);
        const g = actx.createRadialGradient(cx, cy, 0, cx, cy, r);
        const [cr, cg, cb] = o.color;
        g.addColorStop(0, `rgba(${cr},${cg},${cb},${o.alpha})`);
        g.addColorStop(0.45, `rgba(${cr},${cg},${cb},${o.alpha * 0.35})`);
        g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
        actx.fillStyle = g;
        actx.fillRect(0, 0, aw, ah);
      }
      // The cursor carries its own small warm light through the aurora.
      if (pointer.active) {
        const px = pointer.x / 4;
        const py = pointer.y / 4;
        const pr = base * 0.22;
        const g = actx.createRadialGradient(px, py, 0, px, py, pr);
        g.addColorStop(0, `rgba(236,210,156,${0.1 + pointer.energy * 0.06})`);
        g.addColorStop(1, "rgba(236,210,156,0)");
        actx.fillStyle = g;
        actx.fillRect(0, 0, aw, ah);
      }
    };

    const frame = (now: number, force = false) => {
      // Reschedule first, then decide whether this tick actually draws. The
      // loop keeps running at the display's rate; only the drawing is capped.
      if (running) raf = requestAnimationFrame(frame);

      // Twenty-five frames a second, not sixty, and the saving is not in the
      // drawing — it is in what the drawing invalidates. This canvas is a
      // full-viewport `position: fixed` layer underneath the entire document,
      // and the document used to be full of frosted (backdrop-filter)
      // surfaces. Every frame painted here marks their backdrop dirty, so the
      // browser re-rasterises each frosted surface in view as well. That work
      // is what is actually being cut. The card chips dropped their blurs
      // (see the card-chip note in globals.css), so the surviving frosted
      // surfaces are the few the eye rests on — and the canvas repaints them
      // fewer times per second than before.
      //
      // Nothing visible is lost. The aurora orbits at 0.03-0.05 radians per
      // second and the motes drift a fraction of a pixel per frame; neither
      // resolves anything at 60fps that it does not at 25. `dt` is measured
      // from the last frame that drew, so the motion runs at the same speed
      // either way — it advances in larger steps, not slower ones.
      if (!force && now - last < MIN_FRAME_MS) return;

      const dt = Math.min((now - last) / 16.667, 3);
      last = now;
      t += 0.016 * dt;

      pointer.x += (pointer.tx - pointer.x) * 0.12 * dt;
      pointer.y += (pointer.ty - pointer.y) * 0.12 * dt;
      pointer.energy *= 0.94;
      scrollSmooth += (scrollY - scrollSmooth) * 0.08 * dt;

      drawAurora();

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(aurora, 0, 0, w, h);

      // Motes.
      ctx.globalCompositeOperation = "lighter";
      const scrollShift = scrollSmooth * 0.15;
      const near: { x: number; y: number; d: number }[] = [];

      for (const m of motes) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;

        // Screen-space position including depth parallax from scrolling.
        let sy = m.y - scrollShift * m.depth;
        sy = ((sy % (h + 40)) + h + 40) % (h + 40) - 20;
        let sx = m.x;

        if (pointer.active) {
          const dx = sx - pointer.x;
          const dy = sy - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < REPEL_DIST && d > 0.01) {
            const f = (1 - d / REPEL_DIST) ** 2;
            m.vx += (dx / d) * f * 0.35 * m.depth;
            m.vy += (dy / d) * f * 0.35 * m.depth;
          }
          if (d < LINK_DIST) near.push({ x: sx, y: sy, d });
        }

        // Friction back towards the mote's resting drift.
        m.vx *= 0.96;
        m.vy = m.vy * 0.96 + -(0.05 + m.depth * 0.12) * 0.04;

        if (m.x < -20) m.x = w + 20;
        else if (m.x > w + 20) m.x = -20;
        sx = m.x;

        const tw = 0.45 + 0.55 * Math.sin(t * m.speed * 2 + m.phase);
        const a = (0.25 + tw * 0.6) * m.depth;
        const [r, g, b] = MOTE_TINTS[m.hue];
        const rad = m.r * (1 + tw * 0.4);

        // Soft halo, then a bright core.
        ctx.globalAlpha = Math.min(1, a);
        ctx.drawImage(sprites[m.hue], sx - rad * 5, sy - rad * 5, rad * 10, rad * 10);
        ctx.globalAlpha = 1;

        ctx.fillStyle = `rgba(${r},${g},${b},${Math.min(1, a + 0.15)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // Constellation — hairlines from the pointer to its nearest motes, and
      // between those motes, fading with distance.
      if (near.length) {
        ctx.globalCompositeOperation = "source-over";
        ctx.lineWidth = 0.6;
        near.sort((a, b) => a.d - b.d);
        const pts = near.slice(0, 9);
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          const alpha = (1 - p.d / LINK_DIST) * 0.45;
          ctx.strokeStyle = `rgba(236,210,156,${alpha})`;
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
          for (let j = i + 1; j < pts.length; j++) {
            const q = pts[j];
            const dd = Math.hypot(p.x - q.x, p.y - q.y);
            if (dd > 90) continue;
            ctx.strokeStyle = `rgba(236,210,156,${(1 - dd / 90) * 0.18})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
    };

    const start = () => {
      if (running || still) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (!pointer.active) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }
      const moved = Math.hypot(e.clientX - pointer.tx, e.clientY - pointer.ty);
      pointer.energy = Math.min(1, pointer.energy + moved / 200);
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      // Only resume a loop that was already allowed to begin — returning to
      // the tab must not pre-empt the deferral below.
      else if (begun) start();
    };
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        if (!running) frame(performance.now(), true);
      }, 120);
    };

    resize();

    /**
     * One still frame now; the loop only later.
     *
     * The backdrop has to be on screen immediately — it is the page's
     * background, and starting it blank would be a visible flash. But it does
     * not have to be *moving* immediately, and it used to start its loop the
     * instant this effect ran, which is during hydration: the exact moment the
     * browser is also attaching React to ~5,600 nodes, decoding the artwork
     * above the fold and laying out the first screen. A full-viewport canvas
     * repainting underneath all of that, and dirtying every frosted surface
     * each time it did, was competing with the work the reader is actually
     * waiting for. That is what the first few seconds felt heavy.
     *
     * So: paint the first frame, then wait for the page to finish loading and
     * for the main thread to go idle before anything starts animating. The
     * `timeout` is a backstop — on a page that never reaches a genuine idle
     * moment, the backdrop should still come alive rather than sit frozen.
     */
    frame(performance.now(), true);

    const beginAnimating = () => {
      begun = true;
      start();
    };
    const scheduleStart = () => {
      const ric = window.requestIdleCallback;
      if (ric) idleHandle = ric(beginAnimating, { timeout: 2000 });
      else idleHandle = window.setTimeout(beginAnimating, 600);
    };
    if (!still) {
      if (document.readyState === "complete") scheduleStart();
      else window.addEventListener("load", scheduleStart, { once: true });
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      // The deferred start may still be pending — as a queued idle callback,
      // as a timeout, or as a `load` listener that has not fired yet. All
      // three have to go, or a backdrop for an unmounted component comes to
      // life and keeps drawing into a canvas nothing is showing.
      window.removeEventListener("load", scheduleStart);
      if (idleHandle) {
        if (window.cancelIdleCallback) window.cancelIdleCallback(idleHandle);
        window.clearTimeout(idleHandle);
      }
      window.clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
      {/* A faint architectural grid that fades out towards the edges. */}
      <div className="luxe-grid absolute inset-0" />
      <div className="hero-grain absolute inset-0" />
      <div className="luxe-vignette absolute inset-0" />
    </div>
  );
}
