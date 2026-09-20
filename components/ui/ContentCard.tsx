import Image from "next/image";
import Link from "@/components/ui/Link";

/**
 * The card shell shared by every knowledge listing — articles, animals,
 * comparisons, events, extinct and endangered accounts.
 *
 * The three card components each carried the same shell string
 * (`group flex flex-col overflow-hidden rounded-2xl border border-white/8
 * bg-surface transition-colors duration-500 hover:border-accent-gold/35`),
 * the same media-zoom string, the same empty-media gradient and the same
 * title treatment. Three copies meant three places to tune, and they had
 * already diverged in their body padding and clamp counts.
 *
 * The consolidation is also where the card's hover gained a real
 * choreography. It previously only changed border colour — a 500ms colour
 * fade with nothing else moving, which on a dark page is nearly invisible.
 * Now the card lifts, takes the shared elevation shadow and a low gold glow,
 * and the artwork pushes in behind it, all on the one platform easing curve.
 * `prefers-reduced-motion` is honoured globally by the rule in globals.css,
 * which collapses these transitions rather than leaving a card that jumps.
 */

export interface CardMedia {
  src: string | null | undefined;
  alt: string | null | undefined;
}

export default function ContentCard({
  href,
  label,
  media,
  /** Tailwind aspect utility for the media well — listings vary by corpus. */
  aspect = "aspect-[16/9]",
  sizes,
  /** Rendered over the media, e.g. a conservation-status badge. */
  mediaOverlay,
  /** Replaces the single <Image>, e.g. the comparison card's split pair. */
  mediaSlot,
  title,
  eyebrow,
  children,
}: {
  href: string;
  label: string;
  media?: CardMedia;
  aspect?: string;
  sizes?: string;
  mediaOverlay?: React.ReactNode;
  mediaSlot?: React.ReactNode;
  title: string;
  eyebrow?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <article className="luxe-card group relative flex flex-col overflow-hidden rounded-[22px] transition-[transform,box-shadow] duration-700 ease-cine hover:-translate-y-2">
      {/* A low gold bloom that fades up under the card on hover. Separate from
          the border so the glow can be soft while the edge stays crisp. */}

      <Link
        href={href}
        className={`relative m-2 mb-0 block overflow-hidden rounded-[16px] bg-white/[0.03] ${aspect}`}
        aria-label={label}
      >
        {mediaSlot ?? <CardImage media={media} sizes={sizes} />}

        {/* Grounds the artwork against the body below it — without this the
            two meet at a hard horizontal line on every card. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10"
        />

        {mediaOverlay}
      </Link>

      <div className="relative flex flex-1 flex-col gap-3 p-5 pt-4">
        <span aria-hidden="true" className="block h-px w-8 bg-gradient-to-r from-accent-gold to-transparent transition-[width] duration-700 ease-cine group-hover:w-16 rtl:bg-gradient-to-l" />
        {eyebrow}

        <h2 className="font-heading text-h4 font-bold leading-heading text-white transition-colors duration-300 group-hover:text-accent-gold-bright">
          <Link href={href}>{title}</Link>
        </h2>

        {children}
      </div>
    </article>
  );
}

/** The media well's default content: the artwork, or a gold wash without it. */
export function CardImage({ media, sizes }: { media?: CardMedia; sizes?: string }) {
  if (!media?.src) {
    return (
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-accent-gold/12 to-transparent"
      />
    );
  }

  return (
    <Image
      src={media.src}
      /*
        `?? ""` is still the floor, but the three callers now pass the item's
        own name as the fallback (see AnimalCard, PostCard, ComparisonCard).

        That matters because `image_alt` / `featured_image_alt` are nullable
        and frequently null across the corpus, and this is a *content* image —
        the artwork a card exists to show — not a decorative one. An empty alt
        on a content image makes it invisible to Google Images and silent to a
        screen reader, and FaunaTV is a photography-led site whose images are
        a real share of what it publishes.
      */
      alt={media.alt ?? ""}
      fill
      sizes={sizes}
      className="object-cover transition-transform duration-[1200ms] ease-cine group-hover:scale-[1.07]"
    />
  );
}
