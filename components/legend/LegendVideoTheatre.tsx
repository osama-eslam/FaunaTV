"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { normalizeChapters, type LegendVideoRow } from "@/lib/supabase";
import { timestampToSeconds } from "@/lib/youtube";
import {
  resolveVideoSource,
  videoSourceUrl,
  videoThumbnail,
  wikimediaTranscodePrefix,
  type VideoRendition,
} from "@/lib/videoSource";
import { useReveal } from "@/lib/motionPresets";
import VideoCard from "@/components/ui/VideoCard";
import Badge from "@/components/ui/Badge";
import Eyebrow from "@/components/ui/Eyebrow";
import { ExpandIcon, CollapseIcon, PlayIcon, GlobeIcon } from "@/components/ui/Icon";
import { useT } from "@/lib/i18n/useT";
import { useTrackVideoWatch } from "@/lib/auth/useTrackActivity";

// framer-motion needs a JS cubic-bezier array, not the CSS custom property —
// this is the exact curve behind --ease-cine (same convention already used
// by AmbientBackdrop.tsx for the same reason).
const EASE_CINE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Module-level so the store identity is stable across renders. */
const NO_SUBSCRIBE = () => () => {};

/** Stable empty array, so a film with no ladder does not get a fresh identity each render. */
const EMPTY_RENDITIONS: VideoRendition[] = [];

/**
 * The rendition Auto settles on.
 *
 * A direct file has no mid-stream adaptation — the rendition chosen at press
 * time is the one that plays to the end — so this errs downward. The measured
 * reality that set these thresholds: on a connection reporting a few Mbps,
 * sustained throughput from Commons swung between 0.24 and 4.5 Mbps, and 720p
 * (1.4 Mbps) never once arrived faster than realtime. Picking the highest
 * rendition a connection can nominally carry would stall constantly; picking
 * the one it can carry with room to spare does not.
 *
 * `navigator.connection` is Chromium-only. Where it is missing this returns a
 * middle rendition rather than the best one — Auto's job is to be unremarkable,
 * and anyone who wants maximum quality can say so in the menu, which then wins.
 */
function pickAutoRendition(renditions: VideoRendition[]): VideoRendition | null {
  if (renditions.length === 0) return null;

  const downlink =
    typeof navigator !== "undefined"
      ? (navigator as Navigator & { connection?: { downlink?: number } }).connection?.downlink
      : undefined;

  // Half the reported downlink, as the sustainable share for one file.
  const target =
    typeof downlink === "number" && downlink > 0 ? (downlink * 1_000_000) / 2 : null;

  // Highest first, so the first match is the best that fits.
  const ordered = [...renditions].sort((a, b) => b.height - a.height);

  if (target !== null) {
    const fits = ordered.find((rendition) => {
      // Without a size there is no bitrate to test; fall back to the height
      // heuristic rather than assuming it fits.
      if (!rendition.bytes) return rendition.height <= 480;
      // 408s is this archive's typical film length; only the ratio matters and
      // a wrong guess moves the choice by at most one step.
      const bitrate = (rendition.bytes * 8) / 408;
      return bitrate <= target;
    });
    if (fits) return fits;
    return ordered[ordered.length - 1];
  }

  return ordered.find((rendition) => rendition.height <= 480) ?? ordered[ordered.length - 1];
}

/** The quality menu. Rendered only when a film actually has alternatives. */
function QualityMenu({
  renditions,
  quality,
  onChange,
  label,
  autoText,
}: {
  renditions: VideoRendition[];
  quality: "auto" | number;
  onChange: (next: "auto" | number) => void;
  label: string;
  /** "Auto", or "Auto (480p)" once Auto has settled on one. */
  autoText: string;
}) {
  const [open, setOpen] = useState(false);
  const ordered = [...renditions].sort((a, b) => b.height - a.height);
  const current = quality === "auto" ? autoText : `${quality}p`;

  return (
    <div className="absolute top-3 start-3 z-20">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={label}
        className="rounded-full border border-white/15 bg-black/60 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-md transition-colors duration-300 hover:border-white/30 hover:bg-black/80"
      >
        {current}
      </button>

      {open && (
        <ul className="absolute top-full start-0 mt-2 min-w-[9rem] overflow-hidden rounded-xl border border-white/15 bg-black/90 py-1 backdrop-blur-md">
          <li>
            <button
              type="button"
              onClick={() => {
                onChange("auto");
                setOpen(false);
              }}
              className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-start text-[11px] transition-colors duration-200 hover:bg-white/10 ${
                quality === "auto" ? "font-bold text-accent-gold" : "text-neutral-300"
              }`}
            >
              <span>{autoText}</span>
              {quality === "auto" && <span aria-hidden="true">✓</span>}
            </button>
          </li>
          {ordered.map((rendition) => (
            <li key={rendition.height}>
              <button
                type="button"
                onClick={() => {
                  onChange(rendition.height);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-start text-[11px] transition-colors duration-200 hover:bg-white/10 ${
                  quality === rendition.height
                    ? "font-bold text-accent-gold"
                    : "text-neutral-300"
                }`}
              >
                <span dir="ltr">{rendition.label}</span>
                {rendition.bytes && (
                  <span dir="ltr" className="text-neutral-500">
                    {(rendition.bytes / (1024 * 1024)).toFixed(0)} MB
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function FullscreenButton({ targetRef }: { targetRef: React.RefObject<HTMLDivElement | null> }) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const t = useT();

  useEffect(() => {
    const handler = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, []);

  const toggle = () => {
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void targetRef.current?.requestFullscreen();
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isFullscreen ? t.legendPage.theatre.exitFullscreen : t.legendPage.theatre.enterFullscreen}
      className="absolute top-3 end-3 z-20 rounded-full border border-white/15 bg-black/60 p-2.5 text-white backdrop-blur-md transition-all duration-300 hover:border-white/30 hover:bg-black/80"
    >
      {isFullscreen ? <CollapseIcon /> : <ExpandIcon />}
    </button>
  );
}

/**
 * The documentary theatre.
 *
 * Every legend today has at most one video, so the gallery strip below the
 * player only appears once a legend actually has more than one to choose
 * between — with a single video, a picker showing one already-playing card
 * would be dead UI. The selector reuses the same `VideoCard` the homepage's
 * documentary shelf renders, in its button mode.
 *
 * The player itself is source-agnostic: lib/videoSource.ts turns whatever URL
 * the editor pasted into either an embed to frame or a media file to play
 * natively, and this component renders whichever it was handed. Nothing here
 * knows the name of a single platform.
 */
export default function LegendVideoTheatre({
  videos,
  fallbackImage,
}: {
  videos: LegendVideoRow[];
  /** Poster of last resort for platforms that expose no derivable thumbnail. */
  fallbackImage?: string | null;
}) {
  const revealRef = useReveal<HTMLElement>();
  const [activeId, setActiveId] = useState(videos[0]?.id ?? null);
  const [startSeconds, setStartSeconds] = useState<number | null>(null);
  const [fileFailed, setFileFailed] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLVideoElement>(null);
  const t = useT();
  useTrackVideoWatch(activeId);

  // Twitch refuses to frame a player unless the embedding hostname is
  // declared, and only the browser knows it. Read through
  // useSyncExternalStore so the server snapshot is `undefined` and hydration
  // matches; the real hostname arrives on the client pass. Nothing subscribes
  // because a document's hostname cannot change under it.
  const host = useSyncExternalStore(
    NO_SUBSCRIBE,
    () => window.location.hostname,
    () => undefined
  );

  const active = videos.find((video) => video.id === activeId) ?? videos[0];
  const activeUrl = videoSourceUrl(active ?? {});

  /**
   * The quality ladder, and the viewer's choice within it.
   *
   * `"auto"` means "let the connection decide"; a number is an explicit pick
   * and outranks Auto until the viewer changes it or moves to another film.
   * Only Commons files have a ladder — every other source has exactly one
   * rendition and no menu is shown.
   */
  // Both pieces of state are stamped with the URL they belong to, and read
  // back as empty/Auto whenever that stamp does not match the film on screen.
  // Deriving the reset during render, rather than clearing it from an effect,
  // is what keeps switching films from costing a second render pass — and
  // means a stale ladder can never be shown for the wrong film even for one
  // frame.
  const [ladder, setLadder] = useState<{ url: string; renditions: VideoRendition[] }>({
    url: "",
    renditions: [],
  });
  const [choice, setChoice] = useState<{ url: string; value: "auto" | number }>({
    url: "",
    value: "auto",
  });

  const renditions = ladder.url === activeUrl ? ladder.renditions : EMPTY_RENDITIONS;
  // A new film starts on Auto: the previous film's choice says nothing about
  // this one, which may not even have that rendition.
  const quality = choice.url === activeUrl ? choice.value : "auto";

  // Carried across the src swap so changing quality resumes where the viewer
  // was, rather than restarting the film.
  const resumeAtRef = useRef<number | null>(null);
  const wasPlayingRef = useRef(false);

  useEffect(() => {
    if (!activeUrl || !wikimediaTranscodePrefix(activeUrl)) return;

    const controller = new AbortController();
    fetch(`/api/video-renditions?url=${encodeURIComponent(activeUrl)}`, {
      signal: controller.signal,
    })
      .then((response) => response.json())
      .then((data: { renditions?: VideoRendition[] }) => {
        setLadder({ url: activeUrl, renditions: data.renditions ?? [] });
      })
      .catch(() => {
        // No ladder is a working player with no menu, not a broken one.
      });
    return () => controller.abort();
  }, [activeUrl]);

  // A native <video> seeks in place; re-mounting it to apply a start time
  // would restart the download. Iframes have no such API, so for those the
  // start time goes into the URL and the frame remounts (see `key` below).
  useEffect(() => {
    const element = fileRef.current;
    if (!element || startSeconds === null) return;
    element.currentTime = startSeconds;
    void element.play().catch(() => {
      // Autoplay policies vary; the seek still happened, which is the point.
    });
  }, [startSeconds]);

  if (videos.length === 0 || !activeId || !active) return null;

  const autoRendition = pickAutoRendition(renditions);
  const selectedRendition =
    quality === "auto"
      ? autoRendition
      : (renditions.find((rendition) => rendition.height === quality) ?? autoRendition);
  // Falls back to the stored URL when there is no ladder, which is every
  // non-Commons source and any Commons file whose probe has not landed yet.
  const playbackUrl = selectedRendition?.url ?? activeUrl;

  const chaptersData = normalizeChapters(active.chapters);
  const source = resolveVideoSource(playbackUrl, {
    startSeconds,
    autoplay: startSeconds !== null,
    host,
  });

  /** Swaps rendition without losing the viewer's place or their play state. */
  const changeQuality = (next: "auto" | number) => {
    const element = fileRef.current;
    if (element) {
      resumeAtRef.current = element.currentTime;
      wasPlayingRef.current = !element.paused && !element.ended;
    }
    setFileFailed(false);
    setChoice({ url: activeUrl ?? "", value: next });
  };

  /** Restores position after a quality swap remounts the element. */
  const handleLoadedMetadata = () => {
    setFileFailed(false);
    const element = fileRef.current;
    const resumeAt = resumeAtRef.current;
    resumeAtRef.current = null;
    if (!element || resumeAt === null) return;
    element.currentTime = resumeAt;
    if (wasPlayingRef.current) {
      void element.play().catch(() => {
        // Autoplay policy refused the resume; the position still holds.
      });
    }
  };
  // Falls back to the legend's artwork. A direct media file exposes no
  // thumbnail, so without this the player is a black rectangle until the
  // viewer presses play — which reads as broken, not as "not started yet".
  const poster = videoThumbnail(activeUrl, active.poster_url) ?? fallbackImage ?? null;

  const selectVideo = (id: string) => {
    if (id === activeId) return;
    setActiveId(id);
    setStartSeconds(null);
    // Cleared with the selection: the next film's playability is its own.
    setFileFailed(false);
  };

  return (
    <section
      ref={revealRef}
      id="theatre"
      className="reveal relative scroll-mt-24 py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Eyebrow label={t.legendPage.theatre.eyebrow} className="mb-10 md:mb-14" />

        <div className="relative">
          <div
            className="ambient-glow pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] opacity-70 blur-3xl md:-inset-10"
            aria-hidden="true"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE_CINE }}
            >
              <div
                ref={frameRef}
                className="relative aspect-video w-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-black shadow-[0_40px_90px_-20px_rgba(0,0,0,0.9)]"
              >
                {source?.kind === "file" ? (
                  // A media file we serve to the browser directly. Native
                  // controls rather than a custom skin: they bring keyboard
                  // access, captions, picture-in-picture and the platform's
                  // own accessibility affordances for free.
                  <>
                    <video
                      ref={fileRef}
                      key={source.url}
                      src={source.url}
                      poster={poster ?? undefined}
                      controls
                      playsInline
                      preload="metadata"
                      onError={() => setFileFailed(true)}
                      onLoadedMetadata={handleLoadedMetadata}
                      className="h-full w-full bg-black"
                    />
                    {/* Only where there is a genuine choice: one rendition is
                        not a quality menu. */}
                    {renditions.length > 1 && (
                      <QualityMenu
                        renditions={renditions}
                        quality={quality}
                        onChange={changeQuality}
                        label={t.legendPage.theatre.quality}
                        autoText={
                          autoRendition
                            ? t.legendPage.theatre.qualityAutoAt(autoRendition.label)
                            : t.legendPage.theatre.qualityAuto
                        }
                      />
                    )}
                    {/* A codec the browser cannot decode, a host that refuses
                        the request, a dead link — all of which otherwise leave
                        an unexplained black rectangle. The direct link is the
                        useful escape hatch: it lets the viewer (and whoever
                        entered the row) see what actually happens. */}
                    {fileFailed && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/85 px-6 text-center">
                        <p className="text-sm text-neutral-300">
                          {t.legendPage.theatre.fileFailed}
                        </p>
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-white transition-colors duration-300 hover:border-accent-gold/50 hover:text-accent-gold"
                        >
                          {t.legendPage.theatre.openDirect}
                        </a>
                      </div>
                    )}
                  </>
                ) : source ? (
                  <iframe
                    // Keyed on the URL so a chapter seek — which is encoded in
                    // that URL for framed players — actually remounts the frame.
                    key={source.url}
                    src={source.url}
                    title={active.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                    className="h-full w-full"
                  />
                ) : (
                  // Only reachable when a row holds something that is not a
                  // URL at all. Rendering the frame empty is better than
                  // rendering a broken embed on top of the legend's page.
                  <div className="flex h-full w-full items-center justify-center px-6 text-center text-sm text-neutral-500">
                    {t.legendPage.theatre.unavailable}
                  </div>
                )}
                <FullscreenButton targetRef={frameRef} />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-heading text-xl font-black text-white md:text-2xl">
                  {active.title}
                </h3>
                <div className="flex shrink-0 items-center gap-2">
                  {/* Stated whenever the film's audio is English, in both site
                      languages. An Arabic reader who is not told will assume a
                      dubbed track exists; saying so is cheaper than the
                      complaint, and honest either way. */}
                  {active.audio_lang === "en" && (
                    <span
                      title={t.legendPage.theatre.audioEnglishOnlyAria}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold text-neutral-200"
                    >
                      <GlobeIcon className="h-3 w-3 text-neutral-400" />
                      {t.legendPage.theatre.audioEnglishOnly}
                    </span>
                  )}
                  {chaptersData.duration && (
                    <span
                      dir="ltr"
                      className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-neutral-300"
                    >
                      {chaptersData.duration}
                    </span>
                  )}
                  <Badge>{t.videoTypes[active.video_type]}</Badge>
                </div>
              </div>

              {/* Chapters are seek buttons, so they are only shown where the
                  player can actually seek. TikTok and Instagram embeds take no
                  start position; listing timestamps that do nothing when
                  clicked would be worse than not listing them. */}
              {chaptersData.items.length > 0 && source?.supportsSeek && (
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {chaptersData.items.map((chapter, i) => {
                    const seconds = timestampToSeconds(chapter.time);
                    const isCurrent = startSeconds === seconds;
                    return (
                      <li key={i}>
                        <button
                          type="button"
                          onClick={() => setStartSeconds(seconds)}
                          className={`group flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-start transition-colors duration-300 ${
                            isCurrent
                              ? "border-accent-gold/40 bg-white/[0.06]"
                              : "border-white/5 bg-white/[0.03] hover:border-white/15"
                          }`}
                        >
                          <span dir="ltr" className="shrink-0 font-mono text-xs font-bold text-accent-gold">
                            {chapter.time}
                          </span>
                          <span className="truncate text-sm text-neutral-300 transition-colors duration-300 group-hover:text-white">
                            {chapter.label}
                          </span>
                          <PlayIcon className="ms-auto h-3 w-3 shrink-0 text-accent-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </motion.div>
          </AnimatePresence>

          {videos.length > 1 && (
            <div className="scrollbar-none mt-10 -mx-4 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
              <div className="flex gap-4 pb-2">
                {videos.map((video) => {
                  const meta = normalizeChapters(video.chapters);
                  const image =
                    videoThumbnail(videoSourceUrl(video), video.poster_url) ??
                    fallbackImage;
                  return (
                    <VideoCard
                      key={video.id}
                      size="md"
                      title={video.title}
                      badge={t.videoTypes[video.video_type]}
                      image={image}
                      duration={meta.duration}
                      isActive={video.id === active.id}
                      onSelect={() => selectVideo(video.id)}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
