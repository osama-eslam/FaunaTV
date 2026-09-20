import { ArchiveBand } from "@/components/ocean/OceanChrome";
import type { CSSProperties } from "react";
import {
  ArchiveLink,
  BandHead,
  Duel,
  EventCard,
  MemorialCard,
  Plate,
  Showcase,
  Specimen,
  StatusCard,
  StoryCard,
  Tile,
} from "@/components/ocean/ArchiveCards";
import Link from "@/components/ui/Link";
import Eyebrow from "@/components/ui/Eyebrow";
import LuxeTitle from "@/components/ui/LuxeTitle";
import { getStrings } from "@/lib/i18n/strings";
import type { Language } from "@/lib/i18n/language";
import { statusForAccount, type OceanWorld } from "@/lib/ocean/content";

/**
 * /category/ocean — the ocean archive.
 *
 * ------------------------------------------------------------------
 * What was wrong with the page this replaces
 * ------------------------------------------------------------------
 * It rendered every ocean legend as an identical 210px poster in a five-column
 * grid, and nothing else. Two things were wrong with that, and only one of
 * them was visual.
 *
 * The visual one: when every item is the same size, the page has no opening,
 * no emphasis and no rhythm. An editor can mark a legend `is_featured` and the
 * reader cannot tell. Sixty equal rectangles is a result set, not a section.
 *
 * The structural one: the site holds a great deal of marine material that is
 * not a legend — thirty-nine species files, six comparisons, and marine
 * events, extinctions and long reads in the blog project — and none of it was
 * reachable from the page a reader lands on when they want the ocean.
 *
 * ------------------------------------------------------------------
 * How this is composed
 * ------------------------------------------------------------------
 * One opening, then alternating rails and walls, each band a different shape
 * from the one above it:
 *
 *   Showcase   the five leading legends, as one asymmetric composition
 *   Rail       the rest of the featured legends, as large portrait plates
 *   Mosaic     everything else, at deliberately unequal sizes
 *   Rail       the species register, as round apertures
 *   Rail       the comparisons, split across a lit seam
 *   Rail       the documented events, as dated dossiers
 *   Split      the extinct as memorial plates, the endangered as risk gauges
 *   Rail       the long reads, as reading-list entries
 *
 * Alternating the shape is what stops a long page from reading as one list:
 * a reader can tell where they are from the silhouette alone, without reading
 * a heading. Eight bands, eight card shapes — the first version of this page
 * drew four of them with the same card, and those four read as one section
 * repeating.
 *
 * ------------------------------------------------------------------
 * Cost
 * ------------------------------------------------------------------
 * Every card here is a Server Component and ships no JavaScript. The rails are
 * CSS scroll-snap rather than a carousel library. The mosaic's unequal sizes
 * come from nth-child rules in the stylesheet, not from layout computed per
 * item. The only client code on the page is the one-shot reveal on each band.
 */
export default function OceanArchiveScreen({
  name,
  description,
  world,
  lang,
}: {
  /** The category's own name from the database — the page's <h1>. */
  name: string;
  description: string | null;
  world: OceanWorld;
  lang: Language;
}) {
  const t = getStrings(lang);
  const a = t.ocean.archive;
  const locale = lang === "en" ? "en-US" : "ar-EG";

  /*
   * The opening takes the first five legends, which `readOceanLegends` has
   * already ordered featured-first — so an editor's pin decides what leads the
   * page, exactly as it decides the top of the homepage shelf. No second
   * ordering rule is invented here.
   *
   * Five rather than one: the first version of this page opened on a single
   * legend, which made an archive with a dozen featured items look like it had
   * one headline act and a long tail.
   */
  const SHOWCASE_COUNT = 5;
  const opening = world.legends.slice(0, SHOWCASE_COUNT);
  const rest = world.legends.slice(SHOWCASE_COUNT);

  /*
   * The rail takes the remaining featured legends, capped so it stays a
   * curated row rather than becoming the whole archive laid sideways.
   * Everything the cap turns away falls through to the mosaic rather than
   * disappearing — the page shows the complete set either way.
   */
  const RAIL_CAP = 8;
  const featured = rest.filter((item) => item.featured).slice(0, RAIL_CAP);
  const inRail = new Set(featured.map((item) => item.id));
  const mosaic = rest.filter((item) => !inRail.has(item.id));

  /*
   * Rough rendered height for a band's skipped-paint placeholder. Modelled on
   * the narrow viewport, where `content-visibility` matters most: a rail is
   * one row whatever the count, a mosaic is two cards per row.
   */
  const railHeight = (extra = 0) => 620 + extra;
  const wallHeight = (cards: number) => 320 + Math.ceil(cards / 2) * 300;

  return (
    <main className="oc oc-field relative isolate">
      {/* The current, over the whole column. One layer, one transform. */}
      <div aria-hidden="true" className="oc-tide pointer-events-none absolute inset-0 -z-10" />

      {/* ---- the opening ------------------------------------------------ */}
      {opening.length > 0 ? (
        <Showcase items={opening} lang={lang} />
      ) : (
        /* No legends at all is an ordinary state for a category, not an
           error — the section exists from the moment it is created. The
           masthead below still runs, so the page explains itself instead of
           rendering as a blank screen. */
        <div className="h-28" />
      )}

      {/* ---- the masthead ----------------------------------------------- */}
      <div className="page-container relative -mt-4 pb-4">
        <header className="max-w-3xl">
          <Eyebrow label={a.eyebrow} size="lg" />
          <h1 className="mt-5 font-heading text-[clamp(2.2rem,1.5rem+2.8vw,3.6rem)] leading-[1.1] font-black tracking-[-0.02em]">
            <LuxeTitle title={name} />
          </h1>
          <p className="mt-4 text-lede leading-body text-neutral-300/75">
            {description ?? a.lede}
          </p>
        </header>
      </div>

      {/* ---- the featured rail ------------------------------------------ */}
      {featured.length > 0 && (
        <ArchiveBand
          className="pt-14 md:pt-20"
          /* Can already be on screen on a short viewport, so it is the one
             band that does not defer its paint. */
          deferPaint={false}
        >
          <div className="page-container">
            <BandHead
              eyebrow={a.railEyebrow}
              title={a.featuredTitle}
              lede={a.featuredLede}
              count={featured.length}
              lang={lang}
            />
          </div>

          {/*
            Full-bleed rather than inside the page container: a rail that stops
            at the gutter looks like a grid that ran out of room, while one
            that runs off the edge of the screen says there is more without
            needing a control to say it.
          */}
          <div className="oc-rail-mask">
            <ul className="oc-rail flex gap-5 overflow-x-auto px-[var(--page-gutter)] pb-8 md:gap-6 md:px-[var(--page-gutter-lg)]">
              {featured.map((item, index) => (
                <li
                  key={item.id}
                  className="oc-stagger flex"
                  style={{ "--i": index } as CSSProperties}
                >
                  <Plate item={item} index={index} lang={lang} />
                </li>
              ))}
            </ul>
          </div>
        </ArchiveBand>
      )}

      {/* ---- the wall --------------------------------------------------- */}
      {mosaic.length > 0 && (
        <ArchiveBand className="pt-10 md:pt-16" intrinsicHeight={wallHeight(mosaic.length)}>
          <div className="page-container">
            <BandHead
              eyebrow={a.allEyebrow}
              title={a.allTitle}
              lede={a.allLede}
              count={world.legends.length}
              lang={lang}
            />

            <div className="oc-mosaic">
              {mosaic.map((item, index) => (
                <Tile
                  key={item.id}
                  item={item}
                  index={featured.length + index + 1}
                  staggerIndex={index}
                />
              ))}
            </div>
          </div>
        </ArchiveBand>
      )}

      {/* ---- the species register --------------------------------------- */}
      {world.species.length > 0 && (
        <ArchiveBand className="pt-16 md:pt-24" intrinsicHeight={railHeight(-160)}>
          <div className="page-container">
            <BandHead
              eyebrow={a.speciesEyebrow}
              title={a.speciesTitle}
              lede={a.speciesLede}
              count={world.species.length}
              cta={{ href: "/animals", label: t.ocean.species.cta }}
              lang={lang}
            />
          </div>

          <div className="oc-rail-mask">
            <ul className="oc-rail flex gap-6 overflow-x-auto px-[var(--page-gutter)] pt-2 pb-8 md:gap-8 md:px-[var(--page-gutter-lg)]">
              {world.species.map((species, index) => (
                <li
                  key={species.id}
                  className="oc-stagger flex"
                  style={{ "--i": index } as CSSProperties}
                >
                  <Specimen species={species} lang={lang} />
                </li>
              ))}
            </ul>
          </div>
        </ArchiveBand>
      )}

      {/* ---- the comparisons -------------------------------------------- */}
      {world.duels.length > 0 && (
        <ArchiveBand className="pt-12 md:pt-20" intrinsicHeight={railHeight(-80)}>
          <div className="page-container">
            <BandHead
              eyebrow={a.duelsEyebrow}
              title={a.duelsTitle}
              lede={a.duelsLede}
              count={world.duels.length}
              cta={{ href: "/compare", label: t.ocean.duels.cta }}
              lang={lang}
            />
          </div>

          <div className="oc-rail-mask">
            <ul className="oc-rail flex gap-5 overflow-x-auto px-[var(--page-gutter)] pb-8 md:gap-6 md:px-[var(--page-gutter-lg)]">
              {world.duels.map((duel, index) => (
                <li
                  key={duel.id}
                  className="oc-stagger flex"
                  style={{ "--i": index } as CSSProperties}
                >
                  <Duel duel={duel} lang={lang} />
                </li>
              ))}
            </ul>
          </div>
        </ArchiveBand>
      )}

      {/* ---- the record -------------------------------------------------- */}
      {world.events.length > 0 && (
        <ArchiveBand className="pt-12 md:pt-20" intrinsicHeight={railHeight(-80)}>
          <div className="page-container">
            <BandHead
              eyebrow={a.eventsEyebrow}
              title={a.eventsTitle}
              lede={a.eventsLede}
              count={world.events.length}
              cta={{ href: "/events", label: t.ocean.events.cta }}
              lang={lang}
            />
          </div>

          <div className="oc-rail-mask">
            <ul className="oc-rail flex gap-5 overflow-x-auto px-[var(--page-gutter)] pb-8 md:gap-6 md:px-[var(--page-gutter-lg)]">
              {world.events.map((post, index) => (
                <li
                  key={post.id}
                  className="oc-stagger flex"
                  style={{ "--i": index } as CSSProperties}
                >
                  <EventCard post={post} lang={lang} />
                </li>
              ))}
            </ul>
          </div>
        </ArchiveBand>
      )}

      {/* ---- the abyss --------------------------------------------------- */}
      {(world.extinct.length > 0 || world.endangered.length > 0) && (
        <ArchiveBand
          className="relative pt-12 md:pt-20"
          intrinsicHeight={wallHeight(world.extinct.length + world.endangered.length)}
        >
          {/* The page's one darkening — the band goes almost to black, so the
              extinctions read as the heaviest thing on it without any copy
              having to claim that they are. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_50%_50%,rgba(2,6,10,0.92)_0%,rgba(2,6,10,0.55)_55%,transparent_88%)]"
          />

          <div className="page-container">
            <BandHead
              eyebrow={a.abyssEyebrow}
              title={a.abyssTitle}
              lede={a.abyssLede}
              lang={lang}
            />

            <div className="grid gap-10 lg:grid-cols-2 lg:gap-8">
              {world.extinct.length > 0 && (
                <section aria-labelledby="oc-extinct">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <h3
                      id="oc-extinct"
                      className="font-heading text-h3 font-black text-white"
                    >
                      {t.ocean.abyss.extinctHeading}
                    </h3>
                    <ArchiveLink
                      href="/extinct"
                      label={t.ocean.abyss.extinctCta}
                      lang={lang}
                    />
                  </div>
                  <ul className="grid gap-4 sm:grid-cols-2">
                    {world.extinct.map((post, index) => (
                      <li
                        key={post.id}
                        className="oc-stagger flex"
                        style={{ "--i": index } as CSSProperties}
                      >
                        <MemorialCard post={post} lang={lang} />
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {world.endangered.length > 0 && (
                <section aria-labelledby="oc-endangered">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <h3
                      id="oc-endangered"
                      className="font-heading text-h3 font-black text-white"
                    >
                      {t.ocean.abyss.endangeredHeading}
                    </h3>
                    <ArchiveLink
                      href="/endangered"
                      label={t.ocean.abyss.endangeredCta}
                      lang={lang}
                    />
                  </div>
                  <ul className="grid gap-4 sm:grid-cols-2">
                    {world.endangered.map((post, index) => (
                      <li
                        key={post.id}
                        className="oc-stagger flex"
                        style={{ "--i": index } as CSSProperties}
                      >
                        <StatusCard
                          post={post}
                          /* Paired by name against the species register, and
                             null when no confident match exists — see
                             statusForAccount. */
                          status={statusForAccount(post.title, world.species)}
                          lang={lang}
                        />
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </ArchiveBand>
      )}

      {/* ---- the reading -------------------------------------------------- */}
      {world.articles.length > 0 && (
        <ArchiveBand className="pt-12 md:pt-20" intrinsicHeight={railHeight(-80)}>
          <div className="page-container">
            <BandHead
              eyebrow={a.readingEyebrow}
              title={a.readingTitle}
              lede={a.readingLede}
              count={world.articles.length}
              cta={{ href: "/blog", label: t.ocean.dispatches.cta }}
              lang={lang}
            />
          </div>

          <div className="oc-rail-mask">
            <ul className="oc-rail flex gap-5 overflow-x-auto px-[var(--page-gutter)] pb-8 md:gap-6 md:px-[var(--page-gutter-lg)]">
              {world.articles.map((post, index) => (
                <li
                  key={post.id}
                  className="oc-stagger flex"
                  style={{ "--i": index } as CSSProperties}
                >
                  <StoryCard post={post} lang={lang} />
                </li>
              ))}
            </ul>
          </div>
        </ArchiveBand>
      )}

      {/* ---- the marine worlds -------------------------------------------- */}
      {world.doorways.length > 0 && (
        <ArchiveBand className="pt-12 pb-24 md:pt-20 md:pb-32" intrinsicHeight={520}>
          <div className="page-container">
            <BandHead
              eyebrow={a.worldsEyebrow}
              title={a.worldsTitle}
              count={world.doorways.length}
              lang={lang}
            />

            <ul className="flex flex-wrap gap-3">
              {world.doorways.map((doorway) => (
                <li key={doorway.id}>
                  <Link
                    href={`/world/${encodeURIComponent(doorway.id)}`}
                    className="oc-chip inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-caption font-bold transition-colors duration-500 ease-cine hover:border-[rgb(var(--accent-gold-rgb)/0.75)] hover:bg-[rgb(var(--accent-gold-rgb)/0.16)]"
                  >
                    {doorway.title}
                    <span dir="ltr" className="text-nano tabular-nums opacity-70">
                      {doorway.legendCount.toLocaleString(locale)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </ArchiveBand>
      )}

      {world.legends.length === 0 && (
        <div className="page-container pb-28">
          <div className="oc-frame rounded-[28px] px-6 py-20 text-center">
            <p className="font-heading text-lg font-black text-white">
              {t.categoryPage.emptyTitle}
            </p>
            <p className="mx-auto mt-3 max-w-md text-caption leading-relaxed text-neutral-400">
              {t.categoryPage.emptyBody}
            </p>
            <Link
              href="/"
              className="btn-ghost-luxe mt-7 inline-flex rounded-full px-6 py-2.5 text-caption font-bold transition-colors duration-300"
            >
              {t.categoryPage.backToHome}
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
