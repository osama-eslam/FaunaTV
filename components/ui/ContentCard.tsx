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
    <article className="group relative flex flex-col overflow-hidden rounded-card border border-edge-hairline bg-surface transition-[transform,border-color,box-shadow] duration-500 ease-cine hover:-translate-y-1 hover:border-edge-gold hover:shadow-cine-md">
      {/* A low gold bloom that fades up under the card on hover. Separate from
          the border so the glow can be soft while the edge stays crisp. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-card opacity-0 shadow-cine-glow transition-opacity duration-500 ease-cine group-hover:opacity-100"
      />

      <Link
        href={href}
        className={`relative block w-full overflow-hidden bg-white/[0.03] ${aspect}`}
        aria-label={label}
      >
        {mediaSlot ?? <CardImage media={media} sizes={sizes} />}

        {/* Grounds the artwork against the body below it — without this the
            two meet at a hard horizontal line on every card. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface to-transparent"
        />

        {mediaOverlay}
      </Link>

      <div className="relative flex flex-1 flex-col gap-3 p-5">
        {eyebrow}

        <h2 className="font-heading text-h4 font-bold leading-heading text-white transition-colors duration-300 group-hover:text-accent-gold">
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
      alt={media.alt ?? ""}
      fill
      sizes={sizes}
      className="object-cover transition-transform duration-700 ease-cine group-hover:scale-[1.05]"
    />
  );
}
