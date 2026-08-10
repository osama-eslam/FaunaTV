"use client";

import { memo } from "react";
import Image from "next/image";
import { needsUnoptimized } from "@/lib/imageSource";
import Link from "@/components/ui/Link";
import { useAmbient } from "@/components/sections/AmbientBackdrop";
import type { ShelfCardData } from "@/lib/useHomeFeed";
import PremiumBadge from "@/components/premium/PremiumBadge";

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

const GLOW: Record<CardVariant, string> = {
  icon: "-inset-3 -z-10 rounded-[26px] bg-accent-gold/20 blur-2xl",
  collection: "-inset-2 -z-10 rounded-[22px] bg-accent-gold/15 blur-xl",
  compact: "-inset-1.5 -z-10 rounded-[20px] bg-accent-gold/12 blur-lg",
  feature: "-inset-3 -z-10 rounded-[24px] bg-accent-gold/20 blur-2xl",
};

// Shared cinematic falloff used by collection/compact/feature — unchanged.
const BASE_GRADIENT =
  "bg-[linear-gradient(to_top,var(--background)_0%,rgba(13,13,13,0.86)_16%,rgba(13,13,13,0.5)_36%,rgba(13,13,13,0.16)_58%,transparent_80%)]";
const HOVER_GRADIENT =
  "bg-[linear-gradient(to_top,rgba(13,13,13,0.96)_0%,rgba(13,13,13,0.6)_42%,transparent_82%)]";

// The Legendary Characters ("icon") variant gets its own, even more
// restrained falloff — true black only hugs the very bottom edge (where the
// badge/title actually sit), and the rest of the portrait is left clear.
// These icons are meant to be seen, not veiled.
const ICON_BASE_GRADIENT =
  "bg-[linear-gradient(to_top,var(--background)_0%,rgba(13,13,13,0.72)_10%,rgba(13,13,13,0.32)_24%,rgba(13,13,13,0.08)_40%,transparent_58%)]";
const ICON_HOVER_GRADIENT =
  "bg-[linear-gradient(to_top,rgba(13,13,13,0.88)_0%,rgba(13,13,13,0.38)_28%,transparent_58%)]";

function PosterCardComponent({
  item,
  variant = "collection",
}: {
  item: ShelfCardData;
  variant?: CardVariant;
}) {
  const ambient = useAmbient();
  const frame = FRAME[variant];
  const glow = GLOW[variant];
  const isIcon = variant === "icon";
  // Premium is a property of the legend, not of the viewer — `isPremium` comes
  // straight off the row, so a subscriber sees the same gilded frame a
  // signed-out visitor does. The treatment is an upgrade of the existing card
  // (warmer resting border, a hairline gold inlay, a deeper glow), never a
  // different card: a premium legend still has to sit in the same shelf as its
  // free neighbours without breaking the rhythm.
  const isPremium = item.isPremium;
  // "feature" (the World page's grid) gets the same generous text treatment
  // as "icon" (the legendary-characters shelf) — both are the largest cards
  // on the site and read best with the bigger heading/padding.
  const isLarge = isIcon || variant === "feature";

  const take = () => ambient.focus(item.id, item.backdrop);
  const drop = () => ambient.release(item.id);

  return (
    <Link
      href={item.href}
      data-card
      className={`group relative block shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background ${
        isIcon ? "rounded-[20px]" : "rounded-[18px]"
      } ${frame.box}`}
      onMouseEnter={take}
      onMouseLeave={drop}
      onFocus={take}
      onBlur={drop}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute ${glow} animate-glow-breathe ${
          isPremium ? "opacity-[0.55]" : "opacity-25"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute ${glow} opacity-0 transition-all duration-700 ease-[var(--ease-cine)] ${
          isPremium
            ? "group-hover:opacity-95"
            : isIcon
              ? "group-hover:opacity-80"
              : "group-hover:opacity-60"
        }`}
      />

      {/* The portrait IS the card — no separate image block, no boxed info
          panel beneath it. Everything below overlays directly on the art. */}
      <article
        style={{ aspectRatio: "2 / 3" }}
        className={`relative overflow-hidden border bg-surface transition-[transform,border-color,box-shadow] duration-700 ease-[var(--ease-cine)] group-hover:-translate-y-1.5 ${
          isPremium
            ? `${isIcon ? "rounded-[20px]" : "rounded-[18px]"} border-accent-gold/45 shadow-[0_22px_50px_-22px_rgba(0,0,0,0.8),0_0_40px_-18px_rgba(201,169,106,0.6)] group-hover:border-accent-gold/75 group-hover:shadow-[0_40px_84px_-28px_rgba(0,0,0,0.88),0_0_70px_-20px_rgba(201,169,106,0.55)]`
            : isIcon
              ? "rounded-[20px] border-white/[0.09] shadow-[0_22px_48px_-22px_rgba(0,0,0,0.75)] group-hover:border-accent-gold/55 group-hover:shadow-[0_40px_84px_-28px_rgba(0,0,0,0.85),0_0_60px_-24px_rgba(201,169,106,0.3)]"
              : `rounded-[18px] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.7)] group-hover:shadow-[0_34px_70px_-26px_rgba(0,0,0,0.8)] ${
                  isLarge
                    ? "border-white/[0.08] group-hover:border-accent-gold/45"
                    : "border-white/[0.06] group-hover:border-accent-gold/30"
                }`
        }`}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          aria-hidden="true"
        />

        <Image
          src={item.image}
          unoptimized={needsUnoptimized(item.image)}
          alt={item.title}
          fill
          sizes={frame.sizes}
          loading="lazy"
          className={`object-cover transition-transform duration-[1400ms] ease-[var(--ease-cine)] ${
            isLarge ? "group-hover:scale-[1.05]" : "group-hover:scale-[1.04]"
          }`}
        />

        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {/* Faint top vignette for depth only — the artwork itself stays bright. */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/18 via-transparent to-transparent" />
          <div className={`absolute inset-0 ${isIcon ? ICON_BASE_GRADIENT : BASE_GRADIENT}`} />
          <div
            className={`absolute inset-0 ${isIcon ? ICON_HOVER_GRADIENT : HOVER_GRADIENT} opacity-0 transition-opacity duration-700 ease-[var(--ease-cine)] group-hover:opacity-100`}
          />
        </div>

        {/* A hairline gold inlay, inset just within the border, reading as the
            mount of a framed print. Drawn above the gradients so the falloff
            does not swallow it at the bottom edge, and `inset-px` so it never
            fights the border itself for the same pixel. */}
        {isPremium && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-px z-10 border border-accent-gold/[0.32] transition-colors duration-700 ease-[var(--ease-cine)] group-hover:border-accent-gold/55 ${
              isIcon ? "rounded-[19px]" : "rounded-[17px]"
            }`}
          />
        )}

        {/* Premium marker. Sits in the top corner, which is the only area of
            the frame the title block never occupies, so it adds information
            without changing the card's existing composition. */}
        {isPremium && <PremiumBadge size={isIcon ? "md" : "sm"} legendId={item.id} />}

        {/* A single, slow light sweep on hover. Reserved for the
            legendary-characters card and for premium legends — the two things
            on the site that are meant to feel like objects rather than links. */}
        {(isIcon || isPremium) && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent opacity-0 transition-[transform,opacity] duration-[1200ms] ease-[var(--ease-cine)] group-hover:translate-x-[420%] group-hover:opacity-100" />
          </div>
        )}

        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 ${isIcon ? "p-7" : isLarge ? "p-6" : "p-5"}`}
        >
          <div className="transition-transform duration-700 ease-[var(--ease-cine)] group-hover:-translate-y-1">
            <span
              className={
                isIcon
                  ? "mb-3.5 inline-flex items-center rounded-full border border-accent-gold/25 bg-black/35 px-3 py-1 text-[9px] font-bold tracking-[0.16em] text-accent-gold backdrop-blur-md"
                  : "mb-3 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[9.5px] font-bold tracking-[0.14em] text-accent-gold/95 backdrop-blur-md"
              }
            >
              {item.badge || item.kicker}
            </span>

            <h3
              className={`font-heading leading-[1.2] font-black tracking-[-0.01em] text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.95)] ${
                isIcon
                  ? "text-[25px]"
                  : isLarge
                    ? "text-[23px]"
                    : variant === "compact"
                      ? "text-[15px]"
                      : "text-[20px]"
              }`}
            >
              {item.title}
            </h3>

            {variant !== "compact" && (
              <div className={isIcon ? "h-[21px] overflow-hidden" : "h-[19px] overflow-hidden"}>
                <p
                  className={`translate-y-1 pt-1.5 tracking-[0.01em] text-neutral-400/95 italic opacity-0 transition-[opacity,transform] duration-700 ease-[var(--ease-cine)] group-hover:translate-y-0 group-hover:opacity-100 ${
                    isIcon ? "text-[12.5px] leading-[21px]" : "text-[11.5px] leading-[19px]"
                  }`}
                >
                  {item.subtitle}
                </p>
              </div>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}

const PosterCard = memo(PosterCardComponent);
PosterCard.displayName = "PosterCard";
export default PosterCard;
