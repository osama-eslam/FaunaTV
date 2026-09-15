/**
 * The "nothing here yet" panel a listing shows in place of its grid.
 *
 * Eight listings each wrote this out as a bare `<p>` with the identical
 * `mt-16 rounded-2xl border border-white/8 bg-surface px-6 py-14 …` string.
 * It is now one component on the shared edge and radius tokens, which is also
 * what lets it be an announced region rather than an anonymous paragraph — a
 * reader using a screen reader previously got no signal that the result they
 * asked for was empty rather than still loading.
 *
 * Distinct from <EmptyState>, which is the full-height, illustrated version
 * the home page shows when the entire archive is unreachable.
 */
export default function EmptyNotice({ children }: { children: React.ReactNode }) {
  return (
    <p
      role="status"
      className="mt-16 rounded-panel border border-edge-hairline bg-surface px-6 py-14 text-center text-body text-neutral-400"
    >
      {children}
    </p>
  );
}
