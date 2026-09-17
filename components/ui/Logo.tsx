import Image from "next/image";

/**
 * The site emblem — the lion/F monogram — set like a watch face.
 *
 * The source art (public/icon.png) is a circular monogram painted on an opaque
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
  priority = false,
}: {
  size: number;
  className?: string;
  halo?: boolean;
  bezel?: boolean;
  priority?: boolean;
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
          src="/icon.png"
          unoptimized
          alt=""
          fill
          priority={priority}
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
