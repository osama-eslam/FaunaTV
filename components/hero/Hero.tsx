"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/ui/Link";
import { useReducedMotion } from "framer-motion";
import Header from "@/components/layout/Header";
import SearchOverlay from "@/components/layout/SearchOverlay";
import HeroStats from "./HeroStats";
import { ArrowIcon, PlayIcon, SearchIcon } from "@/components/ui/Icon";
import type { HomeFeed, LegendCardRow } from "@/lib/useHomeFeed";
import { useT } from "@/lib/i18n/useT";

/** Rotated in sequence, crossfading from one to the next each time a clip ends. */
const VIDEO_SOURCES = ["/videos/background.mp4", "/videos/background1.mp4", "/videos/background2.mp4"];
const CROSSFADE_MS = 1200;

/**
 * A beat after the page finishes loading before the first clip is fetched.
 * Long enough that the browser has settled the work that actually decides
 * LCP; short enough that the footage is up before anyone reads the headline.
 */
const VIDEO_START_DELAY_MS = 200;

/**
 * Runs `start` once the page has finished loading, plus a short delay.
 *
 * The clips are ~2.6MB each and purely decorative (aria-hidden). Fetching one
 * during page load put it in direct competition for bandwidth with the markup,
 * fonts and Supabase data that decide when the hero can actually paint.
 * Waiting for `load` means the video costs nothing until everything that
 * matters has already arrived.
 */
function afterPageLoad(start: () => void): () => void {
  let timer = 0;
  const schedule = () => {
    timer = window.setTimeout(start, VIDEO_START_DELAY_MS);
  };

  // readyState is already "complete" on a client-side navigation into the
  // homepage, where the `load` event fired long ago and will never fire again.
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });

  return () => {
    window.clearTimeout(timer);
    window.removeEventListener("load", schedule);
  };
}

/** Attaches a source and lets the browser buffer it — see `preload="none"` in the markup below. */
function loadClip(video: HTMLVideoElement, src: string) {
  video.preload = "auto";
  video.src = src;
  video.load();
}

export default function Hero({
  legends,
  stats,
  feed,
}: {
  legends: LegendCardRow[];
  stats: { legendsCount: number; documentariesCount: number; worldsCount: number };
  feed: HomeFeed;
}) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const layerARef = useRef<HTMLVideoElement>(null);
  const layerBRef = useRef<HTMLVideoElement>(null);
  const frontRef = useRef<"a" | "b">("a");
  const indexRef = useRef(0);
  const startedRef = useRef(false);
  const [frontLayer, setFrontLayer] = useState<"a" | "b">("a");
  const [heroSearchOpen, setHeroSearchOpen] = useState(false);
  const t = useT();

  // Only the first clip, and only once the page has finished loading. Both
  // layers previously fetched a source on mount — 5.3MB of decorative video
  // pulled down while the page was still trying to paint.
  useEffect(() => {
    const a = layerARef.current;
    if (!a) return;
    return afterPageLoad(() => {
      if (startedRef.current) return;
      startedRef.current = true;
      loadClip(a, VIDEO_SOURCES[0]);
      // Reduced motion keeps the old behaviour: the clip is fetched and holds
      // on its first frame, it just never plays.
      if (!prefersReducedMotion) void a.play().catch(() => {});
    });
    // prefersReducedMotion is read inside the callback; startedRef makes a
    // re-run after it resolves a no-op rather than a second fetch.
  }, [prefersReducedMotion]);

  // The second layer stays completely empty — no src, no request — until the
  // first clip is genuinely playing. That is what keeps a first visit to one
  // video while still having the next one buffered before the crossfade needs
  // it. Under reduced motion nothing ever plays, so this never fires and the
  // other clips are never fetched at all.
  useEffect(() => {
    const a = layerARef.current;
    const b = layerBRef.current;
    if (!a || !b || VIDEO_SOURCES.length < 2) return;

    const prefetchNext = () => {
      if (b.src) return;
      loadClip(b, VIDEO_SOURCES[1 % VIDEO_SOURCES.length]);
    };

    a.addEventListener("playing", prefetchNext, { once: true });
    return () => a.removeEventListener("playing", prefetchNext);
  }, []);

  useEffect(() => {
    // Nothing to pause or resume before the first clip has been attached, and
    // calling play() on a source-less element would be the one thing that
    // could start a fetch ahead of schedule.
    if (!startedRef.current) return;
    const front = frontRef.current === "a" ? layerARef.current : layerBRef.current;
    if (!front) return;
    if (prefersReducedMotion) front.pause();
    else void front.play().catch(() => {});
  }, [prefersReducedMotion]);

  useEffect(() => {
    const a = layerARef.current;
    const b = layerBRef.current;
    const section = sectionRef.current;
    if (!a || !b || !section) return;

    const BASE_SCALE = 1.04;
    const STRENGTH = 0.12;
    let ticking = false;

    const apply = () => {
      ticking = false;
      if (prefersReducedMotion) {
        const transform = `scale(${BASE_SCALE})`;
        a.style.transform = transform;
        b.style.transform = transform;
        return;
      }
      const rect = section.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top, 0), rect.height);
      const transform = `translate3d(0, ${(progress * STRENGTH).toFixed(1)}px, 0) scale(${BASE_SCALE})`;
      a.style.transform = transform;
      b.style.transform = transform;
    };

    apply();
    if (prefersReducedMotion) return;
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(apply);
    }
  }, [prefersReducedMotion]);

  /** A clip finished — crossfade to the layer behind it, then quietly preload the source after that into the one that just went to the back. */
  const handleEnded = (layer: "a" | "b") => {
    if (layer !== frontRef.current || VIDEO_SOURCES.length < 2) return;

    const outgoing = layer === "a" ? layerARef.current : layerBRef.current;
    const incoming = layer === "a" ? layerBRef.current : layerARef.current;
    if (!outgoing || !incoming) return;

    const nextIndex = (indexRef.current + 1) % VIDEO_SOURCES.length;
    void incoming.play().catch(() => {});
    frontRef.current = layer === "a" ? "b" : "a";
    indexRef.current = nextIndex;
    setFrontLayer(frontRef.current);

    window.setTimeout(() => {
      outgoing.pause();
      loadClip(outgoing, VIDEO_SOURCES[(nextIndex + 1) % VIDEO_SOURCES.length]);
    }, CROSSFADE_MS);
  };

  return (
    // A column, not a centring box, and min-h rather than a fixed h: the copy
    // block and the stats are now siblings in the same flow, so flexbox keeps
    // them apart instead of them being centred and bottom-pinned
    // independently with nothing reserving space between. min-h also lets the
    // hero grow on a short screen or with longer copy rather than forcing the
    // two to collide.
    <section
      ref={sectionRef}
      className="relative flex min-h-[clamp(640px,95vh,1200px)] w-full flex-col overflow-hidden bg-background"
    >
      <div className="hero-kenburns absolute inset-0 z-0 h-full w-full overflow-hidden">
        <video
          ref={layerARef}
          className={`hero-video-grade absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-[var(--ease-cine)] will-change-transform ${
            frontLayer === "a" ? "opacity-100" : "opacity-0"
          }`}
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onEnded={() => handleEnded("a")}
        />
        <video
          ref={layerBRef}
          className={`hero-video-grade absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-[var(--ease-cine)] will-change-transform ${
            frontLayer === "b" ? "opacity-100" : "opacity-0"
          }`}
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onEnded={() => handleEnded("b")}
        />
      </div>

      <div className="hero-grain pointer-events-none absolute inset-0 z-[5]" aria-hidden="true" />

      {/* Lighter than the shared .hero-grade used elsewhere — the footage
          should read as a documentary playing behind the content, not a
          black screen with texture. */}
      <div className="hero-atmosphere absolute inset-0 z-10" aria-hidden="true" />

      {/* A tall, gradual dissolve into whatever section follows — no hard
          edge, no visible seam. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[26rem] sm:h-[30rem]"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(85%_100%_at_50%_100%,rgb(var(--accent-gold-rgb) / 0.12)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 via-55% to-transparent" />
      </div>

      <Header legends={legends} feed={feed} />

      {/* Grows to fill whatever is left and centres the copy within it, so the
          headline still sits optically centred without the stats below being
          taken out of flow to achieve it. */}
      <div className="relative z-20 flex w-full flex-1 items-center justify-center px-6 pt-28 pb-10">
        <div className="relative flex w-full max-w-3xl flex-col items-center text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[380px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-gold/[0.08] blur-[100px]"
        />

        <h1 className="animate-fade-up text-glow text-[clamp(1.9rem,1.05rem+3vw,3.8rem)] leading-[1.12] font-extrabold tracking-[-0.015em] text-white/95 [animation-delay:60ms]">
          {t.hero.title}
        </h1>

        <p className="animate-fade-up mt-5 max-w-md text-lede leading-body text-neutral-400 [animation-delay:160ms]">
          {t.hero.subtitle}
        </p>

        <div className="animate-fade-up mt-7 w-full max-w-xl [animation-delay:240ms]">
          <button
            type="button"
            onClick={() => setHeroSearchOpen(true)}
            aria-haspopup="dialog"
            aria-label={t.header.searchAria}
            className="group relative flex w-full items-center gap-3.5 rounded-full border border-edge-strong bg-white/[0.05] px-6 py-4 text-start backdrop-blur-xl transition-all duration-500 ease-[var(--ease-cine)] hover:border-accent-gold/35 hover:bg-white/[0.07] focus-visible:border-accent-gold/60 focus-visible:outline-none"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-px rounded-full opacity-0 shadow-[0_0_0_1px_rgb(var(--accent-gold-rgb) / 0.25),0_0_32px_-4px_rgb(var(--accent-gold-rgb) / 0.35)] transition-opacity duration-500 ease-[var(--ease-cine)] group-hover:opacity-100 group-focus-visible:opacity-100"
            />
            <SearchIcon className="h-5 w-5 shrink-0 text-neutral-400 transition-colors duration-300 group-hover:text-accent-gold" />
            <span className="truncate text-body text-neutral-400 transition-colors duration-300 group-hover:text-neutral-300">
              {t.hero.searchPlaceholder}
            </span>
          </button>
        </div>

        <div className="animate-fade-up mt-8 flex flex-col items-center gap-3.5 [animation-delay:320ms] sm:flex-row">
          <Link
            href="#legends"
            className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-10 py-4 text-sm font-bold text-background shadow-[0_10px_32px_-10px_rgba(255,255,255,0.22)] transition-all duration-500 ease-[var(--ease-cine)] hover:scale-[1.025] hover:bg-accent-gold-bright hover:shadow-[0_14px_44px_-10px_rgba(221,192,138,0.45)] active:scale-[0.985]"
          >
            <ArrowIcon
              direction="left"
              className="h-3.5 w-3.5 transition-transform duration-500 ease-[var(--ease-cine)] group-hover:-translate-x-0.5"
            />
            {t.hero.exploreCta}
          </Link>
          <Link
            href="#documentaries"
            className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-edge-strong bg-white/[0.04] px-10 py-[15px] text-sm font-bold text-white/90 backdrop-blur-md transition-all duration-500 ease-[var(--ease-cine)] hover:border-accent-gold/50 hover:bg-accent-gold/[0.07] hover:text-accent-gold hover:shadow-[0_10px_32px_-12px_rgb(var(--accent-gold-rgb) / 0.35)] active:scale-[0.985]"
          >
            <PlayIcon className="h-3.5 w-3.5" />
            {t.hero.documentariesCta}
          </Link>
        </div>
        </div>
      </div>

      {/* In flow and shrink-0, so the block above can never encroach on it —
          the CTA row and these counters are now separated by real layout
          rather than by two independent positioning schemes that happened not
          to collide at one viewport size. */}
      <div className="relative z-20 flex shrink-0 flex-col items-center gap-6 px-6 pb-8 sm:pb-10">
        <HeroStats stats={stats} />
        <span
          className="flex h-9 w-[22px] justify-center rounded-full border border-edge-strong"
          aria-hidden="true"
        >
          <span className="mt-[8px] block h-1.5 w-1 animate-scroll-bob rounded-full bg-accent-gold" />
        </span>
      </div>

      {heroSearchOpen && (
        <SearchOverlay legends={legends} feed={feed} onClose={() => setHeroSearchOpen(false)} />
      )}
    </section>
  );
}
