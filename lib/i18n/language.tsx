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
import { dirFor } from "./dir";

export type Language = "ar" | "en";

export const LANGUAGE_STORAGE_KEY = "wl:lang";

// Re-exported so the many existing `from "@/lib/i18n/language"` imports keep
// working; the implementation lives in a non-client module so Server
// Components (the root layout) can call it during SSR. See ./dir.
export { dirFor };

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

/* ------------------------------------------------------------------ */
/* External store — a module-level singleton read/written outside of   */
/* React, subscribed to via useSyncExternalStore. This is the React-    */
/* recommended way to read state that lives outside React (localStorage,*/
/* navigator) without a setState-in-an-effect render cascade.           */
/*                                                                      */
/* It is now only a fallback for a LanguageProvider mounted without an  */
/* explicit `lang`; the language a page renders in comes from its URL.  */
/* Its other job is persistence: setLanguage() records the reader's     */
/* choice here, and LanguagePreferenceRedirect honours it on their next */
/* visit. The blocking boot script that used to patch <html lang>/<dir> */
/* from this store is gone — the root layout now renders both correctly */
/* server-side, so the script could only have fought it.                */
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

/**
 * `lang` is passed down from the route's Server Component (app/[lang]/layout.tsx),
 * which read it from the URL segment. Passing it beats deriving it here from
 * `useParams()`: Arabic URLs are served by an internal rewrite (`/legend/x` →
 * `/ar/legend/x`, see next.config.ts), so a params-derived language depends on
 * whether the client router reports the pre- or post-rewrite path — and if the
 * two ever disagreed, the server and the browser would render different
 * languages into the same markup. An explicit prop travels in the RSC payload
 * and is identical on both sides by construction.
 *
 * Omitting it (the /super-admin tree passes its own) falls back to the
 * localStorage/browser-detection store.
 */
export function LanguageProvider({
  lang: langProp,
  children,
}: {
  lang?: Language;
  children: ReactNode;
}) {
  const storedLang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const lang = langProp ?? storedLang;

  // The <html> element is rendered by the root layout with this same language,
  // so this only has to catch the store-driven branch and any in-place change.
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
