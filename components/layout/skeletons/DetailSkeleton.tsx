/**
 * Shared loading skeleton for the knowledge platform's detail pages —
 * /animals/[slug], /compare/[slug], /events/[slug], /legends/[slug] and
 * /blog/[slug]. All five center a narrow column under the same
 * `pb-28 pt-32 md:px-10 md:pt-44` shell with a back-link, a large heading and
 * prose sections; compare/[slug] additionally opens with a two-avatar "vs"
 * header, toggled here with `vsHeader`.
 *
 * See IndexSkeleton for why one shared, parametrized skeleton is used
 * instead of five near-identical files, and for the `.skeleton` utility.
 */
export default function DetailSkeleton({
  maxWidth = "max-w-4xl",
  vsHeader = false,
}: {
  /** Matches the real page's `max-w-*` — 3xl for articles, 4xl for animals/compare/events/legends. */
  maxWidth?: "max-w-3xl" | "max-w-4xl";
  vsHeader?: boolean;
}) {
  return (
    <div className="relative z-10 flex-1" aria-busy="true" aria-label="Loading">
      <div className={`relative mx-auto w-full ${maxWidth} px-6 pb-28 pt-32 md:px-10 md:pt-44`}>
        <div className="skeleton h-3.5 w-28 rounded-md" />
        <div className="skeleton mt-6 h-10 w-full max-w-xl rounded-lg md:h-12" />

        {vsHeader ? (
          <div className="mt-10 flex items-start gap-4 sm:gap-8">
            <div className="flex-1 space-y-4">
              <div className="skeleton aspect-square w-full rounded-2xl" />
              <div className="skeleton mx-auto h-5 w-2/3 rounded-md" />
            </div>
            <div className="mt-[calc(50%-1.25rem)] h-10 w-10 shrink-0 rounded-full bg-white/8" />
            <div className="flex-1 space-y-4">
              <div className="skeleton aspect-square w-full rounded-2xl" />
              <div className="skeleton mx-auto h-5 w-2/3 rounded-md" />
            </div>
          </div>
        ) : (
          <div className="skeleton mt-10 aspect-video w-full rounded-2xl" />
        )}

        <div className="mt-10 space-y-3">
          <div className="skeleton h-4 w-full rounded-md" />
          <div className="skeleton h-4 w-full rounded-md" />
          <div className="skeleton h-4 w-5/6 rounded-md" />
        </div>
        <div className="mt-8 space-y-3">
          <div className="skeleton h-4 w-full rounded-md" />
          <div className="skeleton h-4 w-4/6 rounded-md" />
        </div>
      </div>
    </div>
  );
}
