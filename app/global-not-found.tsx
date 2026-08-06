import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import { getStrings } from "@/lib/i18n/strings";
import { SITE_NAME } from "@/lib/seo/site";
import "./globals.css";

/**
 * The 404 page for the whole app.
 *
 * Needed because the root layout now lives under a dynamic segment
 * (app/[lang]/layout.tsx) — one of the two cases the Next.js docs name for
 * this convention. In that arrangement a `not-found.tsx` inside the tree
 * never composes with the layout above it: Next answers with a bare
 * `<html id="__next_error__">` shell carrying no `lang`, no `dir` and none of
 * the site's styling. This file replaces that shell with a real page.
 *
 * Next skips normal rendering to serve this, so it must bring its own
 * `<html>`, styles and font — nothing is inherited. Only the heading font is
 * loaded, not the body font as well: this page is three lines of text, and the
 * docs specifically call out keeping it light.
 *
 * Arabic, because it is returned before routing decides anything — there is no
 * language to read off the URL. That matches the site's default and its
 * hreflang x-default. A reader who lands here in English still gets a working
 * link back into the site.
 */

const tajawal = Tajawal({
  variable: "--font-heading",
  subsets: ["arabic", "latin"],
  weight: ["700", "900"],
});

export const metadata: Metadata = {
  title: { absolute: `${getStrings("ar").notFound.title} | ${SITE_NAME.ar}` },
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  const t = getStrings("ar");

  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} h-full antialiased`}>
      <body className="min-h-full bg-background font-sans">
        <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <h1 className="font-heading text-6xl font-black text-foreground">404</h1>
          <p className="mt-3 max-w-md text-lg leading-relaxed text-neutral-400">
            {t.notFound.body}
          </p>
          {/* A plain <a>, not next/link. Next skips normal rendering to serve
              this file, so it sits outside the app's component tree and the
              client router is not mounted around it — the Next.js docs'
              own example for this convention uses plain elements too. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-accent-gold px-8 py-3.5 text-sm font-bold text-background transition-colors duration-300 hover:bg-accent-gold-bright"
          >
            {t.notFound.cta}
          </a>
        </div>
      </body>
    </html>
  );
}
