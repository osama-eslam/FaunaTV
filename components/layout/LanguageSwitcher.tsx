"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
import { useLanguage } from "@/lib/i18n/language";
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
 * On old unprefixed routes there is no [lang] segment to navigate within,
 * so it keeps today's exact behavior: flip the stored preference in place
 * via useLanguage's setLanguage, no navigation.
 */
export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLanguage } = useLanguage();
  const t = useT();
  const params = useParams<{ lang?: string }>();
  const pathname = usePathname();
  const router = useRouter();

  const handleSelect = (code: "ar" | "en") => {
    const currentUrlLang = params.lang === "en" || params.lang === "ar" ? params.lang : null;
    if (!currentUrlLang) {
      setLanguage(code);
      return;
    }
    const rest = pathname.slice(`/${currentUrlLang}`.length);
    const { search, hash } = window.location;
    router.replace(`/${code}${rest}${search}${hash}`);
  };

  return (
    <div
      role="group"
      aria-label={t.header.languageAria}
      className={`inline-flex shrink-0 items-center gap-0.5 rounded-full border border-white/15 bg-white/[0.04] p-1 backdrop-blur-md ${className}`}
    >
      {OPTIONS.map((option) => {
        const isActive = option.code === lang;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => handleSelect(option.code)}
            aria-pressed={isActive}
            className={`rounded-full px-3 py-1.5 text-[11px] font-bold tracking-[0.08em] transition-all duration-300 ease-[var(--ease-cine)] ${
              isActive
                ? "bg-accent-gold text-background shadow-[0_0_16px_-4px_rgba(201,169,106,0.5)]"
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
