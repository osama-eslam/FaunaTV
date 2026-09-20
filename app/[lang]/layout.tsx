import type { Metadata } from "next";
import { Reem_Kufi, Playfair_Display, IBM_Plex_Sans_Arabic, Michroma, Cinzel } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import PageTransition from "@/components/layout/PageTransition";
import { LanguageProvider } from "@/lib/i18n";
import LanguagePreferenceRedirect from "@/components/layout/LanguagePreferenceRedirect";
import SiteJsonLd from "@/components/seo/SiteJsonLd";
import ErrorTracker from "@/components/analytics/ErrorTracker";
import ConsentProvider from "@/components/consent/ConsentProvider";
import ConsentBanner from "@/components/consent/ConsentBanner";
import AdsLoader from "@/components/ads/AdsLoader";
import LuxeBackground from "@/components/fx/LuxeBackground";
import LuxeCursor from "@/components/fx/LuxeCursor";
import { dirFor } from "@/lib/i18n/dir";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  OG_LOCALE,
  OG_LOCALE_ALTERNATE,
  LANGS,
  resolveRouteLang,
  localizedUrl,
} from "@/lib/seo/site";
import "../globals.css";

/**
 * Headings are two faces in one stack (see `--font-heading` in globals.css):
 * Latin glyphs set in Playfair Display, Arabic glyphs fall through to Reem
 * Kufi.
 *
 * Reem Kufi — a refined geometric Kufi, the most architectural of the Arabic
 * display faces; variable up to 700, which is what `font-black` resolves to.
 */
const reemKufi = Reem_Kufi({
  variable: "--font-heading-ar",
  subsets: ["arabic"],
  weight: "variable",
  display: "swap",
});

/**
 * Playfair Display — high-contrast editorial serif for Latin headings, the
 * register of luxury print, with a true 900.
 *
 * `adjustFontFallback: false` is load-bearing: the generated metric fallback
 * is `local("Times New Roman")`, which carries Arabic glyphs on Windows and
 * would claim every Arabic heading before Reem Kufi was ever consulted.
 *
 * `weight: "variable"` rather than the four static cuts it used to list.
 * Playfair publishes a `wght` axis spanning 400-900, so one file now covers
 * 600/700/800/900 where four were downloaded before — and `preload: false`
 * keeps even that one off the critical path. Latin headings are the minority
 * case on a site whose default language is Arabic: the unprefixed tree sets
 * its headings in Reem Kufi and reaches Playfair only for a stray Latin word,
 * so preloading it spent first-viewport bandwidth on a face most visitors
 * never see a glyph of. It still loads the moment something needs it, and
 * `display: swap` shows the stack's "Segoe UI"/Tahoma fallback meanwhile.
 */
const playfair = Playfair_Display({
  variable: "--font-heading-en",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: [],
});

/**
 * The instrument face — small Latin HUD labels only (REC · 4K, CTRL K),
 * never body or headings. Michroma is a wide geometric techno sans.
 *
 * **Latin only.** It ships no Arabic glyphs, which is why it is scoped to
 * those labels and not attached to `--font-heading`.
 *
 * `preload: false` because of what it is scoped to: four decorative labels at
 * 10px, three of them hidden below the `md` breakpoint. Nothing about the page
 * waits on them, so they have no business competing with the emblem and the
 * body face for the first viewport's bandwidth.
 */
const michroma = Michroma({
  variable: "--font-wordmark",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: false,
});

/**
 * The brand face — FAUNATV itself. Cinzel is drawn from Roman inscriptional
 * capitals, the letterform family of luxury marques; Latin only, which is fine
 * because the wordmark is always Latin (see components/layout/Wordmark.tsx).
 *
 * One variable file in place of the three static cuts (500/700/900) it used
 * to fetch — Cinzel's `wght` axis spans 400-900 and covers all three. This is
 * the one accent face that keeps its preload: the monumental wordmark is the
 * largest element in the hero and is almost certainly the page's LCP, so it
 * is the one place where arriving late is visible.
 */
const cinzel = Cinzel({
  variable: "--font-luxe",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

/**
 * Body copy — IBM Plex Sans Arabic: a precise, highly legible text face whose
 * Arabic and Latin were drawn together, so mixed-language lines sit evenly.
 *
 * Split into two loader calls, Arabic and Latin, and this is the single
 * biggest change to what the first viewport downloads. IBM Plex Sans Arabic
 * publishes no variable axis, so every weight is its own file and every
 * subset is its own file again: the previous `subsets: ["arabic", "latin"]`
 * with five weights emitted **ten** `<link rel="preload">` tags, all at the
 * highest priority, before the browser had fetched a single card image.
 *
 * Two things fix that. Weight 300 is gone — nothing in the codebase renders
 * `font-light` or any 300, so it was two files nobody asked for. And the
 * Latin cuts are now a second family that is not preloaded, because CSS font
 * fallback is resolved per character: a Latin glyph finds nothing in the
 * Arabic-subset file and falls through to the next family in the stack. That
 * is exactly how `--font-heading` has always paired Playfair with Reem Kufi
 * (see globals.css), so the mechanism is not a new one here.
 *
 * Net: ten preloaded body files become four. The Latin cuts still download,
 * just without a claim on the first viewport — which matters least on the
 * default Arabic tree, where Latin body text is incidental.
 */
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-body-ar",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/**
 * The Latin half of the body face. Same typeface and therefore the same
 * metrics, so a mixed line still sits evenly — see the note on `plexArabic`
 * for why it is a separate family rather than a second subset.
 */
const plexLatin = IBM_Plex_Sans_Arabic({
  variable: "--font-body-en",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

/**
 * This is the app's ROOT layout — it owns <html>/<body> — and it deliberately
 * sits under the [lang] segment, which is the arrangement the Next.js
 * internationalization guide prescribes ("ensure all special files inside app/
 * are nested under app/[lang]"). It replaced an app/layout.tsx that could only
 * ever hardcode one language, so every English page shipped its markup as
 * `<html lang="ar" dir="rtl">` and was corrected only after client JS ran.
 *
 * Arabic keeps its unprefixed URLs: next.config.ts rewrites `/legend/x` to
 * `/ar/legend/x` internally, so the address bar, every canonical tag and every
 * link already shared are unchanged while this tree still receives a concrete
 * `lang`.
 */

/**
 * The origin every image on the site is served from, for the `preconnect`
 * below. Read from the environment rather than hardcoded so a project pointed
 * at a different Supabase instance warms the connection it will actually use;
 * resolved to a bare origin because a preconnect target is an origin, and
 * `NEXT_PUBLIC_SUPABASE_URL` is allowed to carry a path. A missing or
 * unparseable value yields `null` and the hints are simply not rendered — a
 * warm connection is an optimisation, and nothing should 500 over one.
 */
const SUPABASE_ORIGIN: string | null = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").origin;
  } catch {
    return null;
  }
})();

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = resolveRouteLang((await params).lang);
  const title = `${SITE_NAME[lang]} | ${SITE_TAGLINE[lang]}`;
  const description = SITE_DESCRIPTION[lang];

  return {
    // Needed so the OG/Twitter image file conventions resolve to an absolute
    // production URL instead of falling back to localhost.
    metadataBase: new URL(SITE_URL),
    // `default` + `template`, scoped to this language's subtree — a template
    // declared once for both trees is what used to append the Arabic brand to
    // English tab titles.
    title: { default: title, template: `%s | ${SITE_NAME[lang]}` },
    description,
    applicationName: SITE_NAME[lang],
    keywords: [...SITE_KEYWORDS[lang]],
    // No `alternates` here on purpose. Layout metadata is merged into every
    // descendant, so a canonical declared at this level silently claimed that
    // /login, /register, /profile and the password screens were all the home
    // page. Each page now declares its own.
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    // Icons (favicon, tab icon, apple touch icon) and the OG/Twitter preview
    // images are all picked up automatically from app/icon.png,
    // app/apple-icon.png, app/opengraph-image.jpg and app/twitter-image.jpg
    // via Next.js's file-based Metadata API. No app/favicon.ico on purpose:
    // Next only allows a literal .ico there, and a stale one used to shadow
    // the real icon.png in Chrome's tab.
    openGraph: {
      title,
      description,
      siteName: SITE_NAME[lang],
      url: localizedUrl("/", lang),
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE_ALTERNATE[lang],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: langParam } = await params;
  if (!LANGS.includes(langParam as (typeof LANGS)[number])) {
    notFound();
  }
  const lang = resolveRouteLang(langParam);

  return (
    <html
      lang={lang}
      dir={dirFor(lang)}
      data-scroll-behavior="smooth"
      className={`${reemKufi.variable} ${playfair.variable} ${plexArabic.variable} ${plexLatin.variable} ${michroma.variable} ${cinzel.variable} h-full antialiased`}
    >
      <head>
        {/* TikTok site verification */}
        <meta
          name="tiktok-developers-site-verification"
          content="xZ3oJ4wdfG75OsFKcoWLbvL7PEjM0zdw"
        />
        {/* Every piece of artwork on the site — each shelf card, every poster,
            the hover backdrop — is fetched from this one Supabase origin, and
            the first of them is not discovered until React has rendered the
            shelves. Opening the connection now means the DNS lookup, the TCP
            handshake and the TLS negotiation are already paid for by the time
            that first request is made, rather than being three round trips
            the reader waits through. Nothing is downloaded by this tag. */}
        {SUPABASE_ORIGIN && (
          <>
            <link rel="preconnect" href={SUPABASE_ORIGIN} crossOrigin="anonymous" />
            {/* For the browsers and privacy modes that ignore `preconnect`;
                the DNS lookup alone is still the largest of the three. */}
            <link rel="dns-prefetch" href={SUPABASE_ORIGIN} />
          </>
        )}
      </head>
      <body className="relative min-h-full flex flex-col font-sans">
        {/* Google Consent Mode v2 defaults.

            `beforeInteractive` puts this in the document head ahead of all
            Next.js code, which is the whole point: the AdSense loader below
            must never execute before the denied default is registered, or the
            first page view of every EU/UK visitor sets advertising cookies
            they were never asked about. Everything is denied until the visitor
            decides — ads still serve, without cookies or ad identifiers, and
            ConsentProvider issues the 'update' when they accept.

            `wait_for_update` gives the banner half a second to resolve a
            stored decision before Google acts on the default, which stops a
            returning visitor who already accepted from being served one
            non-personalised page.

            Written as `dangerouslySetInnerHTML` rather than as children.
            Both forms are documented for inline scripts, but the children
            form makes React log "Encountered a script tag while rendering
            React component" on every client render — React refuses to
            execute script children it renders on the client, and warns
            because it cannot tell that this one is only ever injected into
            the server HTML by `beforeInteractive`. The emitted markup is
            identical; only the warning goes away. */}
        <Script
          id="consent-mode-default"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('consent','default',{'ad_storage':'denied','ad_user_data':'denied','ad_personalization':'denied','analytics_storage':'denied','wait_for_update':500});`,
          }}
        />

        {/* Google Analytics 4.

            Moved here from a raw `<script async>` that was the second element
            in <head>, which cost on two counts.

            Performance: the preload scanner reaches a tag in <head> before it
            has even parsed the stylesheet link, so gtag.js — ~90KB, followed
            by its own collect beacons — was fetched at high priority ahead of
            the page's own CSS, fonts and emblem. Nothing above the fold
            depends on it.

            `lazyOnload` rather than `afterInteractive`, which was the first
            attempt here and not enough: `afterInteractive` still emits a
            `<link rel="preload" as="script">` for the loader into the
            document head, so the fetch went right back onto the critical path
            even though the execution had moved off it. `lazyOnload` emits no
            preload and runs the whole thing on browser idle after `load`.

            What that costs is GA4 pageviews from readers who leave before
            idle, and it is affordable here specifically because GA is the
            site's *second* measurement system. The first is first-party —
            PageTransition calls trackPageview() on every navigation and writes
            the row straight to Supabase (lib/analytics/track.ts), inside the
            bundle, with no third-party fetch to wait on. The numbers the
            admin dashboard reports stay complete either way; it is only the
            Google-side session count that thins slightly at the very short
            end.

            Correctness, and the more serious of the two: it sat *above* the
            `consent-mode-default` Script that follows it in <body>. `beforeInteractive` guarantees
            that block is in the document head ahead of all Next.js code, but
            not ahead of markup this layout writes into <head> itself — so
            `gtag('config', …)` ran before `gtag('consent','default', …)` had
            registered the denied defaults, and the first hit of every visit
            was sent under Google's own defaults rather than ours. Declared
            here, after that block and outside <head>, the ordering the consent
            model assumes is the ordering that actually happens.

            The `gtag`/`dataLayer` stub this used to carry is gone: the consent
            block already defines both, and defining `gtag` a second time
            replaced the function the consent defaults were queued through. */}
        <Script
          id="ga4-loader"
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-NJD8G9NPD9"
        />
        {/* `dangerouslySetInnerHTML` rather than children, for the reason
            spelled out on the consent block above: React logs a warning for
            every script tag it renders as a child, and the emitted markup is
            identical either way. Safe to queue before the loader has arrived —
            `gtag()` only pushes onto `dataLayer`, which gtag.js drains once it
            executes. */}
        <Script
          id="ga4-config"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `gtag('js',new Date());gtag('config','G-NJD8G9NPD9');`,
          }}
        />

        {/* The URL segment above is now the single source of truth for
            language, so the old blocking boot script that patched <html> from
            localStorage is gone — it would have fought the server-rendered
            value and flashed the wrong direction on every /en page. */}
        {/* The living backdrop sits outside PageTransition so it never fades
            or restarts on navigation — the page moves, the light does not. */}
        <LuxeBackground />
        <LuxeCursor />
        <SiteJsonLd lang={lang} />
        <ErrorTracker />
        <ConsentProvider>
          <LanguageProvider lang={lang}>
            <LanguagePreferenceRedirect lang={lang} />
            <PageTransition>{children}</PageTransition>
            <ConsentBanner />
          </LanguageProvider>
        </ConsentProvider>
        {/* Google AdSense loader. Declared once, here in the root layout, so it
            is present on every page of both language trees and nowhere else.
            Its loading strategy, and the reasoning behind it, now live in
            AdsLoader itself — it fetches on browser idle after `load`, well
            clear of first paint. The
            googlesyndication origins it needs are allowlisted in the CSP in
            next.config.ts; without those entries the browser refuses this
            script outright.

            Now wrapped in AdsLoader, which withholds it from readers with an
            active subscription. Free and signed-out traffic is unaffected —
            same script, same strategy, same publisher id. This layout stays a
            Server Component with no session read of its own, so every route it
            wraps keeps its existing static/ISR behaviour. */}
        <AdsLoader />
      </body>
    </html>
  );
}
