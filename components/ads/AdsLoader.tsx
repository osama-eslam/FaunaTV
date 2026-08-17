"use client";

import Script from "next/script";
import { usePremiumStatus } from "@/lib/premium/usePremiumStatus";

/**
 * The Google AdSense loader, gated on premium standing.
 *
 * Previously this `<Script>` sat inline in the root layout and ran for
 * everyone. It is a Client Component now so the decision can depend on who is
 * reading — and specifically *not* a server-side check in the layout, because
 * reading the session cookie there would opt every route in both language
 * trees out of static generation. The home page is `revalidate = 3600` and the
 * legal pages are prerendered; trading that for ad suppression would be a
 * site-wide performance and SEO regression in exchange for a per-user
 * cosmetic. So the shell stays static and this one subtree resolves in the
 * browser.
 *
 * The premium answer still comes from the server (see
 * lib/premium/usePremiumStatus.ts). The client asks and acts; it does not
 * conclude.
 *
 * Nothing is rendered until the answer arrives, which means a subscriber never
 * sees a flash of the loader being injected and then orphaned — once
 * `adsbygoogle.js` has executed it cannot be meaningfully withdrawn, so the
 * only reliable suppression is to never insert it.
 *
 * For a free user this is byte-for-byte the previous behaviour: same src, same
 * `afterInteractive` strategy, same crossOrigin, same publisher id. Consent
 * Mode still gates cookies ahead of it from the layout.
 */

/** The publisher account authorised in public/ads.txt and the CSP. */
const ADSENSE_CLIENT = "ca-pub-7122533733437182";

export default function AdsLoader() {
  const { ready, status } = usePremiumStatus();

  // `ready` is false only while auth is settling. Holding back for that beat
  // is what stops a subscriber loading ads on every hard navigation.
  if (!ready || status.isPremium) return null;

  return (
    <Script
      async
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
      crossOrigin="anonymous"
    />
  );
}
