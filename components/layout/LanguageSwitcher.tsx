"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLanguage } from "@/lib/i18n/language";
import { localizePathname } from "@/lib/i18n/href";
import { useT } from "@/lib/i18n/useT";

const OPTIONS: { code: "ar" | "en"; label: string; name: string }[] = [
  { code: "ar", label: "ع", name: "العربية" },
  { code: "en", label: "EN", name: "English" },
];

/** The short code, each in the face that suits its script. */
function Code({ code, label }: { code: "ar" | "en"; label: string }) {
  return code === "ar" ? (
    <span lang="ar" className="font-heading text-[1.05rem] leading-none font-bold">
      {label}
    </span>
  ) : (
    <span lang="en" className="font-luxe text-[0.7rem] leading-none font-bold tracking-[0.08em]">
      {label}
    </span>
  );
}

/**
 * A simple, professional AR/EN pill toggle (see lib/i18n).
 *
 * On /en/... and /ar/... routes the URL is the source of truth (see
 * lib/i18n/language.tsx), so switching navigates to the sibling locale for
 * the SAME page — pathname, query string, and hash all preserved. `search`/
 * `hash` are read from `window.location` at click-time rather than via
 * useSearchParams(), specifically to avoid that hook's Suspense-boundary
 * requirement, since this component renders inside Header on every page.
 *
 * Switching to English always lands on a real /en/... URL, and switching to
 * Arabic always lands on the unprefixed one. That matters beyond navigation:
 * a shared link is the only thing a social scraper ever sees, and it runs no
 * JavaScript and carries none of the reader's localStorage. While the choice
 * lived only in browser storage, someone reading in English copied a URL
 * indistinguishable from the Arabic one, so WhatsApp previewed it in Arabic.
 * The stored preference is still updated, so unprefixed routes and anything
 * outside the [lang] tree keep rendering in the chosen language.
 */
export default function LanguageSwitcher({
  className = "",
  variant = "orb",
}: {
  className?: string;
  /** `orb` for the header (a menu behind a round control), `list` for the mobile panel. */
  variant?: "orb" | "list";
}) {
  const { lang, setLanguage } = useLanguage();
  const t = useT();
  const pathname = usePathname();
  const router = useRouter();

  const handleSelect = (code: "ar" | "en") => {
    if (code === lang) return;

    // `search`/`hash` come from window.location at click-time rather than
    // useSearchParams(), to avoid that hook's Suspense-boundary requirement —
    // this component renders inside Header on every page.
    const { search, hash } = window.location;

    // The prefix is read off the pathname, never off useParams().lang. Arabic
    // URLs are rewritten to /ar/... internally (see next.config.ts), so
    // params.lang is "ar" on a URL with no /ar in it — the previous code
    // trusted it and sliced three characters off /legend/simba.
    const target = localizePathname(pathname, code);

    setLanguage(code);
    router.push(`${target}${search}${hash}`);
  };

  if (variant === "list") {
    return (
      <div role="group" aria-label={t.header.languageAria} className={`flex gap-2 ${className}`}>
        {OPTIONS.map((option) => {
          const isActive = option.code === lang;
          return (
            <button
              key={option.code}
              type="button"
              lang={option.code}
              onClick={() => handleSelect(option.code)}
              aria-pressed={isActive}
              className={`${isActive ? "chip-luxe-active" : "chip-luxe"} rounded-full px-5 py-2 text-sm font-semibold`}
            >
              {option.name}
            </button>
          );
        })}
      </div>
    );
  }

  return <LanguageMenu className={className} lang={lang} label={t.header.languageAria} onSelect={handleSelect} />;
}

function LanguageMenu({
  className,
  lang,
  label,
  onSelect,
}: {
  className: string;
  lang: "ar" | "en";
  label: string;
  onSelect: (code: "ar" | "en") => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const current = OPTIONS.find((option) => option.code === lang) ?? OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        className="icon-orb"
      >
        <Code code={current.code} label={current.label} />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={label}
          className="glass-luxe glass-luxe-dark lang-menu absolute top-[calc(100%+12px)] end-0 z-50 w-48 rounded-2xl p-1.5"
        >
          {OPTIONS.map((option) => {
            const isActive = option.code === lang;
            return (
              <button
                key={option.code}
                type="button"
                role="menuitemradio"
                aria-checked={isActive}
                lang={option.code}
                onClick={() => {
                  setOpen(false);
                  onSelect(option.code);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start text-sm font-semibold transition-colors duration-300 ${
                  isActive ? "bg-accent-gold/[0.12] text-accent-gold-bright" : "text-neutral-300 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                    isActive ? "border-accent-gold/50 text-accent-gold-bright" : "border-white/10 text-neutral-400"
                  }`}
                >
                  <Code code={option.code} label={option.label} />
                </span>
                <span className="flex-1">{option.name}</span>
                {isActive && (
                  <svg viewBox="0 0 24 24" className="h-4 w-4 text-accent-gold-bright" fill="none" aria-hidden="true">
                    <path d="m5 12.5 4.2 4.2L19 7" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
