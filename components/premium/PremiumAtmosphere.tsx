/**
 * The ambient layer behind the Premium collection.
 *
 * Four very soft radial washes drifting on long, mutually prime periods, plus a
 * single fixed vignette to keep the edges from lifting. That is the whole
 * effect, and the restraint is the design rather than a shortcut:
 *
 * - **Long and out of phase.** 34s/41s/47s/53s. Nothing shares a period, so the
 *   layer never visibly repeats or lands on a beat — the eye reads slow
 *   weather rather than a loop. Anything under ~20s starts to pulse, which is
 *   the "dramatic" this is meant to avoid.
 * - **Low opacity, no hard edges.** Each wash tops out around 0.10 and fades to
 *   transparent well inside its own box, so there is never a visible disc — only
 *   a shift in the dark.
 * - **Gold, with one cool counterweight.** Three washes carry the premium gold
 *   the rest of these surfaces use; one carries the ocean tint so the field has
 *   some depth instead of reading as a single flat glow.
 *
 * `fixed` rather than `absolute`: the collection scrolls past it instead of
 * dragging it along, which is what makes it feel like a room the content sits
 * in. `-z-10` puts it behind the page's own content but still above the page
 * background.
 *
 * Motion is handled entirely by `.animate-float-drift`, which globals.css
 * already neutralizes under `prefers-reduced-motion` along with every other
 * animation on the site. Nothing here needs its own media query, and adding one
 * would be a second place to keep in step.
 *
 * A Server Component — it holds no state, reads nothing, and renders the same
 * markup for everyone, so there is no reason to ship it to the browser.
 */

type Wash = {
  /** Positioning + size, as Tailwind classes. */
  box: string;
  /** "R G B", matching the convention in globals.css / lib/worldTheme.ts. */
  tint: string;
  peak: number;
  seconds: number;
  delay: number;
};

const WASHES: Wash[] = [
  // Top, behind the masthead — reinforces the gold radial the section header
  // already draws rather than competing with it.
  { box: "-top-[18%] -start-[10%] h-[70vh] w-[70vw]", tint: "201 169 106", peak: 0.1, seconds: 34, delay: 0 },
  // The cool counterweight, low and on the opposite side.
  { box: "top-[38%] -end-[14%] h-[62vh] w-[58vw]", tint: "86 176 214", peak: 0.07, seconds: 41, delay: -7 },
  // Deep in the page, so scrolling reveals something rather than repeating.
  { box: "top-[72%] start-[8%] h-[58vh] w-[54vw]", tint: "201 169 106", peak: 0.08, seconds: 47, delay: -13 },
  // Wide, centred, slowest — the base layer the other three move against.
  { box: "top-[18%] start-[22%] h-[80vh] w-[64vw]", tint: "158 128 214", peak: 0.05, seconds: 53, delay: -21 },
];

export default function PremiumAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {WASHES.map((wash) => (
        <div
          key={`${wash.box}-${wash.tint}`}
          // Lighter blur on phones. A 100px blur over four elements each the
          // size of most of the viewport is one of the more expensive things a
          // mobile GPU can be asked to composite every frame, and at phone
          // dimensions 60px already reads as an edgeless wash — the extra
          // radius buys nothing visible and costs frames.
          className={`animate-float-drift absolute rounded-full blur-[60px] sm:blur-[100px] ${wash.box}`}
          style={{
            background: `radial-gradient(circle at 50% 50%, rgb(${wash.tint} / ${wash.peak}) 0%, rgb(${wash.tint} / 0) 68%)`,
            animationDuration: `${wash.seconds}s`,
            // Negative delays start each wash already partway through its cycle,
            // so the four are out of phase on first paint instead of all
            // beginning together and only separating a minute later.
            animationDelay: `${wash.delay}s`,
          }}
        />
      ))}

      {/* Holds the corners down. Without it the washes reach the viewport edge
          and the whole page reads as though it is glowing outward. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% 40%, transparent 30%, rgb(13 13 13 / 0.55) 100%)",
        }}
      />
    </div>
  );
}
