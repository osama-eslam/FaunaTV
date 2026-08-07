import type { Language } from "@/lib/i18n/language";
import type { LegalEmailKey } from "./entity";

/**
 * Legal documents are authored as data, not as JSX.
 *
 * Thirteen documents rendered as hand-written markup would be thirteen chances
 * to drift out of heading hierarchy, lose an anchor, or style one page unlike
 * its twelve siblings — and twice that with both languages. Here the content is
 * a tree of plain values and a single renderer turns it into the page, so the
 * typography, the anchor scheme, the table of contents and the accessibility
 * semantics are decided once for the whole set.
 *
 * Prose carries a small inline vocabulary (see components/legal/RichText.tsx):
 *
 *   [[dmca]]            → a localized link to that legal document, labelled
 *                         with its own short title in the reader's language
 *   [[dmca|this form]]  → the same link with explicit label text
 *   {{copyright}}       → a mailto: link to one of the LEGAL_EMAILS
 *   **emphasis**        → bold
 *
 * That vocabulary exists so cross-references stay live. A legal set whose
 * documents only mention each other in flat prose is a set nobody navigates,
 * and every one of these thirteen depends on the others to be complete.
 */

export type LegalBlock =
  /** A paragraph of running prose. */
  | { kind: "p"; text: string }
  /** A bulleted list; `ordered` makes it numbered. */
  | { kind: "list"; ordered?: boolean; items: string[] }
  /** A defined-terms list, rendered as a real <dl>. */
  | { kind: "definitions"; items: { term: string; text: string }[] }
  /**
   * A callout for text a reader must not skim past — the disclaimer of
   * warranties, the perjury declaration in a DMCA notice, the age floor.
   * `tone` drives colour only; it carries no semantics of its own.
   */
  | { kind: "note"; tone?: "info" | "warning"; title?: string; text: string }
  /** A labelled contact address, rendered as a mailto link with context. */
  | { kind: "contact"; email: LegalEmailKey; label: string; note?: string };

export type LegalSubsection = {
  /**
   * Anchor fragment. Deliberately an English slug in both languages so a
   * shared link like /legal/dmca#counter-notice resolves in either tree —
   * translating anchors would silently break every Arabic deep link the
   * moment an English reader shared one.
   */
  id: string;
  heading: string;
  blocks: LegalBlock[];
};

export type LegalSection = {
  id: string;
  heading: string;
  blocks: LegalBlock[];
  subsections?: LegalSubsection[];
};

/** One document in one language. */
export type LegalDocContent = {
  /** Full document title — the page <h1> and the metadata title. */
  title: string;
  /** Compact label for the table of contents, footer and related-links grid. */
  short: string;
  /** One-paragraph statement of what the document covers; also the meta description. */
  summary: string;
  keywords: string[];
  sections: LegalSection[];
};

/**
 * The groups the hub page organises the set into. A reader arriving at the
 * Trust Center wants one of five things — the contract, what happens to their
 * data, the rules of conduct, the rights machinery, or how the work is made —
 * and a flat list of thirty titles serves none of them.
 */
export type LegalGroup =
  | "agreement"
  | "privacy"
  | "conduct"
  | "rights"
  | "transparency";

export type LegalDoc = {
  slug: string;
  group: LegalGroup;
  /** ISO date (YYYY-MM-DD) this document's text last changed. */
  updated: string;
  /**
   * Sibling documents surfaced at the foot of the page. Curated per document
   * rather than derived from the group: the pairings that actually help a
   * reader cross group boundaries (Copyright → DMCA → Content Removal).
   */
  related: string[];
  content: Record<Language, LegalDocContent>;
};
