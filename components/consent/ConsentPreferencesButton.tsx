"use client";

import { useT } from "@/lib/i18n/useT";
import { useConsent } from "./ConsentProvider";

/**
 * Reopens the cookie preferences dialog, and shows the decision currently in
 * force.
 *
 * GDPR Article 7(3) requires withdrawing consent to be as easy as giving it,
 * which in practice means a persistent control — not a one-time banner that
 * disappears forever once dismissed. This lives in the footer of every page.
 *
 * Renders nothing outside a ConsentProvider (the admin tree has no provider),
 * and nothing until the stored decision has been read, so the label never
 * flips from "off" to "on" a frame after hydration.
 */
export default function ConsentPreferencesButton() {
  const t = useT();
  const consent = useConsent();

  if (!consent || !consent.ready) return null;

  const granted = consent.consent?.advertising === "granted";

  return (
    <button
      type="button"
      onClick={consent.openPreferences}
      className="group inline-flex items-center gap-2 rounded-md text-sm text-neutral-400 transition-colors duration-300 hover:text-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60"
    >
      {t.consent.footerButton}
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${
          granted
            ? "border-accent-gold/35 text-accent-gold/90"
            : "border-white/15 text-neutral-500"
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full ${granted ? "bg-accent-gold" : "bg-neutral-600"}`}
        />
        {granted ? t.consent.statusGranted : t.consent.statusDenied}
      </span>
    </button>
  );
}
