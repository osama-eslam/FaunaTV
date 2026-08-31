/**
 * The visual centerpiece of the 404 / error experience — shared by
 * NotFoundView (the in-tree `notFound()` boundary), app/global-not-found.tsx
 * (unmatched URLs, which renders its own bare `<html>`/`<body>` with nothing
 * inherited), and the runtime error boundaries (app/[lang]/error.tsx,
 * app/global-error.tsx) via the `code` prop.
 *
 * Deliberately a plain function component with no hooks and no "use client"
 * of its own: global-not-found.tsx is a Server Component (it exports
 * `metadata`, which a Client Component cannot do), so this has to be safely
 * render-able from either a server or a client parent. Every animation here
 * is CSS-driven (see the "404 / error scene" block in globals.css) rather
 * than JS-driven, for the same reason — no framer-motion, no client-only
 * state, nothing that would force this into a client boundary.
 *
 * The scene: a paw trail fading into the dark as if the animal that made it
 * simply walked out of frame — "the trail goes cold here" reads naturally as
 * a 404 without ever needing to say so, and it's built entirely from the
 * site's own gold/dark palette and existing float-drift / glow-breathe
 * primitives, so it costs nothing extra to load.
 */

const PAW_COUNT = 5;

function PawPrint({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-6 w-6 text-accent-gold animate-paw-step md:h-8 md:w-8"
      style={{ ["--stagger-index" as string]: index }}
      aria-hidden="true"
    >
      <ellipse cx="24" cy="30" rx="11" ry="9" fill="currentColor" />
      <ellipse cx="10" cy="16" rx="4.5" ry="5.5" fill="currentColor" />
      <ellipse cx="21" cy="9" rx="4.5" ry="5.5" fill="currentColor" />
      <ellipse cx="33" cy="9" rx="4.5" ry="5.5" fill="currentColor" />
      <ellipse cx="41" cy="17" rx="4" ry="5" fill="currentColor" />
    </svg>
  );
}

export default function NotFoundScene({ code = "404" }: { code?: string }) {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-md select-none">
      {/* Ambient light orbs — reuses the site's own float-drift + glow-breathe keyframes. */}
      <div
        className="animate-float-drift animate-glow-breathe absolute -top-16 left-1/4 h-56 w-56 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, var(--accent-gold) 0%, transparent 70%)" }}
      />
      <div
        className="animate-float-drift animate-glow-breathe absolute -bottom-10 right-1/4 h-40 w-40 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, var(--accent-gold) 0%, transparent 70%)", animationDelay: "2.4s" }}
      />

      {/* Fireflies */}
      {[
        { top: "8%", left: "12%" },
        { top: "22%", left: "82%" },
        { top: "55%", left: "6%" },
        { top: "68%", left: "88%" },
        { top: "40%", left: "48%" },
      ].map((pos, i) => (
        <span
          key={i}
          className="animate-firefly absolute h-1.5 w-1.5 rounded-full bg-accent-gold-bright shadow-[0_0_8px_2px_rgba(221,192,138,0.7)]"
          style={{ ...pos, ["--stagger-index" as string]: i }}
        />
      ))}

      {/* The big glowing numeral/glyph — "404" here, a generic mark on the error boundary. */}
      <p className="animate-digits-glow relative font-heading text-[5.5rem] font-black leading-none tracking-tight text-accent-gold md:text-[7.5rem]">
        {code}
      </p>

      {/* A paw trail wandering off the edge — "the trail goes cold here". */}
      <div className="relative mt-2 flex h-10 items-end gap-3 opacity-90 md:h-12">
        {Array.from({ length: PAW_COUNT }).map((_, i) => (
          <div
            key={i}
            style={{
              transform: `translateY(${i % 2 === 0 ? "0px" : "-6px"})`,
              opacity: 1 - i * 0.15,
            }}
          >
            <PawPrint index={i} />
          </div>
        ))}
      </div>
    </div>
  );
}
