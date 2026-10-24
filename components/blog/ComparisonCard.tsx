import ContentCard, { CardImage } from "@/components/ui/ContentCard";
import { comparePath } from "@/app/[lang]/blog/lib/knowledge";
import type { ComparisonSummary } from "@/app/[lang]/blog/lib/knowledge";
import type { Language } from "@/app/[lang]/blog/lib/blog";

/**
 * One comparison in a listing (the /compare index). Shows both animals'
 * thumbnails split across the card rather than a single featured image, so
 * the "A vs B" framing is visible before the reader even clicks through.
 *
 * The split pair is passed to <ContentCard> as `mediaSlot`, which replaces the
 * single image but keeps every other part of the shared card — shell,
 * elevation, hover choreography and title treatment.
 */
export default function ComparisonCard({
  comparison,
  language,
  vsLabel,
}: {
  comparison: ComparisonSummary;
  language: Language;
  vsLabel: string;
}) {
  return (
    <ContentCard
      href={comparePath(language, comparison.translated_slug)}
      label={comparison.title}
      title={comparison.title}
      mediaSlot={
        <>
          <div className="absolute inset-0 grid grid-cols-2">
            {[comparison.animal_a, comparison.animal_b].map((animal, i) => (
              <div key={i} className="relative overflow-hidden bg-white/[0.03]">
                <CardImage
                  media={{
                    src: animal?.media?.public_url,
                    alt: animal?.image_alt ?? animal?.common_name,
                  }}
                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 23vw, 190px"
                />
              </div>
            ))}
          </div>

          {/* The seam between the two portraits, and the badge that names the
              framing. A hairline rather than a gap so the pair still reads as
              one image. */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-edge-hairline"
          />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-edge-gold bg-background text-micro font-black uppercase tracking-wide text-accent-gold shadow-cine-sm"
          >
            {vsLabel}
          </span>
        </>
      }
    >
      {comparison.summary && (
        <p className="line-clamp-2 text-body leading-body text-neutral-400">
          {comparison.summary}
        </p>
      )}
    </ContentCard>
  );
}
