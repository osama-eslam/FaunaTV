"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { useParams } from "next/navigation";

export type Language = "ar" | "en";

export const LANGUAGE_STORAGE_KEY = "wl:lang";

export function dirFor(lang: Language): "rtl" | "ltr" {
  return lang === "ar" ? "rtl" : "ltr";
}

/** Browser language starting with "ar" → Arabic; everything else → English. */
export function detectBrowserLanguage(): Language {
  if (typeof navigator === "undefined") return "ar";
  const candidates = navigator.languages?.length ? navigator.languages : [navigator.language];
  const primary = (candidates?.[0] ?? "").toLowerCase();
  return primary.startsWith("ar") ? "ar" : "en";
}

function readStoredLanguage(): Language | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return stored === "ar" || stored === "en" ? stored : null;
  } catch {
    return null;
  }
}

/** Saved preference wins; otherwise fall back to browser detection. */
function resolveInitialLanguage(): Language {
  return readStoredLanguage() ?? detectBrowserLanguage();
}

function applyDocumentLanguage(lang: Language) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = lang;
  document.documentElement.dir = dirFor(lang);
}

/**
 * Inlined as a blocking script in the document head (see app/layout.tsx) so
 * the correct `lang`/`dir` land on <html> before first paint — the same
 * flash-prevention trick a dark-mode toggle uses, applied to text direction
 * instead of color scheme. Keep the detection order in sync with
 * resolveInitialLanguage() above.
 */
export const LANGUAGE_BOOT_SCRIPT = `(function(){try{var k=${JSON.stringify(
  LANGUAGE_STORAGE_KEY
)};var s=window.localStorage.getItem(k);var l=(s==="ar"||s==="en")?s:null;if(!l){var n=(navigator.languages&&navigator.languages[0])||navigator.language||"";l=n.toLowerCase().indexOf("ar")===0?"ar":"en";}document.documentElement.lang=l;document.documentElement.dir=l==="ar"?"rtl":"ltr";}catch(e){}})();`;

/* ------------------------------------------------------------------ */
/* External store — a module-level singleton read/written outside of   */
/* React, subscribed to via useSyncExternalStore. This is the React-    */
/* recommended way to read state that lives outside React (localStorage,*/
/* navigator) without a setState-in-an-effect render cascade: the store */
/* starts at the server's default ("ar", matching layout.tsx's static   */
/* <html lang="ar">) and useSyncExternalStore reconciles it against the */
/* real client value in the same commit that hydrates, no extra effect  */
/* or render needed.                                                    */
/* ------------------------------------------------------------------ */

let currentLang: Language = "ar";
let initialized = false;
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): Language {
  if (!initialized && typeof window !== "undefined") {
    initialized = true;
    currentLang = resolveInitialLanguage();
  }
  return currentLang;
}

function getServerSnapshot(): Language {
  return "ar";
}

function setLanguageGlobal(lang: Language) {
  currentLang = lang;
  initialized = true;
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Best-effort only (private browsing, quota, etc.).
  }
  applyDocumentLanguage(lang);
  emitChange();
}

type LanguageContextValue = {
  lang: Language;
  dir: "rtl" | "ltr";
  setLanguage: (lang: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Phase 2: when the current route has a /[lang]/ segment, that URL is the
  // source of truth — deterministic on both server and client via
  // useParams(), so no store read is needed for it at all. Routes with no
  // [lang] segment (old unprefixed routes, /super-admin) fall through to
  // the existing localStorage/browser-detection store below, unchanged.
  const params = useParams<{ lang?: string }>();
  const urlLang: Language | null =
    params.lang === "en" || params.lang === "ar" ? params.lang : null;
  const storedLang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const lang = urlLang ?? storedLang;

  // Keeps <html lang>/<dir> correct for whichever branch resolved `lang` —
  // needed because the root layout's <html> is static markup that
  // LANGUAGE_BOOT_SCRIPT only patches from localStorage/browser detection;
  // a URL-derived language (e.g. English served from an Arabic-browser
  // visit to /en/...) still needs dir="ltr" applied, or RTL/LTR layout and
  // text direction would mismatch the actual rendered language.
  useEffect(() => {
    applyDocumentLanguage(lang);
  }, [lang]);

  const setLanguage = useCallback((next: Language) => setLanguageGlobal(next), []);
  const value = useMemo(() => ({ lang, dir: dirFor(lang), setLanguage }), [lang, setLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
