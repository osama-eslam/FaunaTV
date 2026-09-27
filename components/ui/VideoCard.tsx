"use client";

import { memo } from "react";
import Image from "next/image";
import { needsUnoptimized } from "@/lib/imageSource";
import Link from "@/components/ui/Link";
import Badge from "./Badge";
import { PlayIcon } from "./Icon";
import { useT } from "@/lib/i18n/useT";
import { useTiltHandlers } from "@/lib/fx";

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

/**
 * Every decoration string this card used to inline on every instance now lives
 * in app/cards-video.css under a `vc-` class — see that file's header for the
 * measurement. The gradients in particular were the single heaviest repeated
 * strings in the home page's HTML.
 */
function CardBody({ title, subtitle, badge, image, duration, isActive }: VideoCardBase) {
  const t = useT();
  return (
    <article
      style={{ aspectRatio: "16 / 9" }}
      className={`vc-frame${isActive ? " vc-frame-active" : ""}`}
    >
      <div aria-hidden="true" className="vc-bloom" />
      <div aria-hidden="true" className="vc-topline" />

      {image ? (
        <Image
          src={image}
          unoptimized={needsUnoptimized(image)}
          alt={title}
          fill
          sizes="(min-width: 640px) 376px, 312px"
          loading="lazy"
          className="vc-art"
        />
      ) : (
        <div aria-hidden="true" className="vc-blank" />
      )}

      {/* The resting grade is two background layers of one element; the hover
          grade needs an element of its own only because it fades in. */}
      <div aria-hidden="true" className="vc-grade" />
      <div aria-hidden="true" className="vc-grade-hover" />

      {!isActive && (
        <div className="vc-playwrap">
          <span className="vc-play luxe-ping">
            <PlayIcon className="h-5 w-5 translate-x-[1px]" />
          </span>
        </div>
      )}

      {duration && (
        <span dir="ltr" className="vc-dur">
          {duration}
        </span>
      )}

      {isActive && (
        <span className="absolute top-3 end-3">
          <Badge tone="solid">{t.videoCard.liveNow}</Badge>
        </span>
      )}

      <div className="vc-cap">
        <div className="vc-cap-in">
          {badge && <span className="vc-pill">{badge}</span>}
          <h3 className="vc-title">{title}</h3>
          {subtitle && <p className="vc-sub">{subtitle}</p>}
        </div>
      </div>

      <div aria-hidden="true" className="luxe-edge" />
      <div aria-hidden="true" className="luxe-sheen" />
      <div aria-hidden="true" className="luxe-frame" />
    </article>
  );
}

function VideoCardComponent(props: LinkVideoCard | ButtonVideoCard) {
  const size = props.size ?? "lg";
  const frame = FRAME[size];
  const tilt = useTiltHandlers(6);

  if (props.href) {
    return (
      <Link
        href={props.href}
        data-card
        onPointerMove={tilt.onPointerMove}
        onPointerLeave={tilt.onPointerLeave}
        className={`luxe-tilt pc-link rounded-[20px] ${frame.box}`}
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
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      className={`luxe-tilt pc-link rounded-[20px] text-start ${frame.box}`}
    >
      <CardBody {...props} />
    </button>
  );
}

const VideoCard = memo(VideoCardComponent);
VideoCard.displayName = "VideoCard";
export default VideoCard;
