import type { Language } from "./language";

/**
 * Path helpers shared by the client-side navigation pieces (the localized
 * <Link>, the language switcher, the stored-preference redirect).
 *
 * Kept separate from lib/seo/site.ts so that pulling a path helper into a
 * Client Component doesn't drag the whole SEO constants module — and its
 * `NEXT_PUBLIC_SITE_URL` assertion — into the browser bundle.
 */

/** Arabic is served unprefixed; only English carries a URL prefix. */
export function withLang(path: string, lang: Language): string {
  if (lang !== "en") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

/**
 * Splits a browser pathname into its language prefix and the rest.
 *
 * Reading the prefix off the pathname rather than off `useParams().lang` is
 * deliberate: Arabic URLs are rewritten to `/ar/...` internally (see
 * next.config.ts), so `params.lang` is "ar" on a URL that has no `/ar` in it.
 * Code that trusted `params.lang` and blindly sliced three characters off the
 * pathname turned `/legend/simba` into `gend/simba`.
 */
export function splitLangPrefix(pathname: string): { lang: Language | null; path: string } {
  const match = /^\/(ar|en)(?=\/|$)/.exec(pathname);
  if (!match) return { lang: null, path: pathname || "/" };
  const rest = pathname.slice(match[0].length);
  return { lang: match[1] as Language, path: rest === "" ? "/" : rest };
}

/** The same page in the other language, prefix swapped rather than appended. */
export function localizePathname(pathname: string, lang: Language): string {
  return withLang(splitLangPrefix(pathname).path, lang);
}

/**
 * Route trees that exist outside app/[lang] and therefore have no localized
 * twin — prefixing a link to one of them would only produce a 404.
 */
const UNLOCALIZED_PREFIXES = ["/super-admin", "/api"];

/**
 * Adds the language prefix to an app-internal href, leaving anything that
 * isn't a site-root-relative path untouched — absolute URLs, protocol-relative
 * URLs, bare fragments (`#legends`), `mailto:`/`tel:` and query-only hrefs must
 * all pass through unchanged.
 */
export function localizeHref(href: string, lang: Language): string {
  if (lang !== "en") return href;
  if (!href.startsWith("/") || href.startsWith("//")) return href;

  const pathOnly = href.split(/[?#]/)[0];
  if (UNLOCALIZED_PREFIXES.some((p) => pathOnly === p || pathOnly.startsWith(`${p}/`))) {
    return href;
  }

  const { lang: existing, path } = splitLangPrefix(pathOnly);
  if (existing) return href;
  return withLang(path, lang) + href.slice(path.length);
}
