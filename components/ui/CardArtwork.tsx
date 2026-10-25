"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { needsUnoptimized } from "@/lib/imageSource";

/**
 * A card's `fill` artwork, with a surface of its own for when there is none.
 *
 * The cards reserve their frame with an aspect ratio, so a missing or broken
 * image never collapses the layout — but a failed load still painted the
 * browser's broken-image glyph and the alt text over the card. A source that
 * is empty, or that errors, is replaced by the same soft gold surface
 * VideoCard already drew for films without a thumbnail, so the card keeps its
 * look while the artwork is unavailable.
 *
 * The failure is remembered per source, so a card that is later handed a
 * different image tries again instead of staying on the fallback.
 */
export default function CardArtwork({
  src,
  alt,
  ...props
}: Omit<ImageProps, "src" | "unoptimized" | "onError"> & { src: string | null | undefined }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgb(var(--accent-gold-rgb)/0.14),transparent_65%)]"
      />
    );
  }

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      unoptimized={needsUnoptimized(src)}
      onError={() => setFailedSrc(src)}
    />
  );
}
