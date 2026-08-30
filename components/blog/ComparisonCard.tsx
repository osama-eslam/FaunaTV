import Image from "next/image";
import Link from "@/components/ui/Link";
import { comparePath } from "@/app/[lang]/blog/lib/knowledge";
import type { ComparisonSummary } from "@/app/[lang]/blog/lib/knowledge";
import type { Language } from "@/app/[lang]/blog/lib/blog";

/**
 * One comparison in a listing (the /compare index). Shows both animals'
 * thumbnails split across the card rather than a single featured image, so
 * the "A vs B" framing is visible before the reader even clicks through.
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
  const href = comparePath(language, comparison.translated_slug);
  const a = comparison.animal_a;
  const b = comparison.animal_b;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-surface transition-colors duration-500 hover:border-accent-gold/35">
      <Link href={href} className="relative block aspect-[16/9] w-full overflow-hidden" aria-label={comparison.title}>
        <div className="absolute inset-0 grid grid-cols-2">
          {[a, b].map((animal, i) => (
            <div key={i} className="relative overflow-hidden bg-white/[0.03]">
              {animal?.media?.public_url ? (
                <Image
                  src={animal.media.public_url}
                  alt={animal.image_alt ?? ""}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-cine group-hover:scale-[1.03]"
                />
              ) : (
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-accent-gold/12 to-transparent" />
              )}
            </div>
          ))}
        </div>
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background text-[11px] font-black uppercase tracking-wide text-accent-gold shadow-lg"
        >
          {vsLabel}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h2 className="font-heading text-lg font-bold leading-snug text-white transition-colors duration-300 group-hover:text-accent-gold">
          <Link href={href}>{comparison.title}</Link>
        </h2>
        {comparison.summary && (
          <p className="line-clamp-2 text-sm leading-relaxed text-neutral-400">{comparison.summary}</p>
        )}
      </div>
    </article>
  );
}
