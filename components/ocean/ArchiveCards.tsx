import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "@/components/ui/Link";
import Eyebrow from "@/components/ui/Eyebrow";
import { ArrowIcon } from "@/components/ui/Icon";
import { needsUnoptimized } from "@/lib/imageSource";
import { getStrings } from "@/lib/i18n/strings";
import type { Language } from "@/lib/i18n/language";
import type { ShelfCardData } from "@/lib/cardProjection";
import type { OceanDuel, OceanSpecies } from "@/lib/ocean/content";
import { postPath, type PostSummary } from "@/app/[lang]/blog/lib/blog";
import { animalPath, comparePath } from "@/app/[lang]/blog/lib/knowledge";

/**
 * The card vocabulary of the ocean archive (/category/ocean).
 *
 * ------------------------------------------------------------------
 * Why a second set of cards
 * ------------------------------------------------------------------
 * The page this serves replaced a grid of sixty identical poster cards. That
 * grid was not badly styled — it was badly *composed*: when every item is the
 * same size, nothing on the page is more important than anything else, so a
 * reader gets a wall to scan instead of a route through the material. No
 * amount of polish on an individual card fixes that, because the problem is
 * the relationship between them.
 *
 * So these components differ from each other on purpose, and each one states
 * what it is for:
 *
 *   Stage      one item, full width, the thing the page opens on
 *   Plate      a large portrait in a horizontal rail — the headline act
 *   Tile       a mosaic cell that takes whatever size the grid gives it
 *   Specimen   a species, in a round aperture, so a rail of them cannot be
 *              mistaken for a rail of legends
 *   Broadsheet a wide landscape card for writing rather than for artwork
 *   Duel       two animals across a lit seam
 *
 * All of them are Server Components and ship no JavaScript; the hover
 * choreography is CSS in the `.oc-*` block of globals.css, handled by the
 * compositor. The page renders well over a hundred of these, which is the
 * whole reason none of them may cost a millisecond of main thread.
 */

/** 01, 02, ... — the editorial index. Latin digits in both languages: this is a position in a sequence, not a quantity being read aloud. */
function ordinal(index: number): string {
  return String(index + 1).padStart(2, "0");
}

/* -------------------------------------------------------------------------- */
/* Band heading                                                                */
/* -------------------------------------------------------------------------- */

/**
 * The header that opens a band: eyebrow, title, a rule that dissolves into the
 * water, the count, and the way onward.
 *
 * The rule's gradient is direction-dependent and a `rtl:` variant cannot help,
 * because the gradient lives in a stylesheet class rather than in a utility —
 * so the class itself is chosen from the language.
 */
export function BandHead({
  eyebrow,
  title,
  lede,
  count,
  cta,
  lang,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  count?: number;
  cta?: { href: string; label: string };
  lang: Language;
}) {
  const rtl = lang !== "en";
  const locale = lang === "en" ? "en-US" : "ar-EG";

  return (
    <div className="mb-8 md:mb-11">
      <div className="flex items-center gap-4">
        <Eyebrow label={eyebrow} size="lg" />
        <span
          aria-hidden="true"
          className={`h-px flex-1 ${rtl ? "oc-rule-rtl" : "oc-rule"}`}
        />
        {count !== undefined && count > 0 && (
          <span
            dir="ltr"
            className="oc-chip shrink-0 rounded-full px-3 py-1 text-nano font-black tabular-nums"
          >
            {count.toLocaleString(locale)}
          </span>
        )}
      </div>

      <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-heading text-[clamp(1.9rem,1.25rem+2.2vw,3.1rem)] leading-[1.12] font-black tracking-[-0.02em] text-white">
            {title}
          </h2>
          {lede && (
            <p className="mt-3.5 text-lede leading-body text-neutral-300/70">{lede}</p>
          )}
        </div>
        {cta && <ArchiveLink href={cta.href} label={cta.label} lang={lang} />}
      </div>
    </div>
  );
}

/** The link that closes a band and opens the full index behind it. */
export function ArchiveLink({
  href,
  label,
  lang,
}: {
  href: string;
  label: string;
  lang: Language;
}) {
  const rtl = lang !== "en";

  return (
    <Link
      href={href}
      className="group/cta inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[rgb(var(--accent-gold-rgb)/0.3)] bg-[rgb(var(--accent-gold-rgb)/0.06)] px-5 py-2.5 text-caption font-bold text-accent-gold-bright outline-none transition-colors duration-500 ease-cine hover:border-[rgb(var(--accent-gold-rgb)/0.7)] hover:bg-[rgb(var(--accent-gold-rgb)/0.14)] focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      {label}
      <ArrowIcon
        direction={rtl ? "left" : "right"}
        className={`h-3.5 w-3.5 transition-transform duration-500 ease-cine ${
          rtl ? "group-hover/cta:-translate-x-1" : "group-hover/cta:translate-x-1"
        }`}
      />
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/* Showcase — the opening                                                      */
/* -------------------------------------------------------------------------- */

/**
 * The legends the page opens on — a lead panel with up to four more beside it.
 *
 * It replaces a single full-width stage, and the reason is editorial rather
 * than decorative. A dozen of the ocean legends are editor-featured and any of
 * them could carry the page; opening on exactly one made the archive look like
 * it had a single headline act and a long tail behind it. A composition says
 * the true thing instead: there is a lead item *and* there is depth.
 *
 * The arrangement is three separate layouts, written out in full in
 * `.oc-showcase` rather than derived from column arithmetic — two up on a
 * phone, a lead plus two on a tablet, a lead plus four on a wide screen. The
 * fourth and fifth panels are hidden with CSS rather than dropped from the
 * markup, so the set of links on the page is identical at every width and a
 * crawler on a phone-sized viewport sees all of them.
 */
export function Showcase({
  items,
  lang,
}: {
  /** Featured-first, as `readOceanLegends` already ordered them. */
  items: ShelfCardData[];
  lang: Language;
}) {
  const t = getStrings(lang).ocean;
  const [lead, ...rest] = items;
  if (!lead) return null;

  const AREAS = ["oc-sec-b", "oc-sec-c", "oc-sec-d", "oc-sec-e"] as const;

  return (
    <section className="relative isolate overflow-hidden pt-24 pb-10 md:pt-28 md:pb-14">
      {/* The light this whole band sits in. Separate from the page field so
          the opening can be brighter than everything below it without
          lightening the rest of the archive. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(85%_60%_at_50%_-10%,rgba(122,208,235,0.16)_0%,transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="ocean-caustics pointer-events-none absolute inset-0 -z-20 opacity-40"
      />

      <div className="page-container relative">
        <div className="mb-7 flex flex-wrap items-center gap-4 md:mb-9">
          <Eyebrow label={t.archive.featuredEyebrow} size="lg" />
          <span aria-hidden="true" className="oc-rule h-px flex-1 rtl:hidden" />
          <span aria-hidden="true" className="oc-rule-rtl hidden h-px flex-1 rtl:block" />
        </div>

        <div className="oc-showcase md:h-[clamp(26rem,64svh,42rem)]">
          <ShowcasePanel
            item={lead}
            lang={lang}
            area="oc-lead"
            size="lead"
            /* The page's LCP element. `priority` preloads it, and the quality
               is the config's high step rather than its low one: a
               full-viewport image at quality 30 falls below the bits-per-pixel
               floor Chrome uses to decide what counts as a real LCP candidate,
               so the browser skipped it and timed a lazily-loaded card further
               down the page instead — which is both a worse number and a worse
               experience than the one it was measuring. */
            priority
          />

          {rest.slice(0, 4).map((item, index) => (
            <ShowcasePanel
              key={item.id}
              item={item}
              lang={lang}
              area={AREAS[index]}
              size="secondary"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * One panel of the showcase.
 *
 * `size` changes the type scale and how much copy survives, not the
 * structure — a secondary panel is the same object seen smaller, which is what
 * lets the five of them read as one composition rather than as a big card next
 * to some small unrelated ones.
 */
function ShowcasePanel({
  item,
  lang,
  area,
  size,
  priority = false,
}: {
  item: ShelfCardData;
  lang: Language;
  area: string;
  size: "lead" | "secondary";
  priority?: boolean;
}) {
  const t = getStrings(lang).ocean;
  const isLead = size === "lead";
  const image = isLead ? item.backdrop || item.image : item.image;

  return (
    <Link
      href={item.href}
      className={`oc-frame group/panel relative block overflow-hidden rounded-[24px] p-1.5 outline-none hover:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background ${area} ${
        isLead ? "aspect-[4/5] sm:aspect-[16/11] md:aspect-auto md:h-full" : "aspect-[4/5] md:aspect-auto md:h-full"
      }`}
    >
      <span aria-hidden="true" className="oc-corner absolute inset-0 z-10" />

      <span className="relative block h-full w-full overflow-hidden rounded-[19px] bg-white/[0.02]">
        {image ? (
          <Image
            src={image}
            unoptimized={needsUnoptimized(image)}
            alt={item.title}
            fill
            priority={priority}
            loading={priority ? undefined : "lazy"}
            quality={priority ? 75 : undefined}
            sizes={
              isLead
                ? "(min-width: 80rem) 58vw, (min-width: 48rem) 62vw, 100vw"
                : "(min-width: 80rem) 20vw, (min-width: 48rem) 30vw, 48vw"
            }
            className="object-cover transition-transform duration-[1800ms] ease-cine group-hover/panel:scale-[1.06]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--oc-cyan)/0.18)] to-transparent"
          />
        )}

        <span className="oc-plate pointer-events-none absolute inset-x-0 bottom-0 block p-4 pt-20 md:p-5 md:pt-24">
          {item.kicker && (
            <span
              className={`mb-2 block truncate font-bold tracking-[0.18em] text-[rgb(var(--oc-cyan))] uppercase ${
                isLead ? "text-nano md:text-micro" : "text-nano"
              }`}
            >
              {item.kicker}
            </span>
          )}

          <span
            className={`block font-heading font-black text-white [text-shadow:0_2px_22px_rgba(0,0,0,0.95)] ${
              isLead
                ? "text-[clamp(1.35rem,0.9rem+1.9vw,2.6rem)] leading-[1.1]"
                : "line-clamp-2 text-[0.98rem] leading-[1.24] md:text-[1.08rem]"
            }`}
          >
            {item.title}
          </span>

          {/* Only the lead carries a summary: at the secondary size a third
              line of copy is unreadable over artwork and only crowds out the
              title it is meant to support. */}
          {isLead && item.subtitle && (
            <span className="mt-3 hidden max-w-xl text-caption leading-relaxed text-neutral-300/80 sm:line-clamp-2 sm:block">
              {item.subtitle}
            </span>
          )}

          {isLead && (
            <span className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-[rgb(var(--accent-gold-rgb)/0.45)] bg-[rgb(var(--accent-gold-rgb)/0.12)] px-5 py-2 text-nano font-black tracking-[0.14em] text-accent-gold-bright uppercase transition-colors duration-500 ease-cine group-hover/panel:border-[rgb(var(--accent-gold-rgb)/0.85)] group-hover/panel:bg-[rgb(var(--accent-gold-rgb)/0.2)]">
              {t.archive.openStage}
            </span>
          )}
        </span>
      </span>
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/* Plate — the large rail card                                                 */
/* -------------------------------------------------------------------------- */

/**
 * A legend as a matted portrait print, sized to be looked at rather than
 * scanned: 300px on a phone and up to 400px on a wide screen, against the
 * 210px the old grid used. Six of these fill a desktop row; the point is that
 * only three of them do, and the seventh is a scroll away.
 */
export function Plate({
  item,
  index,
  lang,
}: {
  item: ShelfCardData;
  index: number;
  lang: Language;
}) {
  const t = getStrings(lang).ocean;

  return (
    <Link
      href={item.href}
      className="oc-frame group/plate relative block w-[var(--oc-card)] shrink-0 overflow-hidden rounded-[26px] p-1.5 outline-none hover:-translate-y-2 focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <span aria-hidden="true" className="oc-corner absolute inset-0 z-10" />

      <span className="relative block aspect-[2/3] overflow-hidden rounded-[21px] bg-white/[0.02]">
        {item.image ? (
          <Image
            src={item.image}
            unoptimized={needsUnoptimized(item.image)}
            alt={item.title}
            fill
            loading="lazy"
            sizes="(min-width: 96rem) 344px, (min-width: 64rem) 316px, (min-width: 40rem) 286px, 78vw"
            className="object-cover transition-transform duration-[1600ms] ease-cine group-hover/plate:scale-[1.07]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--oc-cyan)/0.16)] to-transparent"
          />
        )}

        <span className="oc-plate pointer-events-none absolute inset-x-0 bottom-0 block p-5 pt-16">
          <span className="mb-2.5 flex items-center gap-2.5">
            <span dir="ltr" className="oc-num font-heading text-[1.6rem] leading-none font-black">
              {ordinal(index)}
            </span>
            {item.kicker && (
              <span className="truncate text-nano font-bold tracking-[0.18em] text-[rgb(var(--oc-cyan))] uppercase">
                {item.kicker}
              </span>
            )}
          </span>

          <span className="block font-heading text-[1.3rem] leading-[1.22] font-black text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.95)]">
            {item.title}
          </span>

          {item.subtitle && (
            <span className="mt-2 line-clamp-2 block text-caption leading-snug text-neutral-300/70">
              {item.subtitle}
            </span>
          )}

          <span className="mt-4 flex items-center gap-2 text-nano font-black tracking-[0.14em] text-accent-gold uppercase opacity-0 transition-opacity duration-500 ease-cine group-hover/plate:opacity-100">
            {t.archive.open}
          </span>
        </span>
      </span>
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/* Tile — the mosaic cell                                                      */
/* -------------------------------------------------------------------------- */

/**
 * A legend that takes whatever shape the mosaic hands it.
 *
 * It carries no aspect ratio of its own — the grid decides, via the nth-child
 * spans in `.oc-mosaic` — so the same component renders as a wide landscape
 * plate, a tall portrait or a small square depending only on where it lands.
 * That is what stops the wall below the rail from being another uniform grid,
 * and it needs no per-item data and no layout logic in the page.
 */
export function Tile({
  item,
  index,
  staggerIndex = 0,
}: {
  item: ShelfCardData;
  /** Position in the whole archive — what the editorial numeral prints. */
  index: number;
  /** Position within this band, driving the entrance delay. */
  staggerIndex?: number;
}) {
  return (
    <Link
      href={item.href}
      style={{ "--i": staggerIndex } as CSSProperties}
      /*
       * `flex` on the frame and `flex-1` on the artwork, rather than `block`
       * and `h-full`. A percentage height has to resolve against a definite
       * parent height, and this card's height comes from a grid row span it
       * never declares itself — so `h-full` would be relying on the stretched
       * track being treated as definite. Flex sizing has no such dependency:
       * the artwork fills whatever cell the mosaic hands the card, at every
       * one of the three span shapes.
       */
      className="oc-stagger oc-frame group/tile relative flex overflow-hidden rounded-[22px] p-1.5 outline-none hover:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <span aria-hidden="true" className="oc-corner absolute inset-0 z-10" />

      <span className="relative block min-w-0 flex-1 overflow-hidden rounded-[17px] bg-white/[0.02]">
        {item.image ? (
          <Image
            src={item.image}
            unoptimized={needsUnoptimized(item.image)}
            alt={item.title}
            fill
            loading="lazy"
            /* A mosaic cell is between a quarter and two thirds of the column
               at desktop and half of it on a phone — the spread the spans in
               `.oc-mosaic` produce. */
            sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 50vw"
            className="object-cover transition-transform duration-[1600ms] ease-cine group-hover/tile:scale-[1.06]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--oc-cyan)/0.14)] to-transparent"
          />
        )}

        <span className="oc-plate pointer-events-none absolute inset-x-0 bottom-0 block p-4 pt-14">
          <span dir="ltr" className="oc-num mb-1.5 block font-heading text-[1.1rem] leading-none font-black">
            {ordinal(index)}
          </span>
          <span className="line-clamp-2 block font-heading text-[1.05rem] leading-[1.25] font-black text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.95)]">
            {item.title}
          </span>
        </span>
      </span>
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/* Specimen — a species                                                        */
/* -------------------------------------------------------------------------- */

/**
 * A species file, drawn as a lit round aperture with its name and IUCN code
 * beneath.
 *
 * Round is doing real work here. A rail of rectangles under a rail of
 * rectangles reads as one grid that has lost its alignment; a row of
 * apertures reads immediately as a different kind of object, which lets the
 * page put legends and species next to each other without either one
 * pretending to be the other.
 */
export function Specimen({ species, lang }: { species: OceanSpecies; lang: Language }) {
  const href = animalPath(lang, species.slug);

  return (
    <Link
      href={href}
      aria-label={species.name}
      className="group/spec flex w-[136px] shrink-0 flex-col items-center text-center outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:w-[156px] lg:w-[172px]"
    >
      <span className="oc-aperture relative block aspect-square w-full overflow-hidden">
        {species.image ? (
          <Image
            src={species.image}
            unoptimized={needsUnoptimized(species.image)}
            alt=""
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 172px, (min-width: 640px) 156px, 136px"
            className="rounded-full object-cover transition-transform duration-[1400ms] ease-cine group-hover/spec:scale-[1.1]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-gradient-to-br from-[rgb(var(--oc-cyan)/0.2)] to-transparent"
          />
        )}

        {species.status && (
          <span
            dir="ltr"
            className="oc-chip-cool absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full px-2 py-0.5 text-nano font-black"
          >
            {species.status}
          </span>
        )}
      </span>

      <span className="mt-3.5 block font-heading text-[0.95rem] leading-tight font-bold text-white transition-colors duration-500 group-hover/spec:text-[rgb(var(--oc-cyan))]">
        {species.name}
      </span>
      {species.scientificName && (
        <span dir="ltr" className="mt-1 block truncate text-nano italic text-neutral-500">
          {species.scientificName}
        </span>
      )}
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/* Writing — four kinds, four cards                                            */
/* -------------------------------------------------------------------------- */

/**
 * These four all render a `blog_articles` row, and they used to be one
 * component. That was the single biggest thing wrong with the first version
 * of this page: four consecutive bands drew the identical landscape card, so
 * scrolling past them read as one long section repeating itself. The card is
 * what tells a reader what kind of thing they are looking at, and when it does
 * not change, nothing does.
 *
 * Each one is now built around whatever matters most in its material — the
 * date for an event, the text for an article, the name for an extinction, the
 * risk grade for an endangered species — and each is a different proportion,
 * so the bands are distinguishable from across the page.
 */

/** The parts of a date, in the reader's own calendar and numerals. */
function dateParts(iso: string | null, locale: string) {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return {
    day: new Intl.DateTimeFormat(locale, { day: "numeric" }).format(date),
    month: new Intl.DateTimeFormat(locale, { month: "short" }).format(date),
    year: new Intl.DateTimeFormat(locale, { year: "numeric" }).format(date),
  };
}

/**
 * An event, as a dated dossier.
 *
 * The date is the card. An event with no date is just an article, so it is set
 * as a stamp on the leading edge of the artwork at a size nothing else
 * competes with. Events whose row carries no `event_start_date` fall back to
 * the publication date rather than rendering an empty plate.
 */
export function EventCard({ post, lang }: { post: PostSummary; lang: Language }) {
  const locale = lang === "en" ? "en-US" : "ar-EG";
  const href = postPath(lang, post.content_kind, post.slug);
  const image = post.media?.public_url ?? null;
  const when = dateParts(post.event_start_date ?? post.published_at, locale);

  return (
    <article className="oc-frame group/ev relative flex w-[var(--oc-card-wide)] shrink-0 flex-col overflow-hidden rounded-[22px] p-1.5 hover:-translate-y-1.5">
      <span aria-hidden="true" className="oc-corner absolute inset-0 z-10" />

      <Link
        href={href}
        aria-label={post.title}
        className="relative block aspect-[16/9] overflow-hidden rounded-[17px] bg-white/[0.02] outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-inset"
      >
        {image ? (
          <Image
            src={image}
            unoptimized={needsUnoptimized(image)}
            alt={post.featured_image_alt ?? post.title}
            fill
            loading="lazy"
            sizes="(min-width: 96rem) 440px, (min-width: 64rem) 404px, (min-width: 40rem) 360px, 86vw"
            className="object-cover transition-transform duration-[1400ms] ease-cine group-hover/ev:scale-[1.06]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--oc-cyan)/0.14)] to-transparent"
          />
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgb(var(--oc-ink))]/85 via-transparent to-transparent"
        />

        {post.event_location && (
          <span className="oc-chip-cool absolute end-3 top-3 max-w-[60%] truncate rounded-full px-3 py-1 text-nano font-bold">
            {post.event_location}
          </span>
        )}
      </Link>

      <div className="relative flex flex-1 gap-4 px-4 pt-4 pb-5">
        {when && (
          /* Pulled up over the artwork's foot so the stamp reads as fixed to
             the picture rather than as the first line of the caption. */
          <div className="oc-datestamp -mt-11 flex h-[74px] w-[66px] shrink-0 flex-col items-center justify-center rounded-[14px]">
            <span
              dir="ltr"
              className="font-heading text-[1.5rem] leading-none font-black text-white tabular-nums"
            >
              {when.day}
            </span>
            <span className="mt-1 text-nano font-bold tracking-[0.1em] text-accent-gold-bright uppercase">
              {when.month}
            </span>
            <span dir="ltr" className="mt-0.5 text-nano text-neutral-400 tabular-nums">
              {when.year}
            </span>
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h3 className="line-clamp-2 font-heading text-[1.05rem] leading-snug font-bold text-white transition-colors duration-500 group-hover/ev:text-[rgb(var(--oc-cyan))]">
            <Link href={href}>{post.title}</Link>
          </h3>
          <p className="line-clamp-2 text-caption leading-relaxed text-neutral-400">
            {post.excerpt}
          </p>
        </div>
      </div>
    </article>
  );
}

/**
 * An article, as a reading-list entry.
 *
 * The only wide-and-short card on the page: a square thumbnail with the text
 * beside it, the way a magazine sets a contents page. It is a different
 * proportion from every other card here rather than the same rectangle with
 * different contents, which is what makes the reading band recognisable
 * without a heading.
 */
export function StoryCard({ post, lang }: { post: PostSummary; lang: Language }) {
  const t = getStrings(lang).ocean;
  const href = postPath(lang, post.content_kind, post.slug);
  const image = post.media?.public_url ?? null;

  return (
    <article className="oc-frame group/st relative flex w-[var(--oc-card-wide)] shrink-0 items-stretch gap-4 overflow-hidden rounded-[20px] p-3 hover:-translate-y-1">
      <Link
        href={href}
        aria-label={post.title}
        className="relative block aspect-square w-[96px] shrink-0 overflow-hidden rounded-[14px] bg-white/[0.02] outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-inset sm:w-[112px]"
      >
        {image ? (
          <Image
            src={image}
            unoptimized={needsUnoptimized(image)}
            alt={post.featured_image_alt ?? post.title}
            fill
            loading="lazy"
            sizes="112px"
            className="object-cover transition-transform duration-[1400ms] ease-cine group-hover/st:scale-[1.09]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--oc-cyan)/0.16)] to-transparent"
          />
        )}
      </Link>

      {/* The gold-to-cyan spine that marks a reading entry. */}
      <span aria-hidden="true" className="oc-readmark w-px shrink-0 rounded-full opacity-70" />

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 py-0.5">
        <h3 className="line-clamp-2 font-heading text-[1.02rem] leading-snug font-bold text-white transition-colors duration-500 group-hover/st:text-[rgb(var(--oc-cyan))]">
          <Link href={href}>{post.title}</Link>
        </h3>
        <p className="line-clamp-2 text-caption leading-relaxed text-neutral-400">
          {post.excerpt}
        </p>
        <p className="mt-0.5 flex items-center gap-2 text-nano font-bold tracking-[0.12em] text-accent-gold/80 uppercase">
          {t.archive.read}
          {post.reading_minutes !== null && (
            <>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-neutral-600" />
              <span className="font-semibold tracking-normal text-neutral-500 normal-case">
                {t.readingMinutes(post.reading_minutes)}
              </span>
            </>
          )}
        </p>
      </div>
    </article>
  );
}

/**
 * An extinct species, as a memorial plate.
 *
 * The only card on the page with no colour in it and no artwork in front of
 * the type. The picture is drained and dropped behind the name, with a rule
 * above and below — it reads as a plaque, which is what it is. It carries no
 * reading time and no publication date, because neither is what anyone wants
 * to know about a species that is gone.
 */
export function MemorialCard({ post, lang }: { post: PostSummary; lang: Language }) {
  const t = getStrings(lang).ocean;
  const href = postPath(lang, post.content_kind, post.slug);
  const image = post.media?.public_url ?? null;

  return (
    <article className="oc-memorial group/mem relative flex min-h-[248px] flex-1 flex-col overflow-hidden rounded-[20px] transition-transform duration-700 ease-cine hover:-translate-y-1">
      {image && (
        <Image
          src={image}
          unoptimized={needsUnoptimized(image)}
          alt=""
          aria-hidden="true"
          fill
          loading="lazy"
          sizes="(min-width: 64rem) 25vw, (min-width: 40rem) 45vw, 90vw"
          className="-z-10 object-cover opacity-[0.22] grayscale transition-opacity duration-[1400ms] ease-cine group-hover/mem:opacity-[0.34]"
        />
      )}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[rgb(3,7,11)] via-[rgb(3,7,11)]/75 to-[rgb(3,7,11)]/45"
      />

      <div className="flex flex-1 flex-col items-center justify-center px-5 py-8 text-center">
        <span className="text-nano font-black tracking-[0.3em] text-neutral-500 uppercase">
          {t.archive.gone}
        </span>

        <span aria-hidden="true" className="oc-memorial-rule my-4 h-px w-16" />

        <h3 className="font-heading text-[1.12rem] leading-snug font-black text-white/90 transition-colors duration-500 group-hover/mem:text-white">
          <Link
            href={href}
            className="outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          >
            {/* Stretched so the whole plate is the target — a memorial with a
                small text link in the middle of it is a fussy thing to hit. */}
            <span aria-hidden="true" className="absolute inset-0" />
            {post.title}
          </Link>
        </h3>

        <span aria-hidden="true" className="oc-memorial-rule my-4 h-px w-16" />

        <p className="line-clamp-3 text-caption leading-relaxed text-neutral-400/90">
          {post.excerpt}
        </p>
      </div>
    </article>
  );
}

/**
 * The IUCN grades a living species can hold, least to most severe.
 *
 * `DD` and `NE` are deliberately absent: "we have not looked" is not a point
 * on a scale of risk, and putting it on one would be the page inventing a
 * fact. Those rows get the label and no gauge.
 */
const RISK_SCALE = ["LC", "NT", "VU", "EN", "CR", "EW", "EX"] as const;

/** The gauge's colour at a given severity — one ramp, so two cards compare. */
const RISK_TINT = [
  "110 189 132", // LC — green
  "168 196 110", // NT
  "214 190 96", // VU
  "222 152 74", // EN
  "222 104 84", // CR
  "200 76 92", // EW
  "168 64 96", // EX
] as const;

/**
 * An endangered species, as a status card.
 *
 * ------------------------------------------------------------------
 * Why the card does not depend on the grade
 * ------------------------------------------------------------------
 * The obvious design was to build this card around an IUCN gauge. It does
 * carry one — but the gauge is an enhancement, not the card's identity, and
 * that distinction was learned from the data.
 *
 * These are blog accounts, and the IUCN code lives on the species register, a
 * different table in a different project with no key between them. The grade
 * therefore has to be paired by name (see `statusForAccount`), and against the
 * live corpus that pairing succeeds for three of six English accounts and one
 * of six Arabic ones — not because the matcher is weak, but because most of
 * these species genuinely have no file in the register at all. The North
 * Atlantic right whale has an account and no species page.
 *
 * Building the card's whole look on a field that is absent most of the time
 * would have produced a band where one card was designed and five were blank.
 * Worse, the temptation to "fix" that by loosening the match is a temptation
 * to print a conservation status this site cannot stand behind.
 *
 * So the signature is the banded strip across the middle, which is always
 * there: it carries the written grade and the gauge when the pairing is
 * certain, and the section's own label when it is not. The card reads as the
 * same kind of object either way, and nothing on it is ever invented.
 */
export function StatusCard({
  post,
  status,
  lang,
}: {
  post: PostSummary;
  /** IUCN code from the matching species row, or null when none was certain. */
  status: string | null;
  lang: Language;
}) {
  const t = getStrings(lang).ocean;
  const href = postPath(lang, post.content_kind, post.slug);
  const image = post.media?.public_url ?? null;

  const level = status ? RISK_SCALE.indexOf(status as (typeof RISK_SCALE)[number]) : -1;
  const graded = level >= 0;
  const tint = graded ? RISK_TINT[level] : "122 208 235";
  const label =
    status && status in t.archive.iucn
      ? t.archive.iucn[status as keyof typeof t.archive.iucn]
      : t.abyss.endangeredHeading;

  return (
    <article
      className="oc-frame group/stat relative flex min-h-[300px] flex-1 flex-col overflow-hidden rounded-[20px] p-1.5 hover:-translate-y-1"
      style={{ "--oc-sev": tint } as CSSProperties}
    >
      <span aria-hidden="true" className="oc-corner absolute inset-0 z-10" />

      <Link
        href={href}
        aria-label={post.title}
        className="relative block aspect-[16/10] overflow-hidden rounded-[15px] bg-white/[0.02] outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-inset"
      >
        {image ? (
          <Image
            src={image}
            unoptimized={needsUnoptimized(image)}
            alt={post.featured_image_alt ?? post.title}
            fill
            loading="lazy"
            sizes="(min-width: 64rem) 26vw, (min-width: 40rem) 45vw, 90vw"
            className="object-cover transition-transform duration-[1400ms] ease-cine group-hover/stat:scale-[1.06]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--oc-cyan)/0.14)] to-transparent"
          />
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgb(var(--oc-ink))]/85 to-transparent"
        />
      </Link>

      {/* The banded strip — this card's signature, present on every one of
          them whether or not a grade was found. */}
      <div className="relative -mt-5 mx-2.5 rounded-[12px] border border-[rgb(var(--oc-sev)/0.45)] bg-[rgb(4,12,19)] px-3.5 py-2.5 shadow-[0_10px_28px_-16px_rgba(0,0,0,0.95)]">
        <p
          className="text-nano font-black tracking-[0.16em] uppercase"
          style={{ color: `rgb(${tint})` }}
        >
          {label}
        </p>

        {graded && (
          <div
            className="oc-gauge-track mt-2"
            role="img"
            aria-label={`${t.archive.riskLabel}: ${label}`}
          >
            {RISK_SCALE.map((grade, i) => (
              <span
                key={grade}
                className="oc-gauge-seg"
                data-lit={i <= level ? "true" : "false"}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2.5 px-4 pt-3.5 pb-5">
        <h3 className="line-clamp-2 font-heading text-[1.02rem] leading-snug font-bold text-white transition-colors duration-500 group-hover/stat:text-[rgb(var(--oc-cyan))]">
          <Link href={href}>{post.title}</Link>
        </h3>
        <p className="line-clamp-3 text-caption leading-relaxed text-neutral-400">
          {post.excerpt}
        </p>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* Duel — a comparison                                                         */
/* -------------------------------------------------------------------------- */

/**
 * Two animals facing each other across a lit seam.
 *
 * The split is the whole point: a comparison rendered behind one featured
 * image is indistinguishable from an article card until the title is read.
 * Two portraits and a rule between them say it before any text is.
 */
export function Duel({ duel, lang }: { duel: OceanDuel; lang: Language }) {
  const t = getStrings(lang).ocean;
  const href = comparePath(lang, duel.slug);

  return (
    <article className="oc-frame group/duel relative flex w-[var(--oc-card-wide)] shrink-0 flex-col overflow-hidden rounded-[22px] p-1.5 hover:-translate-y-1.5">
      <span aria-hidden="true" className="oc-corner absolute inset-0 z-10" />

      <Link
        href={href}
        aria-label={duel.title}
        className="relative block aspect-[16/10] overflow-hidden rounded-[17px] bg-white/[0.02] outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-inset"
      >
        <span aria-hidden="true" className="absolute inset-0 grid grid-cols-2">
          {[duel.left, duel.right].map((side, i) => (
            <span key={i} className="relative block overflow-hidden">
              {side?.image ? (
                <Image
                  src={side.image}
                  unoptimized={needsUnoptimized(side.image)}
                  alt=""
                  fill
                  loading="lazy"
                  sizes="(min-width: 96rem) 220px, (min-width: 64rem) 202px, (min-width: 40rem) 180px, 43vw"
                  className="object-cover transition-transform duration-[1400ms] ease-cine group-hover/duel:scale-[1.07]"
                />
              ) : (
                <span className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--oc-cyan)/0.14)] to-transparent" />
              )}
            </span>
          ))}
        </span>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[rgb(var(--oc-cyan)/0.6)] shadow-[0_0_18px_3px_rgb(var(--oc-cyan)/0.45)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgb(var(--oc-ink))]/80 via-transparent to-[rgb(var(--oc-ink))]/25"
        />

        {duel.left && duel.right && (
          <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 text-nano font-bold text-white/90">
            <span className="truncate [text-shadow:0_1px_10px_rgba(0,0,0,0.95)]">
              {duel.left.name}
            </span>
            <span className="oc-chip shrink-0 rounded-full px-2.5 py-0.5 tracking-[0.12em] uppercase">
              {t.duels.versus}
            </span>
            <span className="truncate text-end [text-shadow:0_1px_10px_rgba(0,0,0,0.95)]">
              {duel.right.name}
            </span>
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2.5 px-4 pt-4 pb-5">
        <h3 className="font-heading text-[1.1rem] leading-snug font-bold text-white transition-colors duration-500 group-hover/duel:text-[rgb(var(--oc-cyan))]">
          <Link href={href}>{duel.title}</Link>
        </h3>
        <p className="line-clamp-3 text-caption leading-relaxed text-neutral-400">
          {duel.summary}
        </p>
      </div>
    </article>
  );
}
