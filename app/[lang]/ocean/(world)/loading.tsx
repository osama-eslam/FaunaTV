/**
 * The descent, before its data arrives.
 *
 * Mirrors the real page's geometry rather than showing a generic spinner: a
 * full-height hero, then a horizontal rail of portrait plates, then a grid.
 * Matching the shapes is what keeps the swap from shifting layout when the
 * content lands, which is the entire Cumulative Layout Shift budget for this
 * route.
 *
 * The water is already here — `ocean-world ocean-deep` paints the same
 * gradient the loaded page uses — so the transition is the content resolving
 * inside a scene that never changes, rather than a grey page becoming a blue
 * one.
 */
export default function Loading() {
  return (
    <div className="ocean-world ocean-deep min-h-screen" aria-busy="true">
      <div className="relative flex min-h-[86svh] flex-col justify-end overflow-hidden pb-14 md:pb-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="ocean-surface absolute inset-x-0 top-0 h-[42%]" />
          <div className="ocean-shafts absolute -inset-x-[12%] top-0 h-[78%]" />
          <div className="ocean-motes absolute -inset-y-[30%] inset-x-0" />
        </div>

        <div className="page-container relative">
          <div className="skeleton mb-8 h-8 w-40 rounded-full" />
          <div className="skeleton mb-5 h-4 w-32 rounded-md" />
          <div className="skeleton mb-4 h-20 w-[min(22rem,80%)] rounded-2xl md:h-28" />
          <div className="skeleton mb-3 h-6 w-[min(30rem,90%)] rounded-lg" />
          <div className="skeleton h-20 w-[min(26rem,95%)] rounded-2xl" />
        </div>
      </div>

      <div className="page-container py-14 md:py-20">
        <div className="skeleton mb-4 h-px w-28" />
        <div className="skeleton mb-9 h-10 w-64 rounded-lg" />

        <div className="flex gap-4 overflow-hidden md:gap-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="skeleton aspect-[2/3] w-[68vw] max-w-[300px] shrink-0 rounded-[20px] sm:w-[248px] lg:w-[268px]"
            />
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="skeleton h-[260px] rounded-[18px]" />
          ))}
        </div>
      </div>
    </div>
  );
}
