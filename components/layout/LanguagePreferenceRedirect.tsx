"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LANGUAGE_STORAGE_KEY, type Language } from "@/lib/i18n/language";
import { localizePathname } from "@/lib/i18n/href";

/**
 * Sends a returning reader back to the language they picked last time.
 *
 * The URL is now the sole authority for which language a page renders in —
 * that is what lets a shared link preview correctly and what keeps one URL
 * from serving two different languages to crawlers. The cost is that someone
 * who chose English and later opens a bare `faunatv.com` link would land in
 * Arabic, which is a regression from the old localStorage-wins behaviour.
 *
 * This restores it without reintroducing the SEO problem, because it fires
 * **only when an explicit choice was stored** — i.e. only after someone has
 * actually used the language switcher. A crawler has empty localStorage on
 * every visit, so it never sees a redirect and always indexes exactly the
 * language the URL promises. Browser language is deliberately NOT consulted
 * here: Googlebot reports English, and honouring that would have bounced it
 * off every Arabic URL on the site.
 */
export default function LanguagePreferenceRedirect({ lang }: { lang: Language }) {
  const router = useRouter();

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    } catch {
      return; // Private browsing / storage disabled — nothing to honour.
    }
    if (stored !== "ar" && stored !== "en") return;
    if (stored === lang) return;

    const { pathname, search, hash } = window.location;
    router.replace(`${localizePathname(pathname, stored)}${search}${hash}`);
  }, [lang, router]);

  return null;
}
