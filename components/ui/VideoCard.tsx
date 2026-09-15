"use client";

import { memo } from "react";
import Image from "next/image";
import { needsUnoptimized } from "@/lib/imageSource";
import Link from "@/components/ui/Link";
import Badge from "./Badge";
import { PlayIcon } from "./Icon";
import { useT } from "@/lib/i18n/useT";

type VideoCardBase = {
  title: string;
  subtitle?: string;
  badge?: string;
  /**
   * Optional because not every platform exposes a derivable thumbnail (Vimeo,
   * Facebook, a direct .mp4) and a caller may have no artwork to fall back on.
   * The card then draws its own surface — `<Image src="">` renders a broken
   * image and warns, which is a worse answer than no image.
   */
  image?: string | null;
  duration?: string | null;
  isActive?: boolean;
  size?: "md" | "lg";
};

type LinkVideoCard = VideoCardBase & { href: string; onSelect?: never };
type ButtonVideoCard = VideoCardBase & { href?: never; onSelect: () => void };

const FRAME: Record<"md" | "lg", { box: string; sizes: string }> = {
  md: { box: "w-[280px] sm:w-[320px]", sizes: "(min-width: 640px) 320px, 280px" },
  lg: { box: "w-[312px] sm:w-[376px]", sizes: "(min-width: 640px) 376px, 312px" },
};

// Same continuous cinematic falloff used by PosterCard — transparent over
// the artwork, deepening only near the bottom where the text sits.
const BASE_GRADIENT =
  "bg-[linear-gradient(to_top,var(--background)_0%,rgba(13,13,13,0.88)_18%,rgba(13,13,13,0.5)_40%,rgba(13,13,13,0.16)_62%,transparent_82%)]";
const HOVER_GRADIENT =
  "bg-[linear-gradient(to_top,rgba(13,13,13,0.96)_0%,rgba(13,13,13,0.6)_44%,transparent_84%)]";

function CardBody({ title, subtitle, badge, image, duration, isActive }: VideoCardBase) {
  const t = useT();
  return (
    <article
      style={{ aspectRatio: "16 / 9" }}
      className={`relative overflow-hidden rounded-[16px] border bg-surface shadow-[0_16px_36px_-18px_rgba(0,0,0,0.7)] transition-[transform,border-color,box-shadow] duration-700 ease-[var(--ease-cine)] group-hover:-translate-y-1.5 group-hover:shadow-[0_30px_64px_-24px_rgba(0,0,0,0.8)] ${
        isActive
          ? "border-accent-gold/60 shadow-[0_0_30px_-8px_rgb(var(--accent-gold-rgb) / 0.3)]"
          : "border-white/[0.06] group-hover:border-accent-gold/30"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-[20px] bg-accent-gold/15 opacity-0 blur-xl transition-opacity duration-700 ease-[var(--ease-cine)] group-hover:opacity-45"
      />

      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        aria-hidden="true"
      />

      {image ? (
        <Image
          src={image}
          unoptimized={needsUnoptimized(image)}
          alt={title}
          fill
          sizes="(min-width: 640px) 376px, 312px"
          loading="lazy"
          className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-cine)] group-hover:scale-[1.045]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgb(var(--accent-gold-rgb) / 0.14),transparent_65%)]"
        />
      )}

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-black/18 via-transparent to-transparent" />
        <div className={`absolute inset-0 ${BASE_GRADIENT}`} />
        <div
          className={`absolute inset-0 ${HOVER_GRADIENT} opacity-0 transition-opacity duration-700 ease-[var(--ease-cine)] group-hover:opacity-100`}
        />
      </div>

      {!isActive && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 ease-[var(--ease-cine)] group-hover:scale-100 group-hover:opacity-100">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/70 bg-white/10 text-white shadow-[0_8px_30px_-6px_rgba(0,0,0,0.5)] backdrop-blur-md transition-transform duration-500 ease-[var(--ease-cine)] group-hover:scale-110">
            <PlayIcon className="h-5 w-5 translate-x-[1px]" />
          </span>
        </div>
      )}

      {duration && (
        <span
          dir="ltr"
          className="absolute bottom-3 start-3 rounded-full border border-edge bg-background/75 px-2.5 py-1 font-mono text-nano font-semibold text-white/90 backdrop-blur-md"
        >
          {duration}
        </span>
      )}

      {isActive && (
        <span className="absolute top-3 end-3">
          <Badge tone="solid">{t.videoCard.liveNow}</Badge>
        </span>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
        <div className="transition-transform duration-700 ease-[var(--ease-cine)] group-hover:-translate-y-1">
          {badge && (
            <span className="mb-2.5 inline-flex items-center rounded-full border border-edge-strong bg-white/10 px-2.5 py-1 text-nano font-bold tracking-[0.14em] text-accent-gold/95 backdrop-blur-md">
              {badge}
            </span>
          )}
          <h3 className="line-clamp-2 font-heading text-h4 leading-heading font-black tracking-[-0.01em] text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.95)]">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-1.5 truncate text-micro leading-[19px] tracking-[0.01em] text-neutral-400/95 italic">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

function VideoCardComponent(props: LinkVideoCard | ButtonVideoCard) {
  const size = props.size ?? "lg";
  const frame = FRAME[size];

  if (props.href) {
    return (
      <Link
        href={props.href}
        data-card
        className={`group relative block shrink-0 rounded-[16px] outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background ${frame.box}`}
      >
        <CardBody {...props} />
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={props.onSelect}
      aria-current={props.isActive ? "true" : undefined}
      data-card
      className={`group relative block shrink-0 rounded-[16px] text-start outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background ${frame.box}`}
    >
      <CardBody {...props} />
    </button>
  );
}

const VideoCard = memo(VideoCardComponent);
VideoCard.displayName = "VideoCard";
export default VideoCard;
