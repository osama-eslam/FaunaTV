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
      className={`luxe-tilt group relative block shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background ${radius} ${frame.box}`}
      onMouseEnter={take}
      onMouseLeave={drop}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      onFocus={take}
      onBlur={drop}
    >
      {/* Gold bloom underneath — only on hover, so a whole shelf never glows. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-4 -z-10 ${radius} bg-[radial-gradient(60%_60%_at_50%_60%,rgb(var(--accent-gold-rgb)/0.35),transparent_70%)] opacity-0 blur-2xl transition-opacity duration-700 ease-[var(--ease-cine)] group-hover:opacity-100`}
      />

      <article
        style={{ aspectRatio: "2 / 3" }}
        className={`relative overflow-hidden bg-[#0c0c0f] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.9)] group-hover:shadow-[0_50px_90px_-30px_rgba(0,0,0,0.95)] ${radius}`}
      >
        <Image
          src={item.image}
          unoptimized={needsUnoptimized(item.image)}
          alt={item.title}
          fill
          sizes={frame.sizes}
          loading="lazy"
          className="object-cover transition-[transform,filter] duration-[1400ms] ease-[var(--ease-cine)] saturate-[0.9] group-hover:scale-[1.07] group-hover:saturate-110"
        />

        {/* Grade: a cool top, a deep base. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />
        </div>

        {/* Top rail: kicker chip + seal. */}
        <div className={`pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between ${isCompact ? "p-3" : "p-4"}`}>
          <span className="inline-flex max-w-[75%] items-center gap-1.5 truncate rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-nano font-bold tracking-[0.14em] text-accent-gold-bright backdrop-blur-md">
            <span aria-hidden="true" className="text-[8px]">
              ✦
            </span>
            <span className="truncate">{item.badge || item.kicker}</span>
          </span>
          {!isCompact && (
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-accent-gold/40 bg-black/30 text-accent-gold-bright opacity-0 backdrop-blur-md transition-all duration-500 ease-[var(--ease-cine)] group-hover:rotate-45 group-hover:opacity-100"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          )}
        </div>

        {/* Caption. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0">
          <div
            className={`transition-transform duration-700 ease-[var(--ease-cine)] ${
              isCompact ? "p-3.5" : isLarge ? "p-6" : "p-5"
            } ${isCompact ? "" : "translate-y-3 group-hover:translate-y-0"}`}
          >
            <span
              aria-hidden="true"
              className="mb-3 block h-px w-8 bg-gradient-to-r from-accent-gold to-transparent transition-[width] duration-700 ease-[var(--ease-cine)] group-hover:w-20 rtl:bg-gradient-to-l"
            />
            <h3
              className={`font-heading leading-[1.2] font-black tracking-[-0.01em] text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.95)] ${TITLE[variant]}`}
            >
              {item.title}
            </h3>
            {!isCompact && item.subtitle && (
              <p
                className={`mt-2 line-clamp-1 text-neutral-300/80 opacity-0 transition-opacity delay-100 duration-700 ease-[var(--ease-cine)] group-hover:opacity-100 ${
                  isLarge ? "text-caption" : "text-micro"
                }`}
              >
                {item.subtitle}
              </p>
            )}
          </div>
        </div>

        <div aria-hidden="true" className="luxe-edge pointer-events-none absolute inset-0 z-10" />
        <div
          aria-hidden="true"
          className="luxe-sheen pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <div
          aria-hidden="true"
          className="luxe-frame pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </article>
    </Link>
  );
}

const PosterCard = memo(PosterCardComponent);
PosterCard.displayName = "PosterCard";
export default PosterCard;
