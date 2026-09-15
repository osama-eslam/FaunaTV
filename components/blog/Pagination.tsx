import Link from "@/components/ui/Link";

/**
 * Prev / next for a paginated listing.
 *
 * Real <a href> elements rather than buttons that push state: these pages are
 * the crawl path into every article past the first twelve, and a listing whose
 * pagination only exists after hydration leaves everything below page 1
 * undiscoverable. Page 1 is written without the `?page=` parameter so there is
 * only ever one URL for it.
 */
export default function Pagination({
  page,
  totalPages,
  basePath,
  labels,
  extraQuery,
}: {
  page: number;
  totalPages: number;
  /** Unprefixed path of the listing, e.g. "/blog" or "/blog/tag/lion". */
  basePath: string;
  labels: { previous: string; next: string; status: string };
  /**
   * Extra query parameters to preserve across page links, e.g. an active
   * filter like `?group=mammal` on /animals. Passed as a plain object rather
   * than a pre-built string so the caller never has to worry about `?` vs `&`.
   */
  extraQuery?: Record<string, string | undefined>;
}) {
  if (totalPages <= 1) return null;

  const extra = Object.entries(extraQuery ?? {}).filter(
    (entry): entry is [string, string] => Boolean(entry[1])
  );

  const href = (n: number) => {
    const params = new URLSearchParams(extra);
    if (n > 1) params.set("page", String(n));
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  return (
    <nav
      aria-label={labels.status}
      className="mt-14 flex items-center justify-between gap-4 border-t border-edge-hairline pt-6"
    >
      {page > 1 ? (
        <Link
          href={href(page - 1)}
          rel="prev"
          className="text-sm font-semibold text-neutral-300 transition-colors hover:text-accent-gold"
        >
          {labels.previous}
        </Link>
      ) : (
        <span />
      )}

      <span className="text-xs font-semibold tracking-wide text-neutral-500">{labels.status}</span>

      {page < totalPages ? (
        <Link
          href={href(page + 1)}
          rel="next"
          className="text-sm font-semibold text-neutral-300 transition-colors hover:text-accent-gold"
        >
          {labels.next}
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
