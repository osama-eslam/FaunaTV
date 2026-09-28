"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ChevronIcon } from "./Icon";
import { useT } from "@/lib/i18n/useT";

/**
 * How many cards of a row are in the served HTML. The rest are mounted once
 * the row comes within `MOUNT_MARGIN` of the viewport.
 *
 * Eight because of how far a row can actually be seen: the widest card is
 * 336px, so even a 1920px viewport shows five of them and a phone shows one and
 * part of a second. Everything past the eighth is off the right edge of a
 * horizontally scrolling rail, behind a gesture the reader has not made yet.
 *
 * What it is worth, measured on the home page: the document carried 211 cards
 * across nine rows — 5,664 DOM nodes, 218 `<img>` elements and 1.45MB of HTML,
 * 579KB of which was class attributes alone. None of that can be skipped by the
 * browser: the whole document is parsed, every node gets style resolved against
 * ~2,500 rules and laid out, and only then can the hero paint. On the throttled
 * mobile CPU PageSpeed Insights emulates, that work was the single largest term
 * in an 8.0s LCP — larger than every byte of image and font on the page put
 * together.
 */
const INITIAL_CARDS = 8;

/**
 * How early the tail is mounted. Generous on purpose — a row is filled well
 * before it is reached, so the reader never sees a row grow under them, while
 * still keeping the work off the first-paint critical path.
 */
const MOUNT_MARGIN = "600px 0px";

export default function ShelfRow({
  children,
  gapClassName = "gap-5 md:gap-6",
  initialCount = INITIAL_CARDS,
}: {
  children: React.ReactNode;
  gapClassName?: string;
  /** Set to `Infinity` for a row that must be complete in the served HTML. */
  initialCount?: number;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  /*
   * False on the first render on the server and on the client alike, so the
   * served markup and the hydrating render agree; the effect below is what
   * fills the row. Deriving it from anything the browser knows would be a
   * hydration mismatch, and React would discard the server HTML for the whole
   * subtree — the opposite of the point.
   */
  const [tailMounted, setTailMounted] = useState(false);

  const all = Children.toArray(children);
  const needsTail = all.length > initialCount;
  const visible = !needsTail || tailMounted ? all : all.slice(0, initialCount);
  const [canGoLeft, setCanGoLeft] = useState(false);
  const [canGoRight, setCanGoRight] = useState(true);
  const t = useT();

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanGoLeft(el.scrollLeft > 4);
    setCanGoRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    if (!needsTail || tailMounted) return;
    const node = rowRef.current;
    if (!node) return;

    // Without IntersectionObserver, fill the row rather than truncate it
    // permanently — a missing card is a missing link, and correctness beats the
    // optimisation on a browser this old. Deferred a frame rather than set
    // straight from the effect body, which would cascade a second render before
    // the first has painted (the same shape `useGridReveal` uses).
    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setTailMounted(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setTailMounted(true);
        observer.disconnect();
      },
      { rootMargin: MOUNT_MARGIN }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [needsTail, tailMounted]);

  /*
   * A row the reader never scrolls to would otherwise keep its tail forever,
   * and the arrows would stop at the eighth card. Once the page has been idle
   * the rest goes in regardless — after `load`, off the critical path and well
   * clear of the window Total Blocking Time is measured over, so it costs
   * nothing that is scored and the row is complete for anything that reads the
   * page without scrolling it.
   */
  useEffect(() => {
    if (!needsTail || tailMounted) return;

    let idle = 0;
    let timer = 0;
    const fill = () => setTailMounted(true);

    const schedule = () => {
      const ric = (window as Window & { requestIdleCallback?: typeof requestIdleCallback })
        .requestIdleCallback;
      if (ric) idle = ric(fill, { timeout: 4000 });
      else timer = window.setTimeout(fill, 2500);
    };

    if (document.readyState === "complete") {
      timer = window.setTimeout(schedule, 1200);
    } else {
      window.addEventListener("load", schedule, { once: true });
    }

    return () => {
      window.removeEventListener("load", schedule);
      if (timer) clearTimeout(timer);
      const cic = (window as Window & { cancelIdleCallback?: typeof cancelIdleCallback })
        .cancelIdleCallback;
      if (idle && cic) cic(idle);
    };
  }, [needsTail, tailMounted]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });

    const observer = new ResizeObserver(checkScroll);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      observer.disconnect();
    };
  }, [checkScroll]);

  // Lets a plain vertical mouse wheel drive horizontal scroll, the way
  // streaming-platform shelves behave. Trackpad gestures that already carry a
  // horizontal component are left untouched so native two-finger swipes still
  // feel native. Needs a real (non-passive) listener — React's JSX `onWheel`
  // is attached passively, so `preventDefault` inside it is silently ignored.
  //
  // The hand-off matters: a wheel gesture must only be claimed while the row
  // actually has somewhere left to go. A row that already fits the viewport,
  // or a row scrolled to its end, lets the gesture fall through to the page —
  // otherwise the whole document stops scrolling vertically the moment the
  // cursor happens to rest over a full shelf, which reads exactly like a hang.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onWheel = (event: WheelEvent) => {
      if (el.scrollWidth <= el.clientWidth + 4) return;
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const atStart = el.scrollLeft <= 0 && event.deltaY < 0;
      const atEnd =
        el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 && event.deltaY > 0;
      if (atStart || atEnd) return;
      el.scrollLeft += event.deltaY;
      event.preventDefault();
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const scroll = useCallback((direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    const distance = Math.max(step, Math.floor(el.clientWidth * 0.8));
    el.scrollBy({
      left: direction === "right" ? distance : -distance,
      behavior: "smooth",
    });
  }, []);

  return (
    <div ref={rowRef} className="group/row relative">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-background/80 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-background/80 to-transparent"
        aria-hidden="true"
      />

      <Arrow
        side="left"
        visible={canGoLeft}
        onClick={() => scroll("left")}
        label={t.shelfRow.prev}
      />
      <Arrow
        side="right"
        visible={canGoRight}
        onClick={() => scroll("right")}
        label={t.shelfRow.next}
      />

      <div className="-my-10">
        <div
          ref={scrollRef}
          dir="ltr"
          className="scrollbar-none overflow-x-auto py-10"
        >
          <div className={`flex ${gapClassName}`}>{visible}</div>
        </div>
      </div>
    </div>
  );
}

function Arrow({
  side,
  visible,
  onClick,
  label,
}: {
  side: "left" | "right";
  visible: boolean;
  onClick: () => void;
  label: string;
}) {
  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`glass-luxe glass-luxe-dark absolute top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-accent-gold-bright opacity-0 transition-all duration-500 ease-[var(--ease-cine)] hover:scale-110 hover:text-white focus-visible:opacity-100 group-hover/row:opacity-100 ${
        side === "left" ? "left-1" : "right-1"
      }`}
    >
      <ChevronIcon direction={side} className="h-5 w-5" />
    </button>
  );
}
