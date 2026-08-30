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
 */

/** The publisher account authorised in public/ads.txt and the CSP. */
const ADSENSE_CLIENT = "ca-pub-7122533733437182";

export default function AdsLoader() {
  return (
    <Script
      async
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
      crossOrigin="anonymous"
    />
  );
}
