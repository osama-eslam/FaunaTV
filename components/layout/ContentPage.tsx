import Eyebrow from "@/components/ui/Eyebrow";

/**
 * The `<main>` of every knowledge page — the seven section listings, the tag
 * archives, and anything else that is "a title, a lede, then content".
 *
 * Eight routes carried a byte-identical copy of this markup: the same
 * `<main>`, the same absolutely-positioned gold aura with the same
 * `h-[460px] opacity-[0.15]` and the same inline radial-gradient string, the
 * same `max-w-6xl px-6 pb-28 pt-32 md:px-10 md:pt-44` container, and the same
 * hand-sized `<h1>`. Eight copies is how the encyclopedia ended up laid out at
 * a different column width and a different heading size from the archive it is
 * part of, and it is why fixing either meant finding all eight.
 *
 * What changed in the consolidation, deliberately:
 *
 *   - The `<h1>` is on the shared fluid type scale (`--text-h1`) instead of
 *     `text-4xl md:text-5xl`, so it grows with the viewport rather than
 *     snapping once, and matches the display heading used elsewhere.
 *   - The column and gutters come from `.reading-container`, so every page on
 *     the site shares one content width.
 *   - The aura is a real layer with its own token-driven gold rather than an
 *     inline gradient string repeated eight times, and it sits *behind* the
 *     content with `isolation` so it can never intercept a click.
 */
export default function ContentPage({
  eyebrow,
  title,
  lede,
  children,
  /** Rendered directly under the lede, inside the header block. */
  headerExtra,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  children: React.ReactNode;
  headerExtra?: React.ReactNode;
}) {
  return (
    <main className="relative isolate z-10 flex-1">
      {/*
        The gold aura that bleeds down from the masthead. `pointer-events-none`
        matters: it spans the full width over the top 460px of the page, which
        is exactly where the first row of links sits.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[460px] opacity-[0.15]"
        style={{
          background:
            "radial-gradient(ellipse 70% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
        }}
      />

      <div className="reading-container relative pb-28 pt-32 md:pt-44">
        <header className="max-w-3xl">
          <Eyebrow label={eyebrow} size="lg" />
          <h1 className="mt-5 font-heading text-h1 font-black leading-heading text-white">
            {title}
          </h1>
          {lede && <p className="mt-5 text-lede leading-body text-neutral-400">{lede}</p>}
          {headerExtra}
        </header>

        {children}
      </div>
    </main>
  );
}
