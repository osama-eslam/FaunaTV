"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import NextLink from "next/link";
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
 * the SAME page — pathname, query string, and hash all preserved.
 *
 * ---------------------------------------------------------------------------
 * WHY THESE ARE ANCHORS AND NOT BUTTONS
 * ---------------------------------------------------------------------------
 * Every option here used to be a `<button>` that called `router.push()`. The
 * navigation worked, but it meant there was **no `<a href>` anywhere on the
 * site pointing from the Arabic tree into the English one** — not in the
 * header, not in the footer, nowhere. The only routes into `/en` were the
 * hreflang annotations and the sitemap, which are the two weakest discovery
 * signals there are, while the Arabic tree was reachable through thousands of
 * real anchors.
 *
 * Crawlers weight a corpus largely by the internal links pointing at it, and a
 * data pipeline that does not execute JavaScript — which is most of them,
 * including most AI crawlers — saw a monolingual Arabic site. Rendering the
 * inactive language as a real `next/link` anchor is what opens the front door,
 * and it costs nothing: the click still routes client-side, and the stored
 * preference is still written in `onClick`.
 *
 * `hrefLang` on the anchor is the matching machine-readable annotation, and
 * `lang` keeps a screen reader pronouncing "العربية" in Arabic.
 *
 * `search`/`hash` are deliberately NOT carried into the href. They are only
 * knowable at click time (reading them during render would need
 * useSearchParams(), whose Suspense boundary this component cannot take —
 * it renders inside Header on every page), and a crawlable anchor should point
 * at the clean sibling URL anyway. The click handler restores them so a reader
 * switching language on page 3 of a filtered listing stays where they were.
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

  /**
   * The sibling URL for one language.
   *
   * The prefix is read off the pathname, never off useParams().lang. Arabic
   * URLs are rewritten to /ar/... internally (see next.config.ts), so
   * params.lang is "ar" on a URL with no /ar in it — code that trusted it and
   * sliced three characters off /legend/simba turned it into gend/simba.
   */
  const hrefFor = (code: "ar" | "en") => localizePathname(pathname, code);

  /**
   * Records the choice, and re-attaches the query string and hash the anchor
   * could not know about. Returning `false` from the caller is not needed —
   * when there is something to preserve the default navigation is replaced,
   * otherwise the anchor's own navigation is left to proceed.
   */
  const handleSelect = (code: "ar" | "en", event: React.MouseEvent<HTMLAnchorElement>) => {
    setLanguage(code);
    const { search, hash } = window.location;
    if (!search && !hash) return; // Let the anchor navigate normally.
    event.preventDefault();
    window.location.assign(`${hrefFor(code)}${search}${hash}`);
  };

  if (variant === "list") {
    return (
      <div role="group" aria-label={t.header.languageAria} className={`flex gap-2 ${className}`}>
        {OPTIONS.map((option) => {
          const isActive = option.code === lang;
          // The active language is not a link to itself — a self-referencing
          // anchor is noise in the link graph and a trap for keyboard users.
          return isActive ? (
            <span
              key={option.code}
              lang={option.code}
              aria-current="true"
              className="chip-luxe-active rounded-full px-5 py-2 text-sm font-semibold"
            >
              {option.name}
            </span>
          ) : (
            <NextLink
              key={option.code}
              href={hrefFor(option.code)}
              lang={option.code}
              hrefLang={option.code}
              onClick={(event) => handleSelect(option.code, event)}
              className="chip-luxe rounded-full px-5 py-2 text-sm font-semibold"
            >
              {option.name}
            </NextLink>
          );
        })}
      </div>
    );
  }

  return (
    <LanguageMenu
      className={className}
      lang={lang}
      label={t.header.languageAria}
      hrefFor={hrefFor}
      onSelect={handleSelect}
    />
  );
}

function LanguageMenu({
  className,
  lang,
  label,
  hrefFor,
  onSelect,
}: {
  className: string;
  lang: "ar" | "en";
  label: string;
  hrefFor: (code: "ar" | "en") => string;
  onSelect: (code: "ar" | "en", event: React.MouseEvent<HTMLAnchorElement>) => void;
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
          {/*
            Anchors, so a language choice can be middle-clicked, opened in a
            new tab and copied like any other link. This menu is only in the
            DOM while it is open, so it is NOT what makes the English tree
            crawlable — the always-rendered link in the footer is (see
            components/layout/Footer.tsx). Both exist on purpose.
          */}
          {OPTIONS.map((option) => {
            const isActive = option.code === lang;
            const content = (
              <>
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
              </>
            );
            const shared = `flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start text-sm font-semibold transition-colors duration-300 ${
              isActive
                ? "bg-accent-gold/[0.12] text-accent-gold-bright"
                : "text-neutral-300 hover:bg-white/[0.06] hover:text-white"
            }`;

            return isActive ? (
              <span
                key={option.code}
                role="menuitemradio"
                aria-checked
                lang={option.code}
                className={shared}
              >
                {content}
              </span>
            ) : (
              <NextLink
                key={option.code}
                role="menuitemradio"
                aria-checked={false}
                href={hrefFor(option.code)}
                lang={option.code}
                hrefLang={option.code}
                onClick={(event) => {
                  setOpen(false);
                  onSelect(option.code, event);
                }}
                className={shared}
              >
                {content}
              </NextLink>
            );
          })}
        </div>
      )}
    </div>
  );
}
