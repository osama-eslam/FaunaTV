import type { CSSProperties } from "react";
import Logo from "@/components/ui/Logo";

/**
 * The visual centerpiece of the 404 / error experience — shared by
 * NotFoundView (the in-tree `notFound()` boundary), app/global-not-found.tsx
 * (unmatched URLs, which renders its own bare `<html>`/`<body>`), and the
 * runtime error boundaries (app/[lang]/error.tsx, app/global-error.tsx) via
 * the `code` prop.
 *
 * Deliberately hook-free with no "use client" of its own: global-not-found is
 * a Server Component, so this must render from either side. Every animation
 * is CSS (the "404 / error scene" block in app/luxe.css).
 *
 * The scene: the numerals cast in chrome, with the emblem standing in for the
 * zero — the lion is the thing that is missing — a signal-lost scan line and
 * an occasional glitch across them, and a paw trail that keeps walking out of
 * frame: the trail goes cold here.
 */

const PAWS = 6;

function PawPrint() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5 text-accent-gold md:h-6 md:w-6" aria-hidden="true">
      <ellipse cx="24" cy="30" rx="11" ry="9" fill="currentColor" />
      <ellipse cx="10" cy="16" rx="4.5" ry="5.5" fill="currentColor" />
      <ellipse cx="21" cy="9" rx="4.5" ry="5.5" fill="currentColor" />
      <ellipse cx="33" cy="9" rx="4.5" ry="5.5" fill="currentColor" />
      <ellipse cx="41" cy="17" rx="4" ry="5" fill="currentColor" />
    </svg>
  );
}

function Digit({ value, index }: { value: string; index: number }) {
  return (
    <span className="nf-digit wm-chrome relative" style={{ "--i": index } as CSSProperties}>
      {value}
    </span>
  );
}

export default function NotFoundScene({ code = "404" }: { code?: string }) {
  const isNotFound = code === "404";

  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-xl select-none">
      {/* Orbit rings around the numerals. */}
      <div className="luxe-orbit pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[min(90vw,520px)] rounded-full border border-accent-gold/[0.14]">
        <span className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-gold-bright shadow-[0_0_14px_3px_rgb(var(--accent-gold-rgb)/0.7)]" />
      </div>
      <div className="luxe-orbit-rev pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[min(70vw,380px)] rounded-full border border-dashed border-white/[0.08]" />

      {/* Fireflies */}
      {[
        { top: "6%", left: "10%" },
        { top: "18%", left: "86%" },
        { top: "62%", left: "4%" },
        { top: "74%", left: "92%" },
        { top: "36%", left: "50%" },
      ].map((pos, i) => (
        <span
          key={i}
          className="animate-firefly absolute h-1.5 w-1.5 rounded-full bg-accent-gold-bright shadow-[0_0_8px_2px_rgb(var(--accent-gold-rgb)/0.7)]"
          style={{ ...pos, ["--stagger-index" as string]: i }}
        />
      ))}

      {/* The numerals, with a scan line passing over them. */}
      <div className="relative overflow-hidden py-6">
        <div className="nf-scan pointer-events-none absolute inset-0" />
        <div
          dir="ltr"
          className="wordmark-luxe wordmark-monument relative mx-auto flex items-center justify-center gap-[0.12em] text-[clamp(5rem,3rem+10vw,9.5rem)]"
        >
          {isNotFound ? (
            <>
              <Digit value="4" index={0} />
              <span className="nf-digit relative mx-[0.05em] inline-flex" style={{ "--i": 1 } as CSSProperties}>
                <span className="emblem-float inline-flex">
                  <Logo size={128} bezel className="scale-[0.8] md:scale-100" />
                </span>
              </span>
              <Digit value="4" index={2} />
            </>
          ) : (
            <Digit value={code} index={0} />
          )}
          {/* A gold ghost of the numerals that jolts now and then. */}
          <span className="nf-glitch flex items-center justify-center" aria-hidden="true">
            {isNotFound ? "4  4" : code}
          </span>
        </div>
      </div>

      {/* HUD line */}
      <div dir="ltr" className="mt-1 flex items-center justify-center gap-3">
        <span className="brand-rule brand-rule-in w-12 origin-right" />
        <span className="flex items-center gap-2 font-wordmark text-[0.6rem] tracking-[0.35em] text-white/45">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
          {isNotFound ? "SIGNAL LOST · TRAIL ENDS HERE" : "UNEXPECTED INTERRUPTION"}
        </span>
        <span className="brand-rule brand-rule-end brand-rule-in w-12 origin-left" />
      </div>

      {/* A paw trail that keeps walking out of frame. */}
      <div dir="ltr" className="relative mt-6 flex h-10 items-end justify-center gap-4">
        {Array.from({ length: PAWS }).map((_, i) => (
          <span
            key={i}
            className="inline-flex"
            style={{ transform: `translateY(${i % 2 === 0 ? 0 : -8}px) rotate(90deg)` }}
          >
            <span className="nf-paw inline-flex" style={{ "--i": i } as CSSProperties}>
              <PawPrint />
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
