import NextLink from "next/link";
import type { ReactNode } from "react";
import type { Language } from "@/lib/i18n/language";
import { withLang } from "@/lib/i18n/href";
import { getLegalDoc, legalPath } from "@/lib/legal/registry";
import {
  LEGAL_EMAILS,
  JURISDICTION,
  RESPONSE_TIMES,
  operatorName,
  type LegalEmailKey,
} from "@/lib/legal/entity";

/**
 * Turns the inline vocabulary used in legal content into real markup.
 *
 *   [[dmca]]            a link to that document, labelled with its own short
 *                       title in the reader's language
 *   [[dmca|this form]]  the same link with explicit label text
 *   {{privacy}}         a mailto: link to one of the published addresses
 *   {{operator}}        the operator's name, from lib/legal/entity.ts
 *   {{country}}         the governing-law country
 *   {{courts}}          the named venue
 *   **emphasis**        bold
 *
 * A deliberately server-renderable component: no "use client", no hooks, and
 * the language arrives as a prop. Thirty legal pages that shipped as Client
 * Components would put their entire text behind hydration — the one class of
 * page where the text *is* the product and must exist in the HTML.
 *
 * Unknown tokens render as their literal source rather than throwing or
 * disappearing. A typo in a content file should be visible in review, not a
 * 500 in production or a silently missing cross-reference.
 */

// `[a-zA-Z]` in the variable group, not `[a-z]`: the response-time tokens are
// camelCase (`{{privacyTime}}`), and a lowercase-only class silently leaves
// them as literal text in the rendered document.
const TOKEN = /\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]|\{\{([a-zA-Z]+)\}\}|\*\*([^*]+)\*\*/g;

function isEmailKey(key: string): key is LegalEmailKey {
  return key in LEGAL_EMAILS;
}

/** Inline link styling, shared by document links and mailto links. */
const LINK_CLASS =
  "font-medium text-accent-gold underline decoration-accent-gold/35 underline-offset-4 transition-colors duration-300 hover:decoration-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm";

function resolveToken(
  match: RegExpExecArray,
  lang: Language,
  key: number
): ReactNode {
  const [source, docSlug, docLabel, varName, boldText] = match;

  if (docSlug) {
    const target = getLegalDoc(docSlug);
    // An unresolved cross-reference degrades to plain text rather than to a
    // link that 404s — the reader still gets the sentence.
    if (!target) return <span key={key}>{docLabel ?? docSlug}</span>;
    return (
      <NextLink key={key} href={withLang(legalPath(docSlug), lang)} className={LINK_CLASS}>
        {docLabel ?? target.content[lang].short}
      </NextLink>
    );
  }

  if (varName) {
    if (isEmailKey(varName)) {
      const address = LEGAL_EMAILS[varName];
      return (
        <NextLink key={key} href={`mailto:${address}`} className={LINK_CLASS} dir="ltr">
          {address}
        </NextLink>
      );
    }
    if (varName === "operator") return <span key={key}>{operatorName(lang)}</span>;
    if (varName === "country") return <span key={key}>{JURISDICTION.country[lang]}</span>;
    if (varName === "courts") return <span key={key}>{JURISDICTION.courts[lang]}</span>;

    // Response-time commitments, so a turnaround quoted in prose can never
    // drift from the one rendered beside the address on the contact panel.
    if (varName === "supportTime") return <span key={key}>{RESPONSE_TIMES.support[lang]}</span>;
    if (varName === "legalTime") return <span key={key}>{RESPONSE_TIMES.legal[lang]}</span>;
    if (varName === "privacyTime") return <span key={key}>{RESPONSE_TIMES.privacy[lang]}</span>;

    return <span key={key}>{source}</span>;
  }

  if (boldText) {
    return (
      <strong key={key} className="font-bold text-foreground">
        {boldText}
      </strong>
    );
  }

  return <span key={key}>{source}</span>;
}

export function renderRichText(text: string, lang: Language): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let key = 0;

  // `TOKEN` is a module-level regex with /g, so its lastIndex is reset before
  // each run. Sharing it across calls without this leaks state between two
  // paragraphs and silently skips the first token of the second one.
  TOKEN.lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = TOKEN.exec(text)) !== null) {
    if (match.index > cursor) nodes.push(text.slice(cursor, match.index));
    nodes.push(resolveToken(match, lang, key++));
    cursor = match.index + match[0].length;
  }

  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}

export default function RichText({ text, lang }: { text: string; lang: Language }) {
  return <>{renderRichText(text, lang)}</>;
}
