"use client";

import { useEffect } from "react";
import { Tajawal } from "next/font/google";
import { trackError } from "@/lib/analytics/track";
import NotFoundScene from "@/components/layout/NotFoundScene";
import "./globals.css";

/**
 * Next.js's root-layout error boundary — the last resort when something
 * fails before or within app/[lang]/layout.tsx itself, so nothing from that
 * layout (header, footer, providers, even the [lang] segment) can be relied
 * on. Must render its own <html>/<body> and bring its own font, exactly like
 * app/global-not-found.tsx a few files over — importing "./globals.css"
 * directly here is the same proven pattern that file already uses, so this
 * gets the site's real palette and NotFoundScene instead of a plain inline
 * fallback with none of it.
 *
 * Hardcoded Arabic for the same reason global-not-found.tsx is: there is no
 * reliable request context this deep in a crash to read a language from, and
 * Arabic is the site's default and x-default hreflang.
 *
 * Never renders `error.message` or `error.digest` on screen — only to
 * trackError, matching app/[lang]/error.tsx's rule.
 */

const tajawal = Tajawal({
  variable: "--font-heading",
  subsets: ["arabic", "latin"],
  weight: ["700", "900"],
});

export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    trackError(error.message, error.digest ? `digest:${error.digest}` : error.stack);
  }, [error]);

  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} h-full antialiased`}>
      <body className="min-h-full bg-background font-sans">
        <div className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
          <NotFoundScene code="⚠" />

          <h1 className="mt-8 font-heading text-2xl font-black text-foreground md:text-3xl">
            حدث خطأ غير متوقع
          </h1>
          <p className="mt-3 max-w-md text-base leading-relaxed text-neutral-400">
            نعتذر عن هذا الخلل. حاول مرة أخرى أو عد إلى الرئيسية.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => unstable_retry()}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-accent-gold px-8 py-3.5 text-sm font-bold text-background shadow-[0_0_24px_-4px_rgb(var(--accent-gold-rgb) / 0.35)] transition-all duration-300 hover:bg-accent-gold-bright"
            >
              إعادة المحاولة
            </button>
            {/* Plain <a>, not next/link — global-error replaces the whole root
                layout, so the client router chrome around it cannot be relied
                on either. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-edge px-8 py-3.5 text-sm font-bold text-neutral-200 transition-colors duration-300 hover:border-accent-gold/40 hover:text-accent-gold"
            >
              العودة إلى الرئيسية
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
