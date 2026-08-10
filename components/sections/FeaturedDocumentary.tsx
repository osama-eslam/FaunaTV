"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { needsUnoptimized } from "@/lib/imageSource";
import Link from "@/components/ui/Link";
import { useReducedMotion } from "framer-motion";
import { useReveal } from "@/lib/motionPresets";
import Badge from "@/components/ui/Badge";
import { ArrowIcon } from "@/components/ui/Icon";
import type { ShelfCardData } from "@/lib/useHomeFeed";
import { useT } from "@/lib/i18n/useT";

const ROTATE_MS = 7000;

/**
 * The homepage's single biggest card ("عرض مميز") — auto-rotates through
 * every Predator-class legend (feed.legendaryIcons) one at a time, on a
 * timer only. No manual arrows/dots by design — this is meant to read as a
 * passive, ambient showcase rather than a carousel the visitor operates.
 * Skips the rotation entirely under prefers-reduced-motion (stays on the
 * first — already featured-first-sorted — legend).
 */
export default function FeaturedDocumentary({ items }: { items: ShelfCardData[] }) {
  const revealRef = useReveal<HTMLDivElement>();
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const t = useT();

  useEffect(() => {
    if (items.length <= 1 || prefersReducedMotion || isPaused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, ROTATE_MS);
    return () => clearInterval(timer);
  }, [items.length, prefersReducedMotion, isPaused]);

  if (items.length === 0) return null;
  const item = items[index % items.length];

  return (
    <section className="relative py-6 md:py-8">
      <div className="mx-auto w-full max-w-[1500px] px-6 md:px-10">
        <div
          ref={revealRef}
          className="reveal relative overflow-hidden rounded-[32px] border border-white/10 shadow-[0_50px_110px_-36px_rgba(0,0,0,1)]"
        >
          <div className="relative h-[62vh] min-h-[480px] w-full md:h-[78vh]">
            {/* Keying on the active legend restarts the fade-up animation
                each time the rotation advances — a simple, cheap crossfade
                without hand-rolled opacity state. */}
            <div key={item.id} className="animate-fade-up absolute inset-0">
              <Image
                src={item.backdrop}
                unoptimized={needsUnoptimized(item.backdrop)}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="hero-grade absolute inset-0" aria-hidden="true" />

              {items.length > 1 && !prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setIsPaused(!isPaused)}
                  aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
                  className="absolute top-6 end-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white/60 transition-all duration-300 hover:bg-black/60 hover:text-white focus-visible:ring-2 focus-visible:ring-accent-gold/50"
                >
                  {isPaused ? (
                    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                      <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                    </svg>
                  )}
                </button>
              )}

              <div className="absolute inset-0 flex items-end">
                <div className="w-full max-w-3xl p-8 md:p-16">
                  <div className="mb-5 flex items-center gap-3">
                    <Badge>{item.badge || item.kicker}</Badge>
                    <span className="text-[11px] font-bold tracking-[0.24em] text-white/60">
                      {t.home.featured.badge}
                    </span>
                  </div>

                  <h2 className="font-heading text-4xl leading-[1.2] font-black text-white md:text-6xl">
                    {item.title}
                  </h2>

                  {item.subtitle && (
                    <p className="mt-4 max-w-xl text-sm leading-[2] font-semibold text-accent-gold italic md:text-lg">
                      {item.subtitle}
                    </p>
                  )}

                  <Link
                    href={item.href}
                    className="mt-10 inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-background shadow-[0_10px_28px_-10px_rgba(255,255,255,0.2)] transition-all duration-500 ease-[var(--ease-cine)] hover:scale-[1.025] hover:bg-accent-gold-bright hover:shadow-[0_14px_38px_-10px_rgba(221,192,138,0.42)] active:scale-[0.985]"
                  >
                    <ArrowIcon direction="left" className="h-3.5 w-3.5" />
                    {t.home.featured.cta}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
