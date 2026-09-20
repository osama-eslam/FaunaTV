import Image from "next/image";
import Link from "@/components/ui/Link";
import { ArrowIcon } from "@/components/ui/Icon";
import { needsUnoptimized } from "@/lib/imageSource";
import { getStrings } from "@/lib/i18n/strings";
import type { Language } from "@/lib/i18n/language";
import type { ShelfCardData } from "@/lib/cardProjection";
import type { OceanDuel, OceanSpecies, OceanWorldDoorway } from "@/lib/ocean/content";
import { postPath, type PostSummary } from "@/app/[lang]/blog/lib/blog";
/*
 * The knowledge section's own path builders, rather than a local
 * `lang === "en" ? "/en" : ""` in each card. They already encode the rule that
 * Arabic serves unprefixed and English under /en, and a second copy of that
 * rule here is exactly how one of these cards would end up still linking into
 * the Arabic tree the day the rule changes.
 */
import { animalPath, comparePath } from "@/app/[lang]/blog/lib/knowledge";

/**
 * Every card the ocean section draws.
 *
 * ------------------------------------------------------------------
 * Why these are Server Components rather than the site's existing cards
 * ------------------------------------------------------------------
 * The archive already has a poster card — components/ui/PosterCard.tsx — and
 * reusing it would have been the shorter path. It is not used here, on
 * purpose. PosterCard is a Client Component that subscribes to the ambient
 * backdrop context, and that context lives in a module which imports
 * framer-motion; importing the card therefore pulls an animation library into
 * the bundle of every page that renders one. It also runs a pointer-tracking
 * 3D tilt with a per-frame style write on each card.
 *
 * On a page that renders sixty-odd cards in a single scroll — and whose
 * explicit brief is to stay fast on a weak phone — that is the wrong trade.
 * Everything below is static HTML with CSS hover states, so the entire ocean
 * section ships **zero** card JavaScript, and the hover choreography is handled
 * by the compositor instead of by React.
 *
 * The archive's card is still the right card everywhere the ambient backdrop
 * is actually mounted. This is a different room with a different budget, not a
 * fork of the design.
 *
 * ------------------------------------------------------------------
 * `sizes` is not decorative
 * ------------------------------------------------------------------
 * Each card below declares the width it is actually drawn at, per breakpoint.
 * The site serves images through a custom loader (lib/imageLoader.ts) that
 * resizes at Supabase, so an accurate `sizes` is the difference between a
 * phone downloading a 320px file and a 1080px one for the same slot. It is the
 * single largest lever on this page's LCP and transfer size.
 */

/* -------------------------------------------------------------------------- */
/* The way onward from a band                                                  */
/* -------------------------------------------------------------------------- */

/**
 * The link that closes a band and opens the full section behind it.
 *
 * Every band on this page is a doorway into an index that already exists and
 * is already paginated — /animals, /compare, /events, /blog. Saying so
 * explicitly is what keeps the section from reading as a dead end, and it is
 * also what makes the page worth crawling: a hub that links onward to seven
 * indexes is an asset, one that swallows them is a duplicate.
 */
export function OceanLink({
  href,
  label,
  lang,
}: {
  href: string;
  label: string;
  /**
   * Decides which way "onward" points. Taken as a prop rather than handled
   * with an `rtl:` variant because the arrow has to rotate *and* its hover
   * nudge has to change sign, and two transforms that must agree are clearer
   * chosen once here than composed from two conditional utility classes.
   */
  lang: Language;
}) {
  const rtl = lang !== "en";

  return (
    <Link
      href={href}
      className="group/cta inline-flex items-center gap-2.5 rounded-full border border-[rgb(var(--ocean-tint)/0.3)] bg-[rgb(var(--ocean-tint)/0.08)] px-5 py-2.5 text-caption font-bold text-[rgb(var(--ocean-glow))] outline-none transition-colors duration-500 ease-cine hover:border-[rgb(var(--ocean-glow)/0.6)] hover:bg-[rgb(var(--ocean-tint)/0.16)] focus-visible:ring-2 focus-visible:ring-[rgb(var(--ocean-glow)/0.7)] focus-visible:ring-offset-4 focus-visible:ring-offset-background"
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
/* Legends                                                                     */
/* -------------------------------------------------------------------------- */

/**
 * One ocean legend, as a portrait plate.
 *
 * 2:3 rather than the archive's 16:9 because these are posters — the artwork
 * is shot and cropped as a standing frame, and a wide crop of one loses the
 * subject. The caption sits on the artwork behind a gradient rather than in a
 * panel below it, so a rail of these reads as a row of film plates.
 */
export function LegendTile({ item }: { item: ShelfCardData }) {
  return (
    <Link
      href={item.href}
      className="ocean-card group/tile relative block w-[68vw] max-w-[300px] shrink-0 overflow-hidden rounded-[20px] outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--ocean-glow)/0.75)] focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:w-[248px] lg:w-[268px] hover:-translate-y-1.5"
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-[19px]">
        {item.image ? (
          <Image
            src={item.image}
            unoptimized={needsUnoptimized(item.image)}
            alt={item.title}
            fill
            /*
             * Lazy without exception, including the first plate in the rail.
             * Marking it `priority` looked right — it is the largest artwork
             * below the hero — but the hero's backdrop is taken from the first
             * featured ocean legend, which is usually this same row. The two
             * preloads then requested the identical photograph at two
             * different qualities before first paint, so the page downloaded
             * its largest image twice and the second copy competed with the
             * LCP it was meant to help. The rail begins below an 86svh hero
             * and is never the LCP element anyway.
             */
            loading="lazy"
            sizes="(min-width: 1024px) 268px, (min-width: 640px) 248px, 68vw"
            className="object-cover transition-transform duration-[1400ms] ease-cine group-hover/tile:scale-[1.06]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--ocean-tint)/0.2)] to-transparent"
          />
        )}

        {/* Grounds the caption. Two stops rather than one so the title sits on
            solid tone while the artwork above it stays readable. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgb(2,10,16)] via-[rgb(2,10,16)]/35 via-45% to-transparent"
        />

        <div className="absolute inset-x-0 bottom-0 p-4">
          {item.kicker && (
            <p className="mb-1.5 truncate text-nano font-bold tracking-[0.2em] text-[rgb(var(--ocean-glow))] uppercase">
              {item.kicker}
            </p>
          )}
          <h3 className="font-heading text-[1.15rem] leading-[1.25] font-black text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.9)]">
            {item.title}
          </h3>
          {item.subtitle && (
            <p className="mt-1.5 line-clamp-2 text-caption leading-snug text-neutral-300/75">
              {item.subtitle}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/* Worlds                                                                      */
/* -------------------------------------------------------------------------- */

/** A named marine world, as a wide doorway rather than a card in a grid. */
export function WorldDoorway({
  world,
  lang,
}: {
  world: OceanWorldDoorway;
  lang: Language;
}) {
  const t = getStrings(lang).ocean;

  return (
    <Link
      href={`/world/${encodeURIComponent(world.id)}`}
      className="ocean-card group/door relative block overflow-hidden rounded-[22px] outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--ocean-glow)/0.75)] focus-visible:ring-offset-4 focus-visible:ring-offset-background hover:-translate-y-1.5"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[21px] sm:aspect-[16/9]">
        {world.cover ? (
          <Image
            src={world.cover}
            unoptimized={needsUnoptimized(world.cover)}
            alt=""
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover opacity-75 transition-[transform,opacity] duration-[1400ms] ease-cine group-hover/door:scale-[1.05] group-hover/door:opacity-95"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--ocean-tint)/0.22)] to-transparent"
          />
        )}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgb(2,10,16)] via-[rgb(2,10,16)]/45 to-[rgb(2,10,16)]/10"
        />

        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="font-heading text-[1.35rem] leading-tight font-black text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.9)]">
            {world.title}
          </h3>
          <p className="mt-1.5 text-caption font-semibold text-[rgb(var(--ocean-glow))]">
            <span dir="ltr">{world.legendCount}</span> {t.worlds.countSuffix}
          </p>
        </div>
      </div>
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/* Species                                                                     */
/* -------------------------------------------------------------------------- */

/**
 * One species file.
 *
 * The IUCN code sits on the artwork as a gauge rather than as prose, because
 * across thirty-nine cards it is the one field a reader actually scans for —
 * and on this page the abyss band later depends on the reader having noticed
 * that "CR" and "LC" are not the same animal's story.
 */
export function SpeciesCard({ species, lang }: { species: OceanSpecies; lang: Language }) {
  const t = getStrings(lang).ocean;
  const href = animalPath(lang, species.slug);

  return (
    <article className="ocean-card group/sp relative flex flex-col overflow-hidden rounded-[18px] hover:-translate-y-1">
      {/* Labelled explicitly rather than relying on the image's alt text: a
          species whose profile has no artwork yet renders this link with
          nothing but decorative spans inside it, and an unlabelled link is
          announced as its bare URL. */}
      <Link
        href={href}
        aria-label={species.name}
        className="relative block aspect-[4/3] overflow-hidden rounded-t-[17px] outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--ocean-glow)/0.75)] focus-visible:ring-inset"
      >
        {species.image ? (
          <Image
            src={species.image}
            unoptimized={needsUnoptimized(species.image)}
            alt={species.imageAlt ?? species.name}
            fill
            loading="lazy"
            sizes="(min-width: 1280px) 20vw, (min-width: 768px) 30vw, (min-width: 480px) 45vw, 88vw"
            className="object-cover transition-transform duration-[1200ms] ease-cine group-hover/sp:scale-[1.07]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--ocean-tint)/0.18)] to-transparent"
          />
        )}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 to-transparent"
        />

        {species.status && (
          <span
            className="ocean-gauge absolute end-2.5 top-2.5 rounded-full px-2.5 py-1 text-nano font-black tracking-[0.1em]"
            title={t.species.statusAria}
          >
            <span dir="ltr">{species.status}</span>
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="font-heading text-[1.05rem] leading-tight font-bold text-white transition-colors duration-300 group-hover/sp:text-[rgb(var(--ocean-glow))]">
          <Link href={href}>{species.name}</Link>
        </h3>
        {species.scientificName && (
          <p dir="ltr" className="truncate text-nano italic text-neutral-500 rtl:text-right">
            {species.scientificName}
          </p>
        )}
        <p className="line-clamp-2 text-caption leading-relaxed text-neutral-400">
          {species.summary}
        </p>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* Comparisons                                                                 */
/* -------------------------------------------------------------------------- */

/**
 * One comparison, drawn as the two animals facing each other across a seam.
 *
 * The split is the whole point: a comparison rendered as a single featured
 * image is indistinguishable from an article card, and the reader has to read
 * the title to learn it is a pairing. Two portraits and a rule between them
 * say it before any text is read.
 */
export function DuelCard({ duel, lang }: { duel: OceanDuel; lang: Language }) {
  const t = getStrings(lang).ocean;
  const href = comparePath(lang, duel.slug);

  return (
    <article className="ocean-card group/duel relative flex flex-col overflow-hidden rounded-[18px] hover:-translate-y-1">
      <Link
        href={href}
        aria-label={duel.title}
        className="relative block aspect-[16/9] overflow-hidden rounded-t-[17px] outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--ocean-glow)/0.75)] focus-visible:ring-inset"
      >
        <span aria-hidden="true" className="absolute inset-0 grid grid-cols-2">
          {[duel.left, duel.right].map((side, index) => (
            <span key={index} className="relative block overflow-hidden">
              {side?.image ? (
                <Image
                  src={side.image}
                  unoptimized={needsUnoptimized(side.image)}
                  alt=""
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 25vw, 45vw"
                  className="object-cover transition-transform duration-[1200ms] ease-cine group-hover/duel:scale-[1.07]"
                />
              ) : (
                <span className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--ocean-tint)/0.16)] to-transparent" />
              )}
            </span>
          ))}
        </span>

        {/* The seam, and the lit gap the two sides meet across. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[rgb(var(--ocean-glow)/0.55)] shadow-[0_0_14px_2px_rgb(var(--ocean-glow)/0.4)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25"
        />

        {duel.left && duel.right && (
          <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 text-nano font-bold text-white/90">
            <span className="truncate [text-shadow:0_1px_10px_rgba(0,0,0,0.9)]">
              {duel.left.name}
            </span>
            <span className="ocean-gauge shrink-0 rounded-full px-2 py-0.5 tracking-[0.1em] uppercase">
              {t.duels.versus}
            </span>
            <span className="truncate text-end [text-shadow:0_1px_10px_rgba(0,0,0,0.9)]">
              {duel.right.name}
            </span>
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="font-heading text-[1.05rem] leading-tight font-bold text-white transition-colors duration-300 group-hover/duel:text-[rgb(var(--ocean-glow))]">
          <Link href={href}>{duel.title}</Link>
        </h3>
        <p className="line-clamp-2 text-caption leading-relaxed text-neutral-400">{duel.summary}</p>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* Articles, events, extinct, endangered                                       */
/* -------------------------------------------------------------------------- */

/**
 * One blog row, whatever kind it is.
 *
 * The path comes from `postPath`, never from `articlePath`: an event and an
 * extinct-species account live in the same table as an article but not at the
 * same URL, and building /blog/<slug> for one of them is a 404 that only shows
 * up in production.
 *
 * `tone` changes the emphasis, not the structure — the abyss band renders the
 * same card with its date suppressed and its rim dimmed, because down there
 * the publication date of an obituary is the least interesting thing about it.
 */
export function DispatchCard({
  post,
  lang,
  tone = "default",
}: {
  post: PostSummary;
  lang: Language;
  tone?: "default" | "abyss";
}) {
  const t = getStrings(lang).ocean;
  const href = postPath(lang, post.content_kind, post.slug);
  const image = post.media?.public_url ?? null;

  return (
    <article
      className={`ocean-card group/post relative flex flex-col overflow-hidden rounded-[18px] hover:-translate-y-1 ${
        tone === "abyss" ? "bg-black/40" : ""
      }`}
    >
      <Link
        href={href}
        aria-label={post.title}
        className="relative block aspect-[16/9] overflow-hidden rounded-t-[17px] outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--ocean-glow)/0.75)] focus-visible:ring-inset"
      >
        {image ? (
          <Image
            src={image}
            unoptimized={needsUnoptimized(image)}
            alt={post.featured_image_alt ?? post.title}
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 88vw"
            className={`object-cover transition-transform duration-[1200ms] ease-cine group-hover/post:scale-[1.06] ${
              tone === "abyss" ? "opacity-60 saturate-[0.55]" : ""
            }`}
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--ocean-tint)/0.16)] to-transparent"
          />
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
        />

        {post.event_location && (
          <span className="ocean-gauge absolute start-2.5 top-2.5 max-w-[75%] truncate rounded-full px-2.5 py-1 text-nano font-bold">
            {post.event_location}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-heading text-[1.05rem] leading-snug font-bold text-white transition-colors duration-300 group-hover/post:text-[rgb(var(--ocean-glow))]">
          <Link href={href}>{post.title}</Link>
        </h3>
        <p className="line-clamp-2 text-caption leading-relaxed text-neutral-400">{post.excerpt}</p>

        {tone === "default" && post.reading_minutes !== null && (
          <p className="mt-auto pt-1 text-nano font-semibold tracking-[0.1em] text-neutral-500">
            {t.readingMinutes(post.reading_minutes)}
          </p>
        )}
      </div>
    </article>
  );
}
