"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { useReveal } from "@/lib/motionPresets";
import Eyebrow from "@/components/ui/Eyebrow";
import type { OceanZoneId } from "@/lib/ocean/zones";

/**
 * The two pieces of the ocean section that genuinely need the browser.
 *
 * Everything else on /ocean — every card, every heading, every band — is a
 * Server Component and ships no JavaScript at all. These two do, and the file
 * is kept small and separate so that is obvious at a glance and stays true.
 *
 * Both use `IntersectionObserver` rather than a scroll handler. A scroll
 * listener fires on every frame of every scroll for the entire life of the
 * page and then has to measure geometry to decide it had nothing to do; an
 * observer is called by the browser only when something actually crosses a
 * threshold, off the main scroll path. On a page this tall, that difference is
 * the whole scrolling budget on a weak phone.
 */

/* -------------------------------------------------------------------------- */
/* A band of the descent                                                       */
/* -------------------------------------------------------------------------- */

/**
 * One depth band: its veil, its rule, its heading, and whatever the server
 * rendered into it.
 *
 * `children` arrives as an already-rendered Server Component tree — React
 * passes it through this client boundary without turning any of it into
 * client code, so the cards inside a band stay server-rendered even though
 * the band itself is interactive. That is the entire reason this component
 * takes children instead of taking data and rendering the cards itself.
 *
 * ------------------------------------------------------------------
 * Deferred paint, and why the placeholder height is a prop
 * ------------------------------------------------------------------
 * A band below the fold gets `content-visibility: auto`, so the browser skips
 * its layout and paint until it is scrolled near. On a page this tall that is
 * most of what keeps the first render cheap.
 *
 * The catch is that a skipped element is laid out at its
 * `contain-intrinsic-size` instead of its real height, and the shared
 * `.defer-paint` utility guesses 720px — a figure chosen for the homepage's
 * shelves. The species band here is a grid of thirty-nine cards and is several
 * times that, so accepting the shared guess would make the scrollbar lurch
 * every time a band came into view, which is exactly the jank the optimisation
 * is supposed to buy away.
 *
 * So the caller passes its own estimate and it is written inline, overriding
 * the utility. The `auto` keyword in front of it means the browser replaces
 * the estimate with the real measurement after the band has been rendered
 * once, so the guess only ever has to be good enough for the first pass down
 * the page.
 */
export function OceanZone({
  id,
  tint,
  eyebrow,
  title,
  lede,
  cta,
  children,
  deferPaint = true,
  intrinsicHeight,
}: {
  id: OceanZoneId | string;
  /** "R G B" for this band's veil — see OCEAN_ZONES. */
  tint: string;
  eyebrow: string;
  title: string;
  lede?: string;
  /** Rendered on the heading row at `lg` and under the band on a phone. */
  cta?: ReactNode;
  children: ReactNode;
  deferPaint?: boolean;
  /** Approximate rendered height in px, for the skipped-paint placeholder. */
  intrinsicHeight?: number;
}) {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id={id}
      data-ocean-zone={id}
      style={
        {
          "--zone-tint": tint,
          ...(deferPaint && intrinsicHeight
            ? { containIntrinsicSize: `auto ${intrinsicHeight}px` }
            : {}),
        } as CSSProperties
      }
      /* `scroll-mt` clears the fixed header when the fragment link lands. */
      className={`reveal relative scroll-mt-24 py-14 md:py-20 ${deferPaint ? "defer-paint" : ""}`}
    >
      <div aria-hidden="true" className="ocean-zone-veil pointer-events-none absolute inset-0 -z-10" />

      <div className="page-container">
        <div className="mb-9 flex flex-col gap-6 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span
              aria-hidden="true"
              className="ocean-rule mb-6 block h-px w-28 opacity-80"
            />
            <Eyebrow label={eyebrow} size="lg" />
            <h2 className="mt-4 font-heading text-[clamp(1.75rem,1.2rem+1.9vw,2.85rem)] leading-[1.15] font-black tracking-[-0.015em] text-white">
              {title}
            </h2>
            {lede && (
              <p className="mt-4 text-lede leading-body text-neutral-300/75">{lede}</p>
            )}
          </div>

          {cta && <div className="shrink-0">{cta}</div>}
        </div>

        {children}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* A band of the archive                                                       */
/* -------------------------------------------------------------------------- */

/**
 * The plainer sibling of `OceanZone`, for /category/ocean.
 *
 * That component owns a band's whole chrome — veil, rule, heading — because
 * the descent's bands are all the same shape. The archive's are not: one is a
 * full-bleed rail that has to escape the page gutter, another is a mosaic
 * inside it, another is a split. So this wrapper does only the two things
 * every band needs — the one-shot reveal and the skipped paint — and leaves
 * composition to the page, where it is visible.
 *
 * See the note on `OceanZone` for why the placeholder height is a prop.
 */
export function ArchiveBand({
  id,
  children,
  className = "",
  deferPaint = true,
  intrinsicHeight,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  deferPaint?: boolean;
  intrinsicHeight?: number;
}) {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id={id}
      style={
        deferPaint && intrinsicHeight
          ? ({ containIntrinsicSize: `auto ${intrinsicHeight}px` } as CSSProperties)
          : undefined
      }
      className={`reveal relative scroll-mt-24 ${deferPaint ? "defer-paint" : ""} ${className}`}
    >
      {children}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* The depth meter                                                             */
/* -------------------------------------------------------------------------- */

export type DepthMark = { id: string; label: string; depth: string };

/**
 * A fixed gauge in the page gutter reading out how deep the reader currently
 * is, with each mark a link to its band.
 *
 * It is the one piece of interface that makes the descent legible as a
 * structure rather than as a long page: without it the depth labels are just
 * decoration in six separate headings, and with it they become a position.
 *
 * Desktop only, and deliberately so. On a phone there is no gutter to put it
 * in, the fixed header already occupies the only chrome a small screen can
 * spare, and overlaying a rail on the content would cover a card. It is
 * rendered behind `hidden lg:flex` rather than being conditionally mounted,
 * so there is no layout shift and no resize listener; the markup is a handful
 * of anchors either way, and it stays in the DOM as a genuine in-page table of
 * contents for anything reading the page linearly.
 *
 * `aria-current` rather than colour alone carries which mark is active, so
 * the state is available to a screen reader and not only to a sighted reader.
 */
export function DepthMeter({
  marks,
  label,
}: {
  marks: DepthMark[];
  /** Accessible name for the navigation landmark. */
  label: string;
}) {
  const [active, setActive] = useState<string>(marks[0]?.id ?? "");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sections = marks
      .map((mark) => document.getElementById(mark.id))
      .filter((node): node is HTMLElement => node !== null);

    if (sections.length === 0) return;

    /*
     * A band counts as "the one you are in" while it crosses the upper third
     * of the viewport. Anchoring to a line rather than to "most visible"
     * keeps the reading stable: a tall band and a short one change the gauge
     * at the same point on screen, and scrolling back up retraces exactly the
     * same sequence it played going down.
     */
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -65% 0px", threshold: 0 }
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [marks]);

  return (
    <nav
      aria-label={label}
      className="pointer-events-none fixed start-0 top-1/2 z-30 hidden -translate-y-1/2 ps-5 lg:flex xl:ps-8"
    >
      <ol className="pointer-events-auto flex flex-col gap-0">
        {marks.map((mark, index) => {
          const isActive = active === mark.id;
          return (
            <li key={mark.id} className="flex">
              <a
                href={`#${mark.id}`}
                data-active={isActive}
                aria-current={isActive ? "true" : undefined}
                className={`ocean-meter-tick group/tick flex items-center gap-3 rounded-full py-2.5 pe-3 outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--ocean-glow)/0.7)] ${
                  isActive
                    ? "text-[rgb(var(--ocean-glow))] opacity-100"
                    : "text-neutral-500 opacity-55 hover:opacity-90"
                }`}
              >
                {/* The rail itself: a hairline between consecutive dots. */}
                <span className="relative flex h-4 w-2 items-center justify-center">
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-2.5 bottom-1/2 w-px bg-[rgb(var(--ocean-tint)/0.35)]"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="ocean-meter-dot h-1.5 w-1.5 rounded-full bg-[rgb(var(--ocean-tint)/0.7)]"
                  />
                </span>

                <span className="flex flex-col leading-none">
                  <span className="text-nano font-bold tracking-[0.14em] uppercase">
                    {mark.label}
                  </span>
                  {mark.depth && (
                    <span dir="ltr" className="mt-1 text-nano tabular-nums opacity-70 rtl:text-right">
                      {mark.depth}
                    </span>
                  )}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
