import Image from "next/image";
import { needsUnoptimized } from "@/lib/imageSource";
import { CrownIcon, CheckIcon } from "@/components/ui/Icon";

/**
 * The masthead of the membership page.
 *
 * ------------------------------------------------------------------
 * Why real artwork rather than a gradient
 * ------------------------------------------------------------------
 * A pricing page's job is to make what is behind the paywall feel worth
 * having, and the archive's own posters do that better than any abstract
 * treatment could: they are the actual thing being sold. So the backdrop is a
 * fanned row of real premium legend covers, pushed down to a low opacity and
 * washed out at the edges so it reads as depth rather than as a carousel
 * competing with the headline.
 *
 * It degrades honestly. With no premium legends published yet, the fan renders
 * nothing at all and the gradient wash carries the section on its own — no
 * placeholder art, and no empty frames.
 *
 * ------------------------------------------------------------------
 * Why this is a Server Component
 * ------------------------------------------------------------------
 * Every string arrives already resolved from the page, which needed them for
 * metadata anyway. Nothing here is interactive, so pulling the whole masthead
 * — including the poster fan and its `next/image` instances — into the browser
 * bundle would buy nothing.
 *
 * ------------------------------------------------------------------
 * Why there are no headline numbers here
 * ------------------------------------------------------------------
 * A "500 chapters / 80 films" strip is the obvious thing to put under a hero,
 * and it was tried. It cannot be built honestly from what this page can see:
 * the feed is fetched with the anonymous client, so RLS correctly withholds
 * every premium legend's videos and chapters from it — the only premium figure
 * the page can count is the number of legends, and while the catalogue is
 * small that number undersells rather than sells. Quoting anything larger
 * would mean inventing it.
 *
 * So the strip states three things that are true regardless of catalogue size
 * and are what a reader about to pay actually wants confirmed. The premium
 * legend count still appears — on the collection page, where it is the
 * subject rather than a boast.
 */

export type HeroPoster = { id: string; src: string; alt: string };

export default function PremiumHero({
  kicker,
  titleLead,
  titleAccent,
  lede,
  posters,
  assurances,
  children,
}: {
  kicker: string;
  titleLead: string;
  titleAccent: string;
  lede: string;
  /** Real premium covers. Up to five are used; an empty list renders no fan. */
  posters: HeroPoster[];
  /** Short reassurances, shown as a quiet row beneath the call to action. */
  assurances: readonly string[];
  /** The call-to-action row, passed in so it can be interactive. */
  children?: React.ReactNode;
}) {
  const fan = posters.slice(0, 5);

  return (
    <section className="relative overflow-hidden">
      {/* ---- Backdrop ------------------------------------------------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {fan.length > 0 && (
          <div className="absolute inset-x-0 top-24 flex justify-center gap-3 opacity-[0.13] blur-[2px] md:top-16 md:gap-5">
            {fan.map((poster, i) => (
              <div
                key={poster.id}
                style={{
                  aspectRatio: "2 / 3",
                  // A gentle fan: the outer posters tilt away and sit lower,
                  // so the row reads as a spread of covers on a table rather
                  // than a straight strip.
                  transform: `rotate(${(i - (fan.length - 1) / 2) * 4}deg) translateY(${
                    Math.abs(i - (fan.length - 1) / 2) * 14
                  }px)`,
                }}
                className="relative w-[26vw] max-w-[220px] shrink-0 overflow-hidden rounded-2xl"
              >
                <Image
                  src={poster.src}
                  unoptimized={needsUnoptimized(poster.src)}
                  alt=""
                  fill
                  quality={30}
                  sizes="220px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}

        {/* Two washes: the gold radial gives the section its warmth, the
            vertical fade seats the artwork into the page so the fan has no
            visible bottom edge. */}
        <div
          className="absolute inset-x-0 top-0 h-[620px] opacity-[0.2]"
          style={{
            background:
              "radial-gradient(ellipse 65% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(13,13,13,0.72)_0%,rgba(13,13,13,0.88)_45%,var(--background)_92%)]" />
      </div>

      {/* ---- Content -------------------------------------------------- */}
      <div className="relative mx-auto w-full max-w-4xl px-6 pt-36 pb-20 text-center md:px-10 md:pt-48 md:pb-28">
        <span className="inline-flex items-center gap-2.5 rounded-full border border-accent-gold/30 bg-black/40 px-4 py-1.5 backdrop-blur-md">
          <CrownIcon className="h-3.5 w-3.5 shrink-0 text-accent-gold" />
          <span className="text-[11px] font-bold tracking-[0.26em] text-accent-gold">
            {kicker}
          </span>
        </span>

        <h1 className="mt-8 font-heading text-[38px] leading-[1.1] font-black text-white md:text-[68px]">
          {titleLead}
          <br />
          {/* The accent half carries the gold, so the line break is a change
              of colour as well as of measure — the shape a film title takes. */}
          <span className="bg-gradient-to-b from-accent-gold-bright to-accent-gold bg-clip-text text-transparent">
            {titleAccent}
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-[15px] leading-[2] text-neutral-300 md:text-[17px]">
          {lede}
        </p>

        {children && <div className="mt-10 flex flex-wrap justify-center gap-3">{children}</div>}

        {assurances.length > 0 && (
          <ul className="mx-auto mt-12 flex max-w-2xl flex-wrap items-center justify-center gap-x-7 gap-y-3">
            {assurances.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-[12.5px] font-semibold text-neutral-400"
              >
                <CheckIcon className="h-3 w-3 shrink-0 text-accent-gold" />
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
