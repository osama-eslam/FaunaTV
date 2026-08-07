"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/ui/Link";
import { Button } from "@/components/ui/Button";
import { CloseIcon } from "@/components/ui/Icon";
import { useT } from "@/lib/i18n/useT";
import { useConsent } from "./ConsentProvider";

/**
 * The consent banner and its preferences dialog.
 *
 * Two accessibility properties are load-bearing here and are the reason this
 * is hand-built rather than a generic modal:
 *
 *  - The banner is a `role="region"`, not a `role="dialog"`. It does not trap
 *    focus and does not block the page. A consent notice that traps a screen
 *    reader before the visitor has read a word of the site is a worse
 *    experience than the tracking it asks about.
 *  - The preferences dialog *is* modal, so it does trap focus, restores focus
 *    to whatever opened it on close, and closes on Escape.
 *
 * Accept and Reject are given equal visual weight. A "reject" styled as a
 * faint link next to a prominent "accept" is precisely the dark pattern that
 * makes consent invalid under GDPR — the choice has to be genuinely free.
 */

function PreferencesDialog({ onClose }: { onClose: () => void }) {
  const t = useT();
  const consent = useConsent();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [advertising, setAdvertising] = useState<boolean>(
    consent?.consent?.advertising === "granted"
  );

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  if (!consent) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center">
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="consent-dialog-title"
        tabIndex={-1}
        className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/12 bg-[#111] p-6 shadow-2xl focus:outline-none md:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            id="consent-dialog-title"
            className="font-heading text-xl font-black text-white md:text-2xl"
          >
            {t.consent.dialogTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.consent.dialogClose}
            className="shrink-0 rounded-full border border-white/12 p-2 text-neutral-400 transition-colors duration-300 hover:border-accent-gold/40 hover:text-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-400">
          {t.consent.dialogIntro}
        </p>

        <div className="mt-6 space-y-3">
          {/* Essential — shown as a locked control rather than hidden, so the
              reader can see what runs regardless of their choice. */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <div className="flex items-center justify-between gap-4">
              <p className="font-heading text-[15px] font-bold text-white">
                {t.consent.essentialTitle}
              </p>
              <span className="shrink-0 rounded-full border border-white/12 px-3 py-1 text-[11px] font-semibold text-neutral-400">
                {t.consent.alwaysOn}
              </span>
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-neutral-500">
              {t.consent.essentialBody}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <div className="flex items-center justify-between gap-4">
              <p className="font-heading text-[15px] font-bold text-white">
                {t.consent.analyticsTitle}
              </p>
              <span className="shrink-0 rounded-full border border-white/12 px-3 py-1 text-[11px] font-semibold text-neutral-400">
                {t.consent.alwaysOn}
              </span>
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-neutral-500">
              {t.consent.analyticsBody}
            </p>
          </div>

          <label className="flex cursor-pointer gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-colors duration-300 hover:border-accent-gold/30 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent-gold/60">
            <input
              type="checkbox"
              checked={advertising}
              onChange={(e) => setAdvertising(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-gold)] focus-visible:outline-none"
            />
            <span className="min-w-0">
              <span className="block font-heading text-[15px] font-bold text-white">
                {t.consent.advertisingTitle}
              </span>
              <span className="mt-2 block text-[13px] leading-relaxed text-neutral-500">
                {t.consent.advertisingBody}
              </span>
            </span>
          </label>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/legal/cookies"
            className="rounded-md text-[13px] font-medium text-accent-gold underline decoration-accent-gold/35 underline-offset-4 transition-colors duration-300 hover:decoration-accent-gold"
          >
            {t.consent.readPolicy}
          </Link>
          <Button
            variant="accent"
            size="sm"
            onClick={() => consent.decide(advertising ? "granted" : "denied")}
          >
            {t.consent.savePreferences}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function ConsentBanner() {
  const t = useT();
  const consent = useConsent();

  if (!consent) return null;

  const { ready, consent: record, preferencesOpen, decide, openPreferences, closePreferences } =
    consent;

  // Nothing consent-dependent renders until the stored record has been read,
  // so a returning visitor never sees the banner flash after hydration.
  const showBanner = ready && record === null;

  return (
    <>
      {showBanner && (
        <div
          role="region"
          aria-label={t.consent.bannerAria}
          className="fixed inset-x-0 bottom-0 z-[90] p-4 md:p-6"
        >
          <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 rounded-3xl border border-white/12 bg-[#0f0f0f]/95 p-6 shadow-2xl backdrop-blur-xl md:flex-row md:items-center md:gap-8 md:p-7">
            <div className="min-w-0 flex-1">
              <p className="font-heading text-base font-black text-white">
                {t.consent.bannerTitle}
              </p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-neutral-400">
                {t.consent.bannerBody}{" "}
                <Link
                  href="/legal/cookies"
                  className="rounded-md font-medium text-accent-gold underline decoration-accent-gold/35 underline-offset-4 transition-colors duration-300 hover:decoration-accent-gold"
                >
                  {t.consent.readPolicy}
                </Link>
              </p>
            </div>

            {/* Equal weight on accept and reject — see the note above. */}
            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row md:flex-col lg:flex-row">
              <Button variant="accent" size="sm" onClick={() => decide("granted")}>
                {t.consent.acceptAll}
              </Button>
              <Button variant="secondary" size="sm" onClick={() => decide("denied")}>
                {t.consent.rejectAll}
              </Button>
              <Button variant="ghost" size="sm" onClick={openPreferences}>
                {t.consent.managePreferences}
              </Button>
            </div>
          </div>
        </div>
      )}

      {preferencesOpen && <PreferencesDialog onClose={closePreferences} />}
    </>
  );
}
