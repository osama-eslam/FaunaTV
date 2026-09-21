"use client";

import { useSyncExternalStore } from "react";
import { SERVER_SEED } from "@/lib/randomize";

/**
 * Session-stable seeded randomization — every visit (new tab/session) sees a
 * slightly different order, but re-renders and re-navigations within the same
 * tab never reshuffle, since the seed lives in sessionStorage for the lifetime
 * of that tab.
 *
 * Split out of lib/randomize.ts, which the server now imports for the pure
 * shuffles: a module importing `useSyncExternalStore` cannot be reached from a
 * Server Component at all, whether or not the hook is called.
 */

const SEED_KEY = "wl:seed";

let cachedSeed: number | null = null;

function getSessionSeed(): number {
  if (cachedSeed !== null) return cachedSeed;
  try {
    const stored = window.sessionStorage.getItem(SEED_KEY);
    if (stored) {
      cachedSeed = Number(stored);
      return cachedSeed;
    }
  } catch {
    // sessionStorage unavailable (private browsing, etc.) — fall through.
  }
  const fresh = Math.floor(Math.random() * 2 ** 31);
  cachedSeed = fresh;
  try {
    window.sessionStorage.setItem(SEED_KEY, String(fresh));
  } catch {
    // Best-effort persistence only.
  }
  return fresh;
}

const subscribeNever = () => () => {};

/**
 * The shuffle seed for this render. React uses SERVER_SEED on the server and
 * while hydrating, so the first client render matches the HTML exactly, then
 * re-renders once with the tab's own seed. Mounts after hydration (client
 * navigations) get the tab's seed straight away.
 */
export function useSessionSeed(): number {
  return useSyncExternalStore(subscribeNever, getSessionSeed, () => SERVER_SEED);
}
