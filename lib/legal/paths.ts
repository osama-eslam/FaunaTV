/**
 * Path helpers for the legal tree, deliberately in their own module.
 *
 * lib/legal/registry.ts imports every document, so the whole corpus — the
 * complete text of every policy in both languages — is in that module's
 * dependency graph. A Client Component that imported `legalPath` from there
 * would drag all of it into the browser bundle on every page of the site.
 *
 * Same reasoning as lib/i18n/href.ts being separate from lib/seo/site.ts.
 */

/** The public path of a legal document, before any language prefix. */
export function legalPath(slug: string): string {
  return `/legal/${slug}`;
}

/** The Trust Center index. */
export const LEGAL_HUB_PATH = "/legal";
