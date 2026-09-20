"use client";

import { useEffect } from "react";
import { Reem_Kufi, Cinzel, Michroma } from "next/font/google";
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

/**
 * `preload: false` throughout, for the reason set out at length in
 * app/global-not-found.tsx: next/font deduplicates faces by file and preloads
 * a file if any caller asked it to, so a preload declared in a tree that is
 * almost never rendered is paid for in the first viewport of every tree that
 * is. A crash screen has no performance budget worth defending.
 */
const reemKufi = Reem_Kufi({
  variable: "--font-heading-ar",
  subsets: ["arabic"],
  weight: "variable",
  preload: false,
});

const cinzel = Cinzel({
  variable: "--font-luxe",
  subsets: ["latin"],
  weight: "variable",
  preload: false,
});
const michroma = Michroma({
  variable: "--font-wordmark",
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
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
    <html lang="ar" dir="rtl" className={`${reemKufi.variable} ${cinzel.variable} ${michroma.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <div aria-hidden="true" className="nf-backdrop">
          <div className="luxe-grid absolute inset-0" />
        </div>
        <div className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
          <NotFoundScene code="!" />

          <h1 className="text-silk mt-10 font-heading text-3xl font-black md:text-4xl">
            حدث خطأ غير متوقع
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-300/80">
            نعتذر عن هذا الخلل. حاول مرة أخرى أو عد إلى الرئيسية.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => unstable_retry()}
              className="btn-luxe inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-extrabold transition-transform duration-300 hover:scale-[1.03]"
            >
              إعادة المحاولة
            </button>
            {/* Plain <a>, not next/link — global-error replaces the whole root
                layout, so the client router chrome around it cannot be relied
                on either. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              className="btn-ghost-luxe inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-bold transition-colors duration-300"
            >
              العودة إلى الرئيسية
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
