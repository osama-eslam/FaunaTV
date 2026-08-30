import Link from "@/components/ui/Link";
import PostCard from "@/components/blog/PostCard";
import AnimalCard from "@/components/blog/AnimalCard";
import { comparePath } from "@/app/[lang]/blog/lib/knowledge";
import type { RelatedContent, ComparisonSummary } from "@/app/[lang]/blog/lib/knowledge";
import type { Language } from "@/app/[lang]/blog/lib/blog";

/**
 * The knowledge-graph rails shown on animal, comparison, article, event and
 * legend pages — "if a user visits X, show Y" from the brief, implemented as
 * one component so every page renders the graph identically.
 *
 * Sections that have nothing render nothing: an animal profile that is not
 * yet linked to any comparison should not show an empty "Related Comparisons"
 * heading. Contextual relevance comes entirely from what getRelatedEntities
 * actually found in blog_entity_links — this component never invents a link.
 */
export default function RelatedRail({
  related,
  language,
  labels,
}: {
  related: RelatedContent;
  language: Language;
  labels: {
    articles: string;
    events: string;
    legends: string;
    animals: string;
    comparisons: string;
  };
}) {
  const hasAny =
    related.articles.length ||
    related.events.length ||
    related.legends.length ||
    related.animals.length ||
    related.comparisons.length;

  if (!hasAny) return null;

  return (
    <div className="mt-16 space-y-14">
      {related.animals.length > 0 && (
        <Section heading={labels.animals}>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.animals.map((animal) => (
              <AnimalCard key={animal.id} animal={animal} language={language} />
            ))}
          </div>
        </Section>
      )}

      {related.articles.length > 0 && (
        <Section heading={labels.articles}>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.articles.map((post) => (
              <PostCard key={post.id} post={post} language={language} />
            ))}
          </div>
        </Section>
      )}

      {related.legends.length > 0 && (
        <Section heading={labels.legends}>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.legends.map((post) => (
              <PostCard key={post.id} post={post} language={language} />
            ))}
          </div>
        </Section>
      )}

      {related.events.length > 0 && (
        <Section heading={labels.events}>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.events.map((post) => (
              <PostCard key={post.id} post={post} language={language} />
            ))}
          </div>
        </Section>
      )}

      {related.comparisons.length > 0 && (
        <Section heading={labels.comparisons}>
          <div className="flex flex-wrap gap-3">
            {related.comparisons.map((cmp) => (
              <ComparisonChip key={cmp.id} comparison={cmp} language={language} />
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}

function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-heading text-2xl font-bold text-white">{heading}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

/** A comparison shown compactly — a chip naming both animals, not a full card. */
function ComparisonChip({
  comparison,
  language,
}: {
  comparison: ComparisonSummary;
  language: Language;
}) {
  return (
    <Link
      href={comparePath(language, comparison.translated_slug)}
      className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-neutral-200 transition-colors hover:border-accent-gold/40 hover:text-accent-gold"
    >
      {comparison.title}
    </Link>
  );
}
