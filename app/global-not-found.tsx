import type { Metadata } from "next";
import { Reem_Kufi, Cinzel, Michroma, IBM_Plex_Sans_Arabic } from "next/font/google";
import { getStrings } from "@/lib/i18n/strings";
import { SITE_NAME } from "@/lib/seo/site";
import NotFoundScene from "@/components/layout/NotFoundScene";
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

/**
 * Every face in this file is declared `preload: false`, and that is not about
 * this page's own speed.
 *
 * next/font emits a `<link rel="preload">` for any face a loaded stylesheet
 * declares with preloading on, and it deduplicates faces by file: two calls
 * asking for the same family, weight and subset resolve to one file, and that
 * file is preloaded if *any* caller asked for it. This file's CSS lands in the
 * same chunk the rest of the site loads, so its four extra declarations — the
 * Latin cuts of the body face at 400/500/700, and Michroma — were being
 * preloaded at high priority in the first viewport of every page on the site,
 * overriding the `preload: false` set deliberately in app/[lang]/layout.tsx.
 * Four files, ~50KB, fetched ahead of the artwork on pages that are not this
 * one and will never render a glyph of them.
 *
 * Nothing is lost here. The faces this page shares with the main layout are
 * still preloaded by that layout, and the ones it does not share belong to a
 * 404 — `display: swap` covers the gap, and no metric of this site is measured
 * on the page a reader reaches by mistake.
 */
const reemKufi = Reem_Kufi({
  variable: "--font-heading-ar",
  subsets: ["arabic"],
  weight: "variable",
  preload: false,
});

// This file owns its own <html>, so it brings the brand and body faces too.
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
const plexArabic = IBM_Plex_Sans_Arabic({
  // The body stack in globals.css reads --font-body-ar first and falls
  // through to --font-body-en per character. This tree loads one family
  // carrying both scripts, so the first slot alone covers it.
  variable: "--font-body-ar",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  preload: false,
});

export const metadata: Metadata = {
  title: { absolute: `${getStrings("ar").notFound.title} | ${SITE_NAME.ar}` },
  robots: { index: false, follow: true },
};

const SECTIONS: Array<{ href: string; label: string }> = (() => {
  const k = getStrings("ar").knowledge;
  return [
    { href: "/animals", label: k.animalsTitle },
    { href: "/compare", label: k.compareTitle },
    { href: "/events", label: k.eventsTitle },
    { href: "/legends", label: k.legendsTitle },
  ];
})();

export default function GlobalNotFound() {
  const t = getStrings("ar");

  return (
    <html lang="ar" dir="rtl" className={`${reemKufi.variable} ${cinzel.variable} ${michroma.variable} ${plexArabic.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <div aria-hidden="true" className="nf-backdrop">
          <div className="luxe-grid absolute inset-0" />
          <div className="hero-grain absolute inset-0" />
        </div>
        <div className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
          <NotFoundScene />

          <h1 className="text-silk mt-10 font-heading text-3xl font-black md:text-4xl">
            {t.notFound.title}
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-300/80">
            {t.notFound.body}
          </p>

          {/* Plain <a> tags throughout, not next/link. Next skips normal
              rendering to serve this file, so it sits outside the app's
              component tree and the client router is not mounted around it —
              the Next.js docs' own example for this convention uses plain
              elements too. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            className="btn-luxe mt-8 inline-flex items-center justify-center rounded-full px-9 py-3.5 text-sm font-extrabold transition-transform duration-300 hover:scale-[1.03]"
          >
            {t.notFound.cta}
          </a>

          <div className="glass-luxe mt-12 w-full max-w-lg rounded-[1.75rem] px-6 py-7">
            <p className="text-micro font-bold uppercase tracking-[0.2em] text-neutral-500">
              {t.notFound.suggestionsHeading}
            </p>
            <nav aria-label={t.notFound.suggestionsHeading} className="mt-5 flex flex-wrap justify-center gap-2.5">
              {SECTIONS.map((section) => (
                <a
                  key={section.href}
                  href={section.href}
                  className="chip-luxe rounded-full px-5 py-2 text-sm font-semibold"
                >
                  {section.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </body>
    </html>
  );
}
