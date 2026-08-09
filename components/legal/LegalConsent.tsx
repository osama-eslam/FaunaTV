"use client";

import Link from "@/components/ui/Link";
import { legalPath } from "@/lib/legal/paths";
import { useT } from "@/lib/i18n/useT";

/**
 * The consent gate shown before account creation and before payment.
 *
 * Both moments need the same three things — the same documents, the same
 * wording, the same blocking behaviour — so they share one control. Two
 * hand-written checkboxes would have been two chances for the signup text and
 * the checkout text to disagree about what the user just agreed to, which is
 * precisely the disagreement a consent record has to survive.
 *
 * ------------------------------------------------------------------
 * Why the acknowledgement sentence is in the label, not just the link
 * ------------------------------------------------------------------
 * The label does not stop at "I agree to the Terms". It states the one
 * proposition most likely to be misunderstood — that Premium buys the FaunaTV
 * service and not a third-party video — in the sentence the user is ticking.
 * A term that reverses a reasonable expectation about what is being sold has
 * to be visible at the moment of consent, not merely reachable through a link
 * from it; a link alone is far weaker evidence that it was brought home.
 *
 * ------------------------------------------------------------------
 * Why `legalPath` and not the registry
 * ------------------------------------------------------------------
 * lib/legal/registry.ts imports the full text of every policy in both
 * languages. Importing it here would pull the entire corpus into the browser
 * bundle for the signup and pricing pages. `lib/legal/paths` exists for
 * exactly this — see the note at the top of that file.
 *
 * The consequence is that the link *labels* come from lib/i18n/strings.ts
 * rather than from each document's own `short` title, so the two can drift.
 * They are the titles a user is agreeing to, so if a document is retitled,
 * update `legalConsent.docs` with it.
 */

/** The documents a user accepts at both gates, in the order they are named. */
const CONSENT_SLUGS = {
  terms: "terms",
  privacy: "privacy",
  premiumScope: "premium-subscription-scope",
} as const;

export default function LegalConsent({
  checked,
  onChange,
  /** Which moment this is — only the opening clause differs. */
  context,
  /** Set once a submit has been attempted without consent. */
  showError = false,
  id = "legal-consent",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  context: "register" | "checkout";
  showError?: boolean;
  id?: string;
}) {
  const t = useT();
  const c = t.legalConsent;

  const links = (
    <>
      <Link
        href={legalPath(CONSENT_SLUGS.terms)}
        target="_blank"
        rel="noopener"
        className="font-semibold text-accent-gold underline underline-offset-2 hover:text-accent-gold-bright"
      >
        {c.docs.terms}
      </Link>
      {c.separator}
      <Link
        href={legalPath(CONSENT_SLUGS.privacy)}
        target="_blank"
        rel="noopener"
        className="font-semibold text-accent-gold underline underline-offset-2 hover:text-accent-gold-bright"
      >
        {c.docs.privacy}
      </Link>
      {c.lastSeparator}
      <Link
        href={legalPath(CONSENT_SLUGS.premiumScope)}
        target="_blank"
        rel="noopener"
        className="font-semibold text-accent-gold underline underline-offset-2 hover:text-accent-gold-bright"
      >
        {c.docs.premiumScope}
      </Link>
    </>
  );

  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          // Deliberately not `required`. The native constraint aborts form
          // submission before onSubmit runs, so the caller's own localized
          // message would never appear — and the checkout gate is a button
          // with no form at all, which the attribute could not cover anyway.
          // Both callers block on the value explicitly instead.
          aria-describedby={showError ? `${id}-error` : undefined}
          aria-invalid={showError || undefined}
          className={`mt-[3px] h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent-gold)] ${
            showError ? "outline outline-2 outline-offset-2 outline-red-400/70" : ""
          }`}
        />
        <span className="text-[12.5px] leading-[1.85] text-neutral-400">
          {context === "register" ? c.registerLead : c.checkoutLead} {links}
          {c.suffix}
        </span>
      </label>

      {showError && (
        <p id={`${id}-error`} role="alert" className="mt-2 ps-7 text-[12.5px] text-red-300">
          {c.required}
        </p>
      )}
    </div>
  );
}
