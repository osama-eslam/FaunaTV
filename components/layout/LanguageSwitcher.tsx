"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLanguage } from "@/lib/i18n/language";
import { localizePathname } from "@/lib/i18n/href";
import { useT } from "@/lib/i18n/useT";

const OPTIONS: { code: "ar" | "en"; label: string }[] = [
  { code: "ar", label: "AR" },
  { code: "en", label: "EN" },
];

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
export default function LanguageSwitcher({ className = "" }: { className?: string }) {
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

  return (
    <div
      role="group"
      aria-label={t.header.languageAria}
      className={`inline-flex shrink-0 items-center gap-0.5 rounded-full border border-edge-strong bg-white/[0.04] p-1 backdrop-blur-md ${className}`}
    >
      {OPTIONS.map((option) => {
        const isActive = option.code === lang;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => handleSelect(option.code)}
            aria-pressed={isActive}
            className={`rounded-full px-3 py-1.5 text-micro font-bold tracking-[0.08em] transition-all duration-300 ease-[var(--ease-cine)] ${
              isActive
                ? "bg-accent-gold text-background shadow-[0_0_16px_-4px_rgb(var(--accent-gold-rgb) / 0.5)]"
                : "text-neutral-400 hover:text-accent-gold"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
