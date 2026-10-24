import ContentCard from "@/components/ui/ContentCard";
import Badge from "@/components/ui/Badge";
import { animalPath } from "@/app/[lang]/blog/lib/knowledge";
import type { AnimalSummary } from "@/app/[lang]/blog/lib/knowledge";
import type { Language } from "@/app/[lang]/blog/lib/blog";
import { iucnLabel, iucnTooltip } from "@/lib/i18n/taxonomy";

/**
 * One animal in a listing (the /animals index, group filters, related-content
 * rails). A Server Component, same reasoning as PostCard: the card's whole
 * surface is one link, so no interactive children are needed.
 *
 * A 4:3 media well rather than the 16:9 the article cards use — animal
 * portraits are shot upright far more often than wide, and a 16:9 crop of one
 * cuts the head off.
 */
export default function AnimalCard({
  animal,
  language,
}: {
  animal: AnimalSummary;
  language: Language;
}) {
  return (
    <ContentCard
      href={animalPath(language, animal.translated_slug)}
      label={animal.common_name}
      title={animal.common_name}
      aspect="aspect-[4/3]"
      media={{ src: animal.media?.public_url, alt: animal.image_alt ?? animal.common_name }}
      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 300px"
      mediaOverlay={
        animal.conservation_status && (
          <Badge
            tone="solid"
            className="absolute end-3 top-3"
            title={iucnTooltip(animal.conservation_status, language)}
          >
            {iucnLabel(animal.conservation_status, language)}
          </Badge>
        )
      }
    >
      {animal.scientific_name && (
        <p className="text-caption italic text-neutral-500">{animal.scientific_name}</p>
      )}

      {animal.summary && (
        <p className="line-clamp-2 text-body leading-body text-neutral-400">{animal.summary}</p>
      )}
    </ContentCard>
  );
}
