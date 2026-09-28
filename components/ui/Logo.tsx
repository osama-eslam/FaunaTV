import Image from "next/image";

/**
 * The widths the emblem is actually served at, smallest first, built by
 * scripts/assets/build-logo-variants.mjs from assets/icon-master.png.
 *
 * Every call site used to render `/icon.png` — a 984x930, 1.7MB, 32-bit RGBA
 * export — no matter how small the mark was drawn. The hero draws it at 132px
 * with `preload`, so that file was preloaded at the highest priority, above
 * the fold, on every route: by a wide margin the largest thing on the page and
 * the main reason First Contentful Paint sat above three seconds. The header,
 * footer, search overlay and dividers drew the same file at 28-64px.
 *
 * `variantFor` picks the smallest variant that still covers the requested size
 * at a 2x device pixel ratio, so the 132px hero emblem now costs 32KB and the
 * 28px header mark costs 8KB. The widths themselves are chosen to match these
 * call sites — see the note on `WIDTHS` in the build script before changing
 * either list, since the two have to be read together.
 */
const VARIANTS = [128, 288, 512] as const;

function variantFor(size: number): string {
  const needed = size * 2;
  const width = VARIANTS.find((w) => w >= needed) ?? VARIANTS[VARIANTS.length - 1];
  return `/icon-${width}.webp`;
}

/**
 * The site emblem — the lion/F monogram — set like a watch face.
 *
 * The source art is a circular monogram painted on an opaque
 * canvas, so the image itself is always clipped to a circle. Around it:
 *
 *   - `halo`   a soft gold aura and a rotating champagne hairline (default on);
 *   - `bezel`  a slowly turning, minute-marked bezel ring, for large sizes
 *              where the ticks are legible (the home page's emblem).
 *
 * A light sweep crosses the medallion on hover of any `.group` ancestor, and
 * on its own every few seconds when `bezel` is on.
 */
export default function Logo({
  size,
  className = "",
  halo = true,
  bezel = false,
  preload = false,
  eager = false,
}: {
  size: number;
  className?: string;
  halo?: boolean;
  bezel?: boolean;
  /**
   * Emits a `<link rel="preload">` for this variant AND marks the `<img>`
   * itself `fetchpriority="high"`. Reserve it for the one mark that is the
   * page's LCP element — the home page's hero emblem. Next.js 16 deprecated
   * the old `priority` prop in favour of `preload`; see the Image API docs.
   *
   * Two high-priority images compete rather than cooperate: the browser splits
   * the connection between them and neither arrives sooner, so a second mark on
   * the same page wants `eager`, not this.
   */
  preload?: boolean;
  /**
   * Loads immediately, at the browser's default image priority — for a mark
   * that is above the fold but is NOT the LCP element, such as the header's.
   *
   * It still gets a `<link rel="preload">`: React's server renderer emits one
   * for every `<img>` that is not `loading="lazy"`, and that is not something a
   * prop here can switch off. The difference from `preload` is the priority, and
   * on a congested mobile connection that is the difference that matters.
   */
  eager?: boolean;
}) {
  return (
    <span
      className={`logo-luxe relative inline-block shrink-0 ${bezel ? "logo-luxe-auto" : ""} ${className}`}
      style={{ width: size, height: size }}
    >
      {halo && (
        <>
          <span aria-hidden="true" className="logo-luxe-aura" />
          <span aria-hidden="true" className="logo-luxe-ring" />
        </>
      )}

      {bezel && <Bezel />}

      <span className="relative block h-full w-full overflow-hidden rounded-full">
        <Image
          src={variantFor(size)}
          // Still bypasses the loader: these are /public files, which
          // lib/imageLoader.ts returns unchanged anyway (see
          // lib/imageSource.ts). The variant above is the optimisation.
          unoptimized
          alt=""
          fill
          preload={preload}
          // `preload` alone only puts a hint in the head; the element itself
          // still renders at the browser's default image priority, which is
          // what left the hero emblem — the measured LCP element — queued
          // behind six preloaded font files. Raising the element's own
          // priority is the half that was missing.
          fetchPriority={preload ? "high" : undefined}
          loading={preload || eager ? "eager" : undefined}
          sizes={`${Math.ceil(size * 2)}px`}
          className="object-cover"
        />
        <span aria-hidden="true" className="logo-luxe-sweep" />
      </span>
    </span>
  );
}

/** Sixty minute marks, with every fifth one long and gold, on a turning ring. */
function Bezel() {
  const ticks = Array.from({ length: 60 }, (_, i) => i);
  return (
    <svg aria-hidden="true" viewBox="0 0 200 200" className="logo-luxe-bezel">
      <defs>
        <linearGradient id="bezel-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff3d1" />
          <stop offset="45%" stopColor="#d9b778" />
          <stop offset="100%" stopColor="#8f6a34" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="98" fill="none" stroke="url(#bezel-gold)" strokeWidth="0.6" opacity="0.7" />
      <circle cx="100" cy="100" r="86" fill="none" stroke="url(#bezel-gold)" strokeWidth="0.4" opacity="0.45" />
      {ticks.map((i) => {
        const major = i % 5 === 0;
        return (
          <line
            key={i}
            x1="100"
            y1="4.5"
            x2="100"
            y2={major ? 12.5 : 9}
            stroke={major ? "#e6c88a" : "rgba(255,255,255,0.35)"}
            strokeWidth={major ? 1.3 : 0.5}
            strokeLinecap="round"
            transform={`rotate(${i * 6} 100 100)`}
          />
        );
      })}
      <circle cx="100" cy="4" r="2.2" fill="#fff3d1" />
    </svg>
  );
}
