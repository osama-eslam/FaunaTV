"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronIcon } from "./Icon";
import { useT } from "@/lib/i18n/useT";

export default function ShelfRow({
  children,
  gapClassName = "gap-5 md:gap-6",
}: {
  children: React.ReactNode;
  gapClassName?: string;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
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
    <div className="group/row relative">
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
          <div className={`flex ${gapClassName}`}>{children}</div>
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
