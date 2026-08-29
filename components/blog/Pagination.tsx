import Link from "@/components/ui/Link";
import type { Pagination as PaginationMeta } from "@kc-cms/blog";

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
  pagination,
  basePath,
  labels,
}: {
  pagination: PaginationMeta;
  /** Unprefixed path of the listing, e.g. "/blog" or "/blog/tag/seo". */
  basePath: string;
  labels: { previous: string; next: string; status: string };
}) {
  const { page, totalPages } = pagination;
  if (totalPages <= 1) return null;

  const href = (n: number) => (n <= 1 ? basePath : `${basePath}?page=${n}`);

  return (
    <nav
      aria-label={labels.status}
      className="mt-14 flex items-center justify-between gap-4 border-t border-white/8 pt-6"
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
