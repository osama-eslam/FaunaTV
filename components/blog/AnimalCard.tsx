import Image from "next/image";
import Link from "@/components/ui/Link";
import Badge from "@/components/ui/Badge";
import { animalPath } from "@/app/[lang]/blog/lib/knowledge";
import type { AnimalSummary } from "@/app/[lang]/blog/lib/knowledge";
import type { Language } from "@/app/[lang]/blog/lib/blog";

/**
 * One animal in a listing (the /animals index, group filters, related-content
 * rails). A Server Component, same reasoning as PostCard: the card's whole
 * surface is one link, so no interactive children are needed.
 */
export default function AnimalCard({
  animal,
  language,
}: {
  animal: AnimalSummary;
  language: Language;
}) {
  const href = animalPath(language, animal.translated_slug);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-surface transition-colors duration-500 hover:border-accent-gold/35">
      <Link
        href={href}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-white/[0.03]"
        aria-label={animal.common_name}
      >
        {animal.media?.public_url ? (
          <Image
            src={animal.media.public_url}
            alt={animal.image_alt ?? ""}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-cine group-hover:scale-[1.03]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-accent-gold/12 to-transparent"
          />
        )}
        {animal.conservation_status && (
          <Badge tone="solid" className="absolute end-3 top-3">
            {animal.conservation_status}
          </Badge>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h2 className="font-heading text-lg font-bold leading-snug text-white transition-colors duration-300 group-hover:text-accent-gold">
          <Link href={href}>{animal.common_name}</Link>
        </h2>

        {animal.scientific_name && (
          <p className="text-xs italic text-neutral-500">{animal.scientific_name}</p>
        )}

        {animal.summary && (
          <p className="line-clamp-2 text-sm leading-relaxed text-neutral-400">{animal.summary}</p>
        )}
      </div>
    </article>
  );
}
