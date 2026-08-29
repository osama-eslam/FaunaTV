import type { NextConfig } from "next";

/**
 * The language served from unprefixed URLs. Deliberately a literal rather than
 * an import from lib/seo/site.ts: that module asserts NEXT_PUBLIC_SITE_URL is
 * present in production, and next.config.ts is evaluated early enough that
 * making the whole build depend on that assertion buys nothing.
 * Keep in sync with DEFAULT_LANG there.
 */
const DEFAULT_LANG = "ar";

const isDev = process.env.NODE_ENV === "development";

/** The one Supabase project this app talks to — storage, auth and Postgres. */
const SUPABASE_ORIGIN = "https://gkxcuxdzlgabirqdfnbt.supabase.co";

/**
 * PayPal.
 *
 * The subscribe button is not markup we render — `@paypal/react-paypal-js`
 * injects `<script src="https://www.paypal.com/sdk/js?…">` and PayPal draws the
 * button inside it. So `script-src` decides whether the button exists at all,
 * and when it does not allow these origins the failure is completely silent:
 * no error on the page, no broken layout, just an empty space where the button
 * should be. That is exactly what happened here.
 *
 * Each origin earns its place:
 *   www.paypal.com        — the SDK itself, and the button's own resources
 *   www.paypalobjects.com — static assets and secondary scripts the SDK pulls
 *   www.sandbox.paypal.com— the same, under PAYPAL_MODE=sandbox
 *   c.paypal.com          — FraudNet, PayPal's risk script; without it the SDK
 *                           still renders but subscription approval is more
 *                           likely to be declined for want of a device
 *                           signature
 *   t.paypal.com          — the SDK's own telemetry beacon
 *   api-m.paypal.com      — the REST host the button calls directly
 *
 * Named explicitly rather than opened to `https:`, unlike `frame-src` below.
 * The reasoning there was that the set of video platforms keeps growing and
 * cannot be enumerated; PayPal's origins are a fixed, documented list, so there
 * is nothing to trade away here.
 */
const PAYPAL_SCRIPT_ORIGINS = [
  "https://www.paypal.com",
  "https://www.paypalobjects.com",
  "https://www.sandbox.paypal.com",
  "https://c.paypal.com",
  "https://t.paypal.com",
].join(" ");

const PAYPAL_CONNECT_ORIGINS = [
  "https://www.paypal.com",
  "https://www.sandbox.paypal.com",
  "https://api-m.paypal.com",
  "https://api-m.sandbox.paypal.com",
  "https://c.paypal.com",
  "https://t.paypal.com",
].join(" ");

/**
 * `form-action` covers the redirect fallback, not the in-context flow.
 *
 * Most payers approve inside PayPal's popup and never leave. A browser that
 * blocks the popup falls back to a full-page redirect that POSTs to PayPal —
 * and `form-action 'self'` would block that submission, stranding precisely
 * the customers whose browsers are already the most restrictive.
 */
const PAYPAL_FORM_ORIGINS = [
  "https://www.paypal.com",
  "https://www.sandbox.paypal.com",
].join(" ");

/**
 * Google AdSense. The loader in app/[lang]/layout.tsx is only the entry point:
 * it pulls further scripts from the googleads/googlesyndication origins, beacons
 * ad-quality signals to the adtrafficquality hosts over XHR, and renders each ad
 * unit inside a cross-origin iframe. All three need their own directive, so the
 * origins are grouped here per usage rather than repeated inline.
 */
const ADSENSE_SCRIPT_ORIGINS = [
  "https://pagead2.googlesyndication.com",
  "https://tpc.googlesyndication.com",
  "https://partner.googleadservices.com",
  "https://googleads.g.doubleclick.net",
  "https://adservice.google.com",
].join(" ");

const ADSENSE_CONNECT_ORIGINS = [
  "https://pagead2.googlesyndication.com",
  "https://googleads.g.doubleclick.net",
  "https://ep1.adtrafficquality.google",
  "https://ep2.adtrafficquality.google",
].join(" ");

const ADSENSE_FRAME_ORIGINS = [
  "https://googleads.g.doubleclick.net",
  "https://tpc.googlesyndication.com",
  "https://www.google.com",
  "https://ep1.adtrafficquality.google",
  "https://ep2.adtrafficquality.google",
].join(" ");

/**
 * Monetag, the second ad network. Three origins, one per product, and the
 * network hands out a different host for each — they are not interchangeable
 * and none of them can be dropped:
 *
 * - 3nbf4.com  — imported by public/sw.js (push notifications, zone 11591453)
 * - nap5k.com  — tag.min.js, In-Page Push (zone 11591688)
 * - n6wxm.com  — vignette.min.js, Vignette Banner (zone 11591679)
 *
 * All three go in `script-src`, and the service worker one needs it for a
 * reason worth spelling out: a service worker inherits the CSP of the response
 * that delivered it, `headers()` below applies to /sw.js like every other path,
 * and `importScripts` is governed by `script-src`. Without the entry the import
 * is refused and the worker dies on its first line, silently, with nothing
 * visible on the page to explain it.
 *
 * `connect-src` covers the XHR each of them makes back to its own domain — the
 * worker to register the push subscription, the two tags to fetch a creative.
 * `img-src`, `media-src` and `frame-src` already stand open to `https:` for the
 * archive's own reasons, so the creatives themselves need nothing further.
 *
 * Named hosts rather than a wildcard, and worth keeping that way: this is a
 * third party executing code at this origin's scope. The cost is that these
 * hosts are the network's to rotate — if an ad silently stops rendering and the
 * console shows a CSP refusal for some host not on this list, that rotation is
 * the first thing to check.
 */
const MONETAG_ORIGINS = [
  "https://3nbf4.com",
  "https://nap5k.com",
  "https://n6wxm.com",
].join(" ");

/**
 * Content Security Policy.
 *
 * `script-src` lists two third parties, both of them ad networks: Google
 * AdSense, and Monetag across its three product origins. Analytics stay
 * first-party — rows written straight to Supabase over XHR
 * (lib/analytics/track.ts) — and web-vitals ships inside the bundle. The
 * Supabase origin and cdn.jsdelivr.net that used to sit here were never serving
 * a script — Supabase is an XHR target and belongs in `connect-src`, and
 * nothing on the site has ever loaded from jsdelivr.
 *
 * `'unsafe-eval'` is development-only: React uses eval there to rebuild
 * server-side error stacks in the browser, and neither React nor Next needs it
 * in production.
 *
 * `'unsafe-inline'` remains in `script-src` and is the one weakness left. Next
 * streams the App Router's RSC payload as ~11 inline
 * `self.__next_f.push(...)` blocks per page whose contents change with the
 * page's own data. Hashes are impractical against content that changes, and
 * Subresource Integrity only covers external files. The only real alternative
 * is a per-request nonce, which the Next.js docs are explicit costs you static
 * rendering and ISR across the whole site.
 *
 * `style-src` keeps `'unsafe-inline'` deliberately: the app sets `style={{…}}`
 * attributes throughout (aspect ratios, world tints, animation delays), and
 * those are inline styles no nonce can cover.
 *
 * `img-src` stays open to `https:` on purpose — legend artwork is admin-
 * supplied and can point at any host; narrowing it would break existing rows.
 * It carries no weight in the Observatory score.
 */
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${PAYPAL_SCRIPT_ORIGINS} ${ADSENSE_SCRIPT_ORIGINS} ${MONETAG_ORIGINS}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data: https:",
  "font-src 'self' data:",
  // ws: is the dev server's hot-reload socket.
  `connect-src 'self' ${SUPABASE_ORIGIN} ${PAYPAL_CONNECT_ORIGINS} ${ADSENSE_CONNECT_ORIGINS} ${MONETAG_ORIGINS}${isDev ? " ws:" : ""}`,
  // The hero background clips are same-origin files under /videos, but a
  // documentary can now be a direct .mp4/.webm/.m3u8 on any host an editor
  // pastes (see lib/videoSource.ts), and blob: covers media the browser
  // assembles itself. Same reasoning as `img-src` above: the URL is
  // admin-supplied and cannot be enumerated in advance.
  "media-src 'self' blob: https:",
  // Must be explicit: with no frame-src, CSP falls back to `default-src
  // 'self'`, which refuses every cross-origin frame — Chrome then replaces the
  // player with its "This content is blocked" page.
  //
  // Open to `https:` rather than an allowlist, and this is a deliberate
  // trade. The archive embeds films from whatever platform holds them —
  // YouTube, Vimeo, Dailymotion, Facebook, archive.org, a video CDN, a
  // platform that does not exist yet — and a named list means an editor
  // pastes a valid link, saves it without error, and then finds a blocked
  // grey box on the live page with nothing in the admin panel explaining why.
  // That failure is silent, remote from its cause, and needs a developer and
  // a deploy to fix.
  //
  // What it costs: an injected iframe could load an arbitrary https origin.
  // The exposure is small and bounded — only authenticated admins can write a
  // video row, `script-src` stays closed so injected markup has no way in,
  // the site renders no user-supplied HTML, and `frame-ancestors 'none'`
  // still stops this site being framed by anyone. Narrow this back to a list
  // if the set of platforms ever stops growing.
  //
  // The AdSense origins remain named for the record; `https:` already covers
  // them.
  `frame-src 'self' https: ${ADSENSE_FRAME_ORIGINS}`,
  // Explicit rather than inherited from default-src: the site embeds no
  // plugins, and an unset object-src is scored as a gap in its own right.
  "object-src 'none'",
  // Stops injected markup from repointing every relative URL on the page.
  "base-uri 'self'",
  `form-action 'self' ${PAYPAL_FORM_ORIGINS}`,
  // The modern equivalent of X-Frame-Options, which is kept below for
  // browsers that predate this directive.
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  experimental: {
    // Enables app/global-not-found.tsx. Required because the root layout sits
    // under a dynamic segment (app/[lang]/layout.tsx), which is one of the two
    // structures the Next.js docs name for this flag — without it, 404s render
    // a bare shell with no <html lang>, no styling and no way back into the
    // site. Still experimental in 16.2; if it is ever dropped, deleting this
    // flag and global-not-found.tsx restores that bare shell, nothing worse.
    globalNotFound: true,
  },

  images: {
    /**
     * Every image is served straight from its source — no resizing, no format
     * conversion, no /_next/image in front of it.
     *
     * Not a preference. The Vercel project exhausted its 5,000 image
     * transformations, and the optimizer's response to that is not a graceful
     * fallback: a source it has never transformed before answers
     *
     *   HTTP 402  x-vercel-error: OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED
     *
     * with a text/plain body where the browser expected image bytes, so the
     * image renders as a broken box. Artwork uploaded BEFORE the quota ran out
     * kept working only because its variants were already in Vercel's cache —
     * and those were already being served `x-vercel-cache: STALE`, i.e. past
     * their TTL and unrevalidatable, so they would have failed too as they aged
     * out. Newly uploaded artwork breaks immediately, which is how this
     * surfaced.
     *
     * Why the quota went so fast, for whoever revisits this: Vercel counts
     * every unique (source, width, quality) triple as its own transformation.
     * The homepage alone carries 173 <Image> elements and ~15 srcset widths
     * each — over 2,700 distinct optimizer URLs in one document — and the
     * ambient layer requests the same artwork a second time at quality 30.
     *
     * The trade this accepts: originals go to the browser at full size (the
     * 5MB upload ceiling in lib/supabase.ts is now also the worst case on the
     * wire), no WebP/AVIF conversion, and a worse LCP. Supabase egress becomes
     * the ceiling that Vercel's transformation count used to be.
     *
     * To undo: delete this flag. `qualities` and `remotePatterns` below are
     * kept current for exactly that reason — they are inert while this is true
     * (an unoptimized image never consults them) and correct the moment it is
     * removed. Before undoing, cut deviceSizes/imageSizes down to the widths
     * the `sizes` strings in components/ui/PosterCard.tsx actually ask for, or
     * the same quota goes the same way.
     */
    unoptimized: true,

    // Next.js 16 requires every `quality` used in the app to be allowlisted.
    // 30 is the deliberately low-fidelity source behind the ambient layer,
    // which is upscaled and dimmed to ~19% opacity — detail there is wasted
    // bytes. 75 remains the default for real artwork.
    qualities: [30, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "gkxcuxdzlgabirqdfnbt.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "img.youtube.com",
        port: "",
        pathname: "/vi/**",
      },
      /**
       * Blog artwork from the KC Partners CMS (@kc-cms/blog).
       *
       * Article thumbnails, author avatars and OG images are uploaded into the
       * CMS, which stores them in a Cloudflare R2 bucket and serves them from
       * one of two places depending on how the project is configured:
       *
       *   pub-<hash>.r2.dev — the bucket's own public development URL, which
       *                       is what an unconfigured bucket hands out and is
       *                       therefore what a fresh project emits
       *   cdn.bunzy.io      — the custom domain in front of the same bucket
       *
       * Both are listed because either can appear in a `thumbnailUrl` and a
       * hostname that is not listed is not a broken image — next/image refuses
       * the URL outright and the whole page 500s.
       *
       * No `pathname` constraint: the object keys are the CMS's to choose and
       * have no stable prefix, unlike the Supabase storage paths above.
       */
      {
        protocol: "https",
        hostname: "*.r2.dev",
        port: "",
      },
      {
        protocol: "https",
        hostname: "cdn.bunzy.io",
        port: "",
      },
      {
        protocol: "https",
        hostname: "app.bunzy.io",
        port: "",
      },
    ],
  },

  /**
   * Arabic is the default language and keeps the unprefixed URLs that every
   * canonical tag, the sitemap and every already-shared link point at. All
   * pages now live under app/[lang]/ (the arrangement the Next.js i18n guide
   * prescribes, and the only way the root layout can put a real `lang`/`dir`
   * on <html>), so an unprefixed request is rewritten onto the `ar` tree
   * internally. The address bar never changes.
   *
   * `afterFiles` specifically: it runs after real files and static routes
   * (/robots.txt, /sitemap.xml, /icon.png, /api/*, /super-admin) but BEFORE
   * dynamic routes. That ordering is load-bearing — in `fallback` this would
   * run too late and `/login` would first match the one-segment `/[lang]`
   * route with lang="login" and 404.
   */
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/", destination: `/${DEFAULT_LANG}` },
        {
          // Everything except an existing language prefix and the route trees
          // that live outside app/[lang]. `en$|en/` rather than a bare `en`
          // so a legitimate path like /english-stuff is still rewritten.
          //
          // Deliberately does NOT exclude file-looking paths. Excluding them
          // sounds like an optimisation — keep /favicon.ico out of the React
          // tree — but it does the opposite: an excluded path matches no route
          // at all and Next answers it from its bare error shell, which pulls
          // the whole client bundle (~267KB) instead of the ~15KB branded 404
          // this tree renders. Real files (/robots.txt, /icon.png, /videos/*)
          // never reach this rule anyway; `afterFiles` runs after the
          // filesystem, which is what makes the broad pattern safe.
          source:
            "/:path((?!en$|en/|ar$|ar/|api/|super-admin$|super-admin/|_next/).*)",
          destination: `/${DEFAULT_LANG}/:path`,
        },
      ],
      fallback: [],
    };
  },

  /**
   * `/ar/...` renders identical content to the unprefixed URL, so leaving it
   * reachable published a second, crawlable copy of the entire Arabic site.
   * A permanent redirect folds any link or index entry back onto the
   * canonical URL instead.
   */
  async redirects() {
    return [
      { source: "/ar", destination: "/", permanent: true },
      { source: "/ar/:path*", destination: "/:path*", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            // Two years, covering subdomains, and flagged for the preload
            // list. `preload` is only a declaration of intent — the domain
            // still has to be submitted at hstspreload.org — but do not submit
            // until every subdomain of faunatv.com is genuinely HTTPS-only:
            // removal from the preload list takes months to propagate.
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Content-Security-Policy",
            value: CONTENT_SECURITY_POLICY,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
