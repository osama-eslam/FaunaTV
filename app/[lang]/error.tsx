"use client";

import { useEffect } from "react";
import Link from "@/components/ui/Link";
import NotFoundScene from "@/components/layout/NotFoundScene";
import { useT } from "@/lib/i18n/useT";
import { trackError } from "@/lib/analytics/track";
import ErrorDiagnostics from "@/components/debug/ErrorDiagnostics";

/**
 * The error boundary for everything under app/[lang] — every page, every
 * nested layout, every route segment in the public site funnels a runtime
 * error here unless it defines a more specific error.tsx of its own (none do
 * today; one shared boundary is enough given how uniform the site's pages
 * are).
 *
 * Per the Next.js docs, error.js wraps loading.js/not-found.js/page.js and
 * nested layouts in the SAME and deeper segments, but not the layout.js
 * above it in the same segment — so app/[lang]/layout.tsx (header, footer,
 * providers) keeps rendering normally around this. Only a crash in the
 * layout itself, or before [lang] resolves at all, falls through to
 * app/global-error.tsx, which has to rebuild that chrome from nothing.
 *
 * Never renders `error.message` or `error.digest` to the reader — the brief
 * for this page is explicit that no technical detail or stack trace should
 * ever reach the user. The digest is logged (see trackError) so it can be
 * matched against server-side logs without ever appearing on screen.
 */
export default function LangError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  const t = useT();

  useEffect(() => {
    trackError(error.message, error.digest ? `digest:${error.digest}` : error.stack);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-24 text-center">
      <NotFoundScene code="!" />

      <h1 className="text-silk mt-10 font-heading text-3xl font-black md:text-4xl">
        {t.errorPage.title}
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-300/80">{t.errorPage.body}</p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => unstable_retry()}
          className="btn-luxe inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-extrabold transition-transform duration-300 hover:scale-[1.03]"
        >
          {t.errorPage.retry}
        </button>
        <Link
          href="/"
          className="btn-ghost-luxe inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-bold transition-colors duration-300"
        >
          {t.errorPage.home}
        </Link>
      </div>
      <ErrorDiagnostics error={error} />
    </div>
  );
}
