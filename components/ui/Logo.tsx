import Image from "next/image";

/**
 * The site mark, masked to a perfect circle. The source art (public/icon.png)
 * is a circular lion/gold-ring monogram painted on an opaque square canvas —
 * every render site needs the same rounded-full + overflow-hidden clip, or
 * that square canvas shows as a sharp-cornered patch on anything but a pure
 * black backdrop. `size` must produce a square box (object-cover on a 1:1
 * source inside a 1:1 box never crops the art).
 */
export default function Logo({ size, className = "" }: { size: number; className?: string }) {
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-full ${className}`}
      style={{ width: size, height: size }}
    >
      <Image src="/icon.png" alt="" fill sizes={`${size}px`} className="object-cover" />
    </span>
  );
}
