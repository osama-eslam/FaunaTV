import Image from "next/image";
import Link from "@/components/ui/Link";
import Eyebrow from "@/components/ui/Eyebrow";
import LuxeTitle from "@/components/ui/LuxeTitle";
import { ChevronIcon } from "@/components/ui/Icon";
import { needsUnoptimized } from "@/lib/imageSource";
import { getStrings } from "@/lib/i18n/strings";
import type { Language } from "@/lib/i18n/language";

export type OceanStat = { id: string; value: number; label: string };

/**
 * The surface — the first screen of /ocean.
 *
 * ------------------------------------------------------------------
 * The scene, and what each layer costs
 * ------------------------------------------------------------------
 * Six stacked layers make the water, and all but one of them are gradients
 * defined in globals.css:
 *
 *   1. the artwork, blurred and dimmed — the only download
 *   2. the waterline, brightest at the very top of the frame
 *   3. sun shafts, sweeping slowly
 *   4. caustics, the net of light the surface throws down
 *   5. two layers of marine snow, falling at different rates
 *   6. the scrim that takes the bottom of the frame into the page
 *
 * Layers 2–6 weigh nothing and animate only `transform` and `opacity`, so
 * they are composited on the GPU and never touch the main thread. The
 * alternative — a looping video — would have cost megabytes on a screen the
 * reader may leave in three seconds, and a canvas particle field would have
 * cost a JavaScript frame loop for as long as the tab stayed open. See the
 * note above the ocean block in app/globals.css.
 *
 * ------------------------------------------------------------------
 * The image is the LCP element
 * ------------------------------------------------------------------
 * So it is `priority` (preloaded, never lazy), requested at the lowest quality
 * the image config allows, and blurred on purpose — a heavy blur hides
 * compression artefacts completely, which means a 30-quality source is
 * indistinguishable from a 75-quality one here while being a fraction of the
 * bytes. It is also `aria-hidden` with an empty alt: it is the room's lighting,
 * not content, and the legend it belongs to is linked properly further down
 * the page.
 */
export default function OceanHero({
  backdrop,
  stats,
  lang,
}: {
  /** Artwork from a featured ocean legend, or null when none has any. */
  backdrop: string | null;
  stats: OceanStat[];
  lang: Language;
}) {
  const t = getStrings(lang);
  const o = t.ocean;
  const locale = lang === "en" ? "en-US" : "ar-EG";

  return (
    <section
      id="surface"
      data-ocean-zone="surface"
      className="relative isolate flex min-h-[86svh] flex-col justify-end overflow-hidden pb-14 md:min-h-[88svh] md:pb-20"
    >
      {/* ---- 1. the artwork ------------------------------------------- */}
      {backdrop && (
        <Image
          src={backdrop}
          unoptimized={needsUnoptimized(backdrop)}
          alt=""
          aria-hidden="true"
          fill
          priority
          quality={30}
          sizes="100vw"
          className="-z-30 scale-110 object-cover opacity-40 blur-[3px]"
        />
      )}

      {/* ---- 2–6. the water ------------------------------------------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <div className="ocean-surface absolute inset-x-0 top-0 h-[42%]" />
        <div className="ocean-shafts absolute -inset-x-[12%] top-0 h-[78%]" />
        <div className="ocean-caustics absolute -inset-[10%]" />
        <div className="ocean-motes absolute -inset-y-[30%] inset-x-0" />
        <div className="ocean-motes-near absolute -inset-y-[30%] inset-x-0" />
      </div>

      {/* The scrim that lands the hero in the page. Separate from the water so
          the gradient above can stay light without the copy losing contrast. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(3,12,18,0.55)_0%,rgba(3,12,18,0.1)_28%,rgba(3,12,18,0.55)_62%,rgba(3,12,18,0.93)_88%,#030c12_100%)]"
      />
      {/* Film grain, the same texture the archive's own hero uses — it is what
          keeps a page built entirely from gradients from banding on a wide
          dark screen, which is where smooth gradients fail most visibly. */}
      <div aria-hidden="true" className="hero-grain pointer-events-none absolute inset-0 -z-10" />

      {/* ---- the copy -------------------------------------------------- */}
      <div className="page-container relative">
        <nav
          aria-label={t.breadcrumbs.nav}
          className="glass-luxe mb-8 flex w-fit items-center gap-2 rounded-full px-4 py-2 text-caption font-medium"
        >
          <Link href="/" className="text-neutral-300/90 transition-colors duration-300 hover:text-[rgb(var(--ocean-glow))]">
            {t.common.home}
          </Link>
          <ChevronIcon
            direction={lang === "en" ? "right" : "left"}
            className="h-3 w-3 shrink-0 text-neutral-500"
          />
          <span className="font-bold text-white">{o.title}</span>
        </nav>

        <Eyebrow label={o.eyebrow} size="lg" className="mb-5" />

        <h1 className="font-heading text-[clamp(3rem,1.4rem+7vw,7.5rem)] leading-[0.98] font-black tracking-[-0.025em]">
          <LuxeTitle title={o.title} />
        </h1>

        <p className="mt-5 max-w-2xl font-heading text-[clamp(1.05rem,0.95rem+0.7vw,1.6rem)] leading-snug font-bold text-[rgb(var(--ocean-glow))]">
          {o.tagline}
        </p>

        <p className="mt-4 max-w-xl text-lede leading-body text-neutral-300/80">{o.lede}</p>

        {stats.length > 0 && (
          /*
           * A description list, and structured as one: in a <dl> the only
           * permitted child of a wrapper <div> is a <dt>/<dd> pair, so the
           * divider between figures is a border on the group rather than a
           * <span> between them — which would have been invalid markup inside
           * a definition list, and is the kind of thing that only ever
           * surfaces in an accessibility audit.
           *
           * `flex-col-reverse` puts the figure above its label on screen while
           * the <dt> still precedes its <dd> in the document, which is the
           * order a screen reader needs to pair them.
           */
          <dl className="glass-luxe mt-9 flex w-fit max-w-full flex-wrap items-center gap-y-4 rounded-2xl px-6 py-4 sm:px-7">
            {stats.map((stat, index) => (
              <div
                key={stat.id}
                /* The start padding is added only on the groups that have a
                   divider, rather than set and then overridden on the first:
                   two conflicting padding utilities on one element are settled
                   by their order in the generated stylesheet, not by the order
                   they are written here. */
                className={`flex flex-col-reverse pe-7 last:pe-0 sm:pe-9 ${
                  index > 0 ? "border-s border-white/10 ps-7 sm:ps-9" : ""
                }`}
              >
                <dt className="mt-1.5 text-micro font-semibold tracking-[0.1em] text-neutral-400">
                  {stat.label}
                </dt>
                {/* `dir="ltr"` on the number alone: Arabic-Indic digits still
                    read left-to-right, and letting the RTL context reorder a
                    multi-digit figure is how "19" becomes "91". */}
                <dd
                  dir="ltr"
                  className="font-heading text-[1.85rem] leading-none font-black text-white tabular-nums rtl:text-right"
                >
                  {stat.value.toLocaleString(locale)}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* The way down. A real anchor, so it works without JavaScript, is
            reachable by keyboard, and honours the reader's own
            `scroll-behavior` preference rather than forcing a smooth scroll. */}
        <a
          href="#sunlight"
          className="group/cue mt-10 inline-flex items-center gap-3 rounded-full text-caption font-bold tracking-[0.14em] text-neutral-300/70 uppercase outline-none transition-colors duration-300 hover:text-[rgb(var(--ocean-glow))] focus-visible:ring-2 focus-visible:ring-[rgb(var(--ocean-glow)/0.7)] focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          {o.scrollCue}
          <span
            aria-hidden="true"
            className="ocean-sink flex h-8 w-8 items-center justify-center rounded-full border border-[rgb(var(--ocean-tint)/0.4)]"
          >
            {/* Rotated rather than a new icon: "down" is the same chevron, and the
                rotation is physical in both writing directions. */}
            <ChevronIcon direction="right" className="h-3.5 w-3.5 rotate-90" />
          </span>
        </a>
      </div>
    </section>
  );
}
