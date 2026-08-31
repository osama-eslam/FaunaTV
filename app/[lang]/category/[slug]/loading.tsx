/**
 * CategoryScreen (components/category/CategoryScreen.tsx) uses its own
 * poster-grid layout — a different shape from the knowledge platform's
 * IndexSkeleton (max-w-[1500px], 2–5 responsive columns, portrait
 * PosterCards) — so it gets its own skeleton rather than a mismatched reuse.
 */
export default function Loading() {
  return (
    <main
      className="mx-auto w-full max-w-[1500px] px-4 py-14 sm:px-6 md:py-20 lg:px-8"
      aria-busy="true"
      aria-label="Loading"
    >
      <div className="max-w-3xl">
        <div className="skeleton mx-auto h-4 w-24 rounded-md" />
        <div className="skeleton mx-auto mt-4 h-9 w-64 rounded-lg" />
        <div className="skeleton mx-auto mt-3 h-4 w-full max-w-md rounded-md" />
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <li key={i} className="skeleton aspect-[2/3] w-full rounded-xl" />
        ))}
      </ul>
    </main>
  );
}
