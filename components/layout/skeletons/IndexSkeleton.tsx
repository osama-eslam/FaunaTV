/**
 * Shared loading skeleton for the knowledge platform's index pages —
 * /animals, /blog, /compare, /events, /legends, /category/[slug] and
 * /blog/tag/[slug]. Every one of these follows the identical container shape
 * (`mx-auto max-w-6xl px-6 pb-28 pt-32 md:px-10 md:pt-44`, an eyebrow + h1 +
 * lede header, then a card grid), so one parametrized skeleton covers all of
 * them instead of seven near-identical files.
 *
 * Reuses the site's existing `.skeleton` shimmer utility (see globals.css) —
 * the same one legend/[slug]/loading.tsx already uses — rather than
 * introducing a second loading idiom. It already respects
 * prefers-reduced-motion on its own.
 *
 * Sized to approximate each real page's layout so mounting the real content
 * doesn't shift it — no header/lede/grid dimension here is a guess; each is
 * copied from the page it stands in for.
 */
export default function IndexSkeleton({
  columns = 3,
  showPills = false,
  cards = 8,
}: {
  /** Matches the real page's `lg:grid-cols-N`. */
  columns?: 3 | 4;
  /** The animal index has a group-filter pill row; the others don't. */
  showPills?: boolean;
  cards?: number;
}) {
  const gridColsClass = columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";

  return (
    <div className="relative z-10 flex-1" aria-busy="true" aria-label="Loading">
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-28 pt-32 md:px-10 md:pt-44">
        <div className="max-w-3xl">
          <div className="skeleton h-4 w-24 rounded-md" />
          <div className="skeleton mt-5 h-11 w-72 rounded-lg md:h-12 md:w-96" />
          <div className="skeleton mt-5 h-5 w-full max-w-xl rounded-md" />
        </div>

        {showPills && (
          <div className="mt-10 flex flex-wrap gap-2 border-b border-white/8 pb-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton h-8 w-24 rounded-full" />
            ))}
          </div>
        )}

        <div className={`mt-10 grid gap-6 sm:grid-cols-2 ${gridColsClass}`}>
          {Array.from({ length: cards }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-white/8 bg-surface">
              <div className="skeleton aspect-[4/3] w-full" />
              <div className="space-y-2.5 p-4">
                <div className="skeleton h-4 w-3/4 rounded-md" />
                <div className="skeleton h-3 w-1/2 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
