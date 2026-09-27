"use client";

import { memo } from "react";
import Image from "next/image";
import { needsUnoptimized } from "@/lib/imageSource";
import Link from "@/components/ui/Link";
import { useAmbient } from "@/components/sections/AmbientBackdrop";
import type { ShelfCardData } from "@/lib/useHomeFeed";
import { useTiltHandlers } from "@/lib/fx";

export type CardVariant = "icon" | "collection" | "compact" | "feature";

const FRAME: Record<CardVariant, { box: string; sizes: string }> = {
  icon: {
    box: "w-[280px] sm:w-[336px]",
    sizes: "(min-width: 640px) 336px, 280px",
  },
  collection: {
    box: "w-[210px] sm:w-[244px]",
    sizes: "(min-width: 640px) 244px, 210px",
  },
  compact: {
    box: "w-[168px] sm:w-[192px]",
    sizes: "(min-width: 640px) 192px, 168px",
  },
  // The site's largest card — reserved for the World page's own grid, where
  // each item has room to breathe rather than sharing a horizontal shelf.
  feature: {
    box: "w-[260px] sm:w-[300px] md:w-[340px] lg:w-[380px] xl:w-[420px] 2xl:w-[460px]",
    sizes:
      "(min-width:1536px) 460px, (min-width:1280px) 420px, (min-width:1024px) 380px, (min-width:768px) 340px, (min-width:640px) 300px, 260px",
  },
};

const TITLE: Record<CardVariant, string> = {
  icon: "text-[25px]",
  feature: "text-[23px]",
  collection: "text-[19px]",
  compact: "text-body",
};

/**
 * The portrait card: artwork edge to edge, a lit champagne bevel, a glass
 * caption plate that rises on hover, and a 3D tilt with a pointer-following
 * specular light and gold hairline.
 */
function PosterCardComponent({
  item,
  variant = "collection",
}: {
  item: ShelfCardData;
  variant?: CardVariant;
}) {
  const ambient = useAmbient();
  const tilt = useTiltHandlers(variant === "compact" ? 5 : 9);
  const frame = FRAME[variant];
  const isLarge = variant === "icon" || variant === "feature";
  const isCompact = variant === "compact";
  const radius = isLarge ? "rounded-[24px]" : "rounded-[20px]";

  const take = () => ambient.focus(item.id, item.backdrop);
  const drop = () => ambient.release(item.id);

  return (
    <Link
      href={item.href}
      data-card
      className={`luxe-tilt pc-link ${radius} ${frame.box}`}
      onMouseEnter={take}
      onMouseLeave={drop}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      onFocus={take}
      onBlur={drop}
    >
      {/* Gold bloom underneath — only on hover, so a whole shelf never glows. */}
      <div aria-hidden="true" className="pc-bloom" />

      <article style={{ aspectRatio: "2 / 3" }} className="pc-frame">
        <Image
          src={item.image}
          unoptimized={needsUnoptimized(item.image)}
          alt={item.title}
          fill
          sizes={frame.sizes}
          loading="lazy"
          className="pc-art"
        />

        {/* Grade: a cool top, a deep base. Both washes are background layers of
            this one element — see `.pc-grade`. */}
        <div aria-hidden="true" className="pc-grade" />

        {/* Top rail: kicker chip + seal. */}
        <div className={`pc-rail${isCompact ? " pc-rail-sm" : ""}`}>
          <span className="pc-chip">
            <span aria-hidden="true" className="text-[8px]">
              ✦
            </span>
            <span className="truncate">{item.badge || item.kicker}</span>
          </span>
          {!isCompact && (
            <span aria-hidden="true" className="pc-seal">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          )}
        </div>

        {/* Caption. */}
        <div className="pc-cap">
          <div
            className={`pc-cap-in ${isCompact ? "pc-cap-flat p-3.5" : isLarge ? "p-6" : "p-5"}`}
          >
            <span aria-hidden="true" className="pc-rule" />
            <h3 className={`pc-title ${TITLE[variant]}`}>{item.title}</h3>
            {!isCompact && item.subtitle && (
              <p className={`pc-sub ${isLarge ? "text-caption" : "text-micro"}`}>
                {item.subtitle}
              </p>
            )}
          </div>
        </div>

        <div aria-hidden="true" className="luxe-edge" />
        <div aria-hidden="true" className="luxe-sheen" />
        <div aria-hidden="true" className="luxe-frame" />
      </article>
    </Link>
  );
}

const PosterCard = memo(PosterCardComponent);
PosterCard.displayName = "PosterCard";
export default PosterCard;
