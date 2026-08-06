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
 */
export default function Link({ href, ...props }: AppLinkProps) {
  const { lang } = useLanguage();
  return <NextLink href={localizeHref(href, lang)} {...props} />;
}
