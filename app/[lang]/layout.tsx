import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import PageTransition from "@/components/layout/PageTransition";
import { LanguageProvider } from "@/lib/i18n";
import LanguagePreferenceRedirect from "@/components/layout/LanguagePreferenceRedirect";
import SiteJsonLd from "@/components/seo/SiteJsonLd";
import ErrorTracker from "@/components/analytics/ErrorTracker";
import ConsentProvider from "@/components/consent/ConsentProvider";
import ConsentBanner from "@/components/consent/ConsentBanner";
import LuxeBackground from "@/components/fx/LuxeBackground";
import LuxeCursor from "@/components/fx/LuxeCursor";
import { FONT_VARIABLES } from "@/lib/fonts";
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
  DEFAULT_SOCIAL_IMAGE,
} from "@/lib/seo/site";
import "../globals.css";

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

/**
 * The Google AdSense publisher id.
 *
 * Duplicated as a literal here rather than imported from components/ads/AdSlot.tsx
 * because it is used inside <head> in a Server Component while AdSlot is a
 * `"use client"` module, and it must stay a compile-time constant so the tag
 * renders as static markup. Same value as public/ads.txt and the CSP allowlist
 * in next.config.ts — three places, one account, and all three have to agree or
 * the ads silently never serve.
 */
const ADSENSE_CLIENT = "ca-pub-7122533733437182";

/*
 * NO loading.tsx ON CONTENT ROUTES.
 *
 * Every listing and detail route used to ship a `loading.tsx` skeleton. That
 * file wraps page.tsx in a Suspense boundary, and React outlines a boundary's
 * content whenever it is not ready when the shell flushes or is too large to
 * inline — even in a prerendered ISR page. The served HTML was therefore:
 *
 *   <main aria-busy="true" aria-label="Loading"> …skeleton boxes… </main>
 *   …footer…
 *   <div hidden id="S:0"> …the actual article / grid… </div>
 *   <script>$RS("S:0","P:0")</script>
 *
 * The content was only moved into place by JavaScript. Measured on production
 * with the AdSense crawler's user agent: ~40% of blog articles had 144–320
 * characters inside <main>, every category hub had none, and listings had ~200.
 * Next.js's bot handling (`htmlLimitedBots`) only makes *metadata* blocking —
 * the body streams the same way for Mediapartners-Google as for a browser.
 * A reviewer or crawler reading the HTML saw a site of loading skeletons,
 * which is exactly what "low value content" is measuring.
 *
 * So the content routes render without a boundary and the whole page arrives
 * inline in the first response. Do not add a `loading.tsx` — or a
 * `<Suspense>` around primary content — under app/[lang]/ again.
 */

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
    // Icons (favicon, tab icon, apple touch icon) are picked up automatically
    // from app/icon.png and app/apple-icon.png via Next.js's file-based
    // Metadata API. No app/favicon.ico on purpose: Next only allows a literal
    // .ico there, and a stale one used to shadow the real icon.png in
    // Chrome's tab.
    //
    // The OG/Twitter preview images are NOT left to the convention, and this
    // comment used to claim they were. Next merges metadata shallowly, so the
    // `openGraph` object declared below replaces the convention's entirely —
    // and the site shipped for months with no `og:image` on any page that did
    // not name artwork of its own. See DEFAULT_SOCIAL_IMAGE in lib/seo/site.
    openGraph: {
      title,
      description,
      siteName: SITE_NAME[lang],
      url: localizedUrl("/", lang),
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE_ALTERNATE[lang],
      images: [{ url: DEFAULT_SOCIAL_IMAGE.url, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_SOCIAL_IMAGE.url],
    },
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
      className={`${FONT_VARIABLES} h-full antialiased`}
      // The head script below adds `motion-ok` before hydration.
      suppressHydrationWarning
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

        {/* ----------------------------------------------------------------
         * CONSENT MODE v2 DEFAULTS + ADSENSE LOADER
         * ONE SCRIPT, AND IT MUST STAY ONE SCRIPT IN <head>
         * ----------------------------------------------------------------
         *
         * ORDER IS LOAD-BEARING. The consent default has to be registered
         * before the AdSense tag is even requested, or the first page view of
         * every EU/UK visitor sets an advertising cookie they were never asked
         * about. Everything is denied until the visitor decides; ads still
         * serve, without cookies or ad identifiers, and ConsentProvider issues
         * the 'update' when they accept.
         *
         * `wait_for_update` gives the banner half a second to resolve a stored
         * decision before Google acts on the default, which stops a returning
         * visitor who already accepted from being served one non-personalised
         * page.
         *
         * ------------------------------------------------------------------
         * WHY NOT `<Script strategy="beforeInteractive">`, WHICH THE DOCS SAY
         * IS "injected into the initial HTML from the server"
         * ------------------------------------------------------------------
         *
         * `next/script` serialises the tag into the `self.__next_s` queue and
         * lets the client runtime inject it:
         *
         *   <script>(self.__next_s=self.__next_s||[]).push([
         *     "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?…"
         *   ])</script>
         *
         * The preload link is emitted, but the tag itself is only
         * *reconstructable by something that runs JavaScript*. Verified against
         * this repo's own build output: the raw HTML of every URL carried the
         * preload and no AdSense code at all. A crawler, a scraper, a preview
         * renderer or a reviewer running without script execution saw a site
         * with an ads.txt and a privacy policy and, as far as the source was
         * concerned, no advertising technology on it whatsoever.
         *
         * ------------------------------------------------------------------
         * AND WHY NOT A PLAIN `<script async src=…>` SIBLING
         * ------------------------------------------------------------------
         *
         * Tried, measured, rejected. React 19 hoists any `<script async src>`
         * to the head's script block regardless of where it is written, so the
         * AdSense tag landed *above* the inline consent block — the opposite of
         * the required order. The two cannot be siblings and both be correct.
         *
         * One inline script that does both, in statement order, has no
         * hoisting rule to fight: inline scripts stay where they are written,
         * and the second statement cannot run before the first finishes. The
         * `document.createElement` + `insertBefore` shape is the standard async
         * snippet — it requests the loader without blocking parsing, first paint
         * or hydration — and the publisher id and the AdSense URL both remain
         * literal text in the served source, so anything reading the HTML still
         * finds them.
         *
         * `dangerouslySetInnerHTML` rather than children, because React logs a
         * warning for every script tag it renders as a child and refuses to
         * execute those on the client.
         *
         * CSP: the googlesyndication / doubleclick / adtrafficquality origins
         * the loader pulls from are allowlisted in `script-src` and
         * `connect-src` in next.config.ts. Without those entries the browser
         * refuses it outright and no ad ever renders.
         *
         * The ad units themselves are `<ins class="adsbygoogle">`, server
         * rendered for the same reason — see components/ads/AdSlot.tsx.
         */}
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="anonymous" />
        <script
          id="consent-mode-default-and-adsense"
          dangerouslySetInnerHTML={{
            __html: [
              // -1. AdSense preview guard. The "preview" in the AdSense
              //    dashboard does not frame the live URL: it downloads the
              //    HTML and runs it in a sandboxed `srcdoc` iframe on
              //    autoads-preview.googleusercontent.com, so location.href is
              //    `about:srcdoc`. The App Router resolves its canonical URL
              //    with `new URL(path, location.href)`, which throws "Invalid
              //    URL" against that base, and the whole page is replaced by
              //    the error boundary — what AdSense then shows as the preview.
              //    Only in that context: an unresolvable base falls back to the
              //    document's <base> or the site origin, and history writes
              //    (cross-origin from there) are swallowed. A real visit always
              //    has an http(s) location and never enters this branch.
              `if(location.protocol==='about:'){(function(){var N=URL,B=/^https?:/.test(document.baseURI)?document.baseURI:${JSON.stringify(SITE_URL)};function U(u,b){if(arguments.length<2)return new N(u);try{return new N(u,b)}catch(e){return new N(u,B)}}U.prototype=N.prototype;Object.setPrototypeOf(U,N);window.URL=U;['pushState','replaceState'].forEach(function(k){var o=history[k];history[k]=function(){try{return o.apply(this,arguments)}catch(e){}}})})();}`,
              // 0. Scroll-reveal opt-in. Sections start at opacity 0 only once
              //    <html> carries `motion-ok` (see `.reveal` in globals.css).
              //    Google's crawlers — Googlebot, Mediapartners-Google (AdSense),
              //    AdsBot, the inspection tool — are skipped so they render
              //    every section visible instead of a page of blank boxes.
              `if(!/bot|google|crawl|spider|slurp|lighthouse|headless|mediapartners/i.test(navigator.userAgent))document.documentElement.classList.add('motion-ok');`,
              // 1. Consent Mode v2 defaults. Denied until the visitor decides.
              `window.dataLayer=window.dataLayer||[];`,
              `function gtag(){dataLayer.push(arguments);}`,
              `window.gtag=gtag;`,
              `gtag('consent','default',{'ad_storage':'denied','ad_user_data':'denied','ad_personalization':'denied','analytics_storage':'denied','wait_for_update':500});`,
              // 2. Only now request the AdSense loader — and only on a page that
              //    is publisher content. AdSense's "ads on screens without
              //    publisher content" policy covers login/register forms, the
              //    profile, 404s, empty category shells and the checkout page;
              //    with Auto ads on, loading the tag there is enough for Google
              //    to place an ad on them and flag the whole site. Every one of
              //    those pages already carries `noindex`, so that tag is the
              //    rule: a page we do not want in search does not get ads.
              //    Checked at DOMContentLoaded because the robots meta can be
              //    streamed in after this script.
              `(function(){function load(){`,
              `var r=document.querySelector('meta[name="robots"]');`,
              `if(r&&/noindex/i.test(r.content))return;`,
              `if(/^[/](en[/])?(premium|login|register|profile|forgot-password|reset-password)([/]|$)/.test(location.pathname))return;`,
              `var s=document.createElement('script');`,
              `s.async=true;s.crossOrigin='anonymous';`,
              `s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}';`,
              `document.head.appendChild(s);}`,
              `if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load);else load();})();`,
            ].join(""),
          }}
        />
      </head>
      <body className="relative min-h-full flex flex-col font-sans">
        {/* Google Consent Mode v2 defaults and the AdSense loader both live in
            <head> above, as literal markup rather than through `next/script`.
            See the blocks there for why: `next/script` serialises them into the
            `self.__next_s` queue, which means a client that does not run
            JavaScript sees neither one. */}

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

            Correctness, and the more serious of the two: it used to sit *above*
            the consent block in <body>, and `beforeInteractive` only guarantees
            placement ahead of all Next.js code — not ahead of markup this layout
            writes into <head> itself. So `gtag('config', …)` could run before
            `gtag('consent','default', …)` had registered the denied defaults,
            and the first hit of every visit was sent under Google's own defaults
            rather than ours. Both the consent default and the AdSense tag now
            live in <head> as literal markup, above this block, so the ordering
            the consent model assumes is the ordering that actually happens.

            `lazyOnload` is retained here even though the consent default beside
            it is now literal, and the two are not equivalent cases. GA4 is
            measurement: it must not compete with first paint, and a client that
            does not run JavaScript reports no pageview to Google either way.
            Consent Mode and AdSense are the opposite — a legal signal and a
            monetisation surface, both of which have to be visible in the source
            itself. `next/script` is the right tool for the first and the wrong
            one for the second, which is why only the latter were moved.

            The `gtag`/`dataLayer` stub this used to carry is gone: the consent
            block already defines both, and defining `gtag` a second time
            replaced the function the consent defaults were queued through. */}
        <Script
          id="ga4-loader"
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-NJD8G9NPD9"
        />
        {/* `dangerouslySetInnerHTML` rather than children, for the reason
            spelled out on the consent block in <head>: React logs a warning for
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
      </body>
    </html>
  );
}
