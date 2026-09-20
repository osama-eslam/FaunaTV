"use client";

import Script from "next/script";

/**
 * The Google AdSense loader.
 *
 * The root layout is a Server Component that must stay static — reading the
 * session cookie there would opt every route in both language trees out of
 * static generation. The home page is `revalidate = 3600` and the legal pages
 * are prerendered; trading that for ad suppression was a site-wide
 * performance and SEO regression in exchange for a per-user cosmetic. So the
 * shell stays static and this one subtree just loads the script for everyone,
 * with Consent Mode still gating cookies ahead of it from the layout.
 *
 * Loading is unconditional: ads are part of the free experience for every
 * visitor, and nothing holds the loader back while a decision resolves.
 *
 * `lazyOnload` rather than `afterInteractive`, and this is the one change
 * here with a commercial edge to it, so it is worth being plain about.
 *
 * AdSense is the heaviest thing the page loads. The loader pulls further
 * scripts from four googlesyndication/doubleclick origins, beacons to two
 * adtrafficquality hosts, and renders each unit inside a cross-origin iframe
 * that fetches its own creative — the large majority of the document's
 * requests and of its main-thread time. `afterInteractive` starts all of that
 * the moment hydration begins, which is exactly when the browser is also
 * laying out the first screen and decoding the artwork above the fold. They
 * were competing, and the ads were winning.
 *
 * `lazyOnload` moves it to browser idle after the `load` event, so the
 * reader's first screen resolves first and the ad stack fills in behind it.
 * The cost is that impressions are recorded a little later, and on a slow
 * connection a reader who leaves immediately may not record one at all. If
 * ad revenue measurably drops, this is a one-word revert back to
 * `afterInteractive` — nothing else here depends on the strategy.
 */

/** The publisher account authorised in public/ads.txt and the CSP. */
const ADSENSE_CLIENT = "ca-pub-7122533733437182";

export default function AdsLoader() {
  return (
    <Script
      async
      strategy="lazyOnload"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
      crossOrigin="anonymous"
    />
  );
}
