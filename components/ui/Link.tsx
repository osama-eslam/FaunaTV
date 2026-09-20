"use client";

import NextLink, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes, ReactNode, Ref } from "react";
import { useLanguage } from "@/lib/i18n/language";
import { localizeHref } from "@/lib/i18n/href";

export type AppLinkProps = Omit<LinkProps, "href"> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    children?: ReactNode;
    /** Forwarded to the underlying anchor — SearchOverlay scrolls its active result into view. */
    ref?: Ref<HTMLAnchorElement>;
  };

/**
 * `next/link` with the active language baked into the href.
 *
 * Every internal href in this app is written unprefixed (`/legend/simba`), and
 * Arabic serves from exactly those URLs — so for Arabic this is a pass-through.
 * Under `/en` it rewrites them to `/en/legend/simba`, which matters twice
 * over: a reader browsing in English no longer falls back into Arabic the
 * moment they click a card, and a crawler that lands on an English page can
 * actually reach the rest of the English tree. Before this, /en was reachable
 * only via hreflang and the sitemap, and every link out of it left the tree.
 *
 * Use this instead of `next/link` anywhere in the public site. Route trees
 * outside app/[lang] (/super-admin, /api) are left alone — see localizeHref.
 *
 * ---------------------------------------------------------------------------
 * WHY PREFETCH DEFAULTS TO FALSE
 * ---------------------------------------------------------------------------
 * Next prefetches a route when its `<Link>` enters the viewport. That is a
 * good default for a page with a handful of links. **The homepage carries
 * 268 of them.**
 *
 * Measured against a production build: the initial load alone fired 24 route
 * prefetches costing 23.6 SECONDS of combined server time — each one a full
 * RSC render of a legend page, with its own Supabase reads. The slowest single
 * prefetch took 4.8s. Scrolling fires the rest. None of it was requested by
 * the reader, and all of it competes with the navigation they actually make,
 * on the same connection pool and the same serverless concurrency limit.
 * That is what "the site hangs" was.
 *
 * `prefetch={false}` does NOT mean no prefetching. Per the Next.js docs
 * (node_modules/next/dist/docs/01-app/03-api-reference/02-components/link.md):
 * "Prefetching will not happen when entering the viewport, but will happen on
 * hover." So the route a reader is about to click is still warmed on hover and
 * on touchstart — the instant-navigation feel is kept — while the 260 links
 * they will never touch cost nothing.
 *
 * Pass `prefetch` explicitly to override. It is worth doing for a small,
 * high-intent set of links (a "next chapter" control, a primary CTA); it is
 * not worth doing for anything rendered in a grid or a shelf.
 */
export default function Link({ href, prefetch = false, ...props }: AppLinkProps) {
  const { lang } = useLanguage();
  return <NextLink href={localizeHref(href, lang)} prefetch={prefetch} {...props} />;
}
