import Eyebrow from "@/components/ui/Eyebrow";
import LuxeTitle from "@/components/ui/LuxeTitle";
import AdSlot from "@/components/ads/AdSlot";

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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_60%_90%_at_50%_0%,rgb(var(--accent-gold-rgb)/0.16),transparent_70%)]"
      />

      <div className="reading-container relative pb-28 pt-32 md:pt-40">
        <header className="glass-luxe luxe-page-head relative overflow-hidden rounded-[2rem] px-6 py-12 md:px-14 md:py-16">
          {/* A slow orbit and a soft light set into the masthead corner. */}
          <div
            aria-hidden="true"
            className="luxe-orbit pointer-events-none absolute top-0 left-full -z-10 aspect-square w-[520px] rounded-full border border-accent-gold/[0.14] rtl:left-0"
          >
            <span className="absolute top-1/2 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-gold-bright shadow-[0_0_14px_3px_rgb(var(--accent-gold-rgb)/0.7)]" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -end-24 -z-10 h-72 w-72 rounded-full bg-accent-gold/[0.12] blur-[80px]"
          />

          <div className="max-w-3xl">
            <Eyebrow label={eyebrow} size="lg" />
            <h1 className="mt-6 font-heading text-[clamp(2.4rem,1.6rem+3vw,4rem)] font-black leading-[1.12] tracking-[-0.015em]">
              <LuxeTitle title={title} />
            </h1>
            {lede && <p className="mt-6 max-w-2xl text-lede leading-body text-neutral-300/80">{lede}</p>}
            {headerExtra}
          </div>
        </header>

        {/*
          The in-content ad unit, on every listing and tag archive.

          Placed between the masthead and the grid rather than at the foot of
          the page: a unit above the fold area of a listing is visible to the
          reader who lands there, and it is the placement that keeps a grid of
          cards from pushing the ad so far down that the "ads.txt says this site
          is monetised but there is nothing on it" reading comes back.

          Full-width rather than in the reading column — a 336px unit inside the
          720px column leaves two rivers of dead space either side of it on
          desktop, which reads as a layout bug rather than as an advertisement.
        */}
        <AdSlot slot="inContent" />

        {children}
      </div>
    </main>
  );
}
