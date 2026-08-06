import type { Language } from "./language";

/**
 * Deliberately its own module rather than living in language.tsx: that file is
 * `"use client"`, so anything imported from it into a Server Component becomes
 * a client reference that throws when called during SSR. The root layout needs
 * this on the server to put the right `dir` on <html>.
 */
export function dirFor(lang: Language): "rtl" | "ltr" {
  return lang === "ar" ? "rtl" : "ltr";
}
