/**
 * Session-stable seeded randomization — every visit (new tab/session) sees a
 * slightly different order, but re-renders and re-navigations within the
 * same tab never reshuffle, since the seed lives in sessionStorage for the
 * lifetime of that tab.
 */

const SEED_KEY = "wl:seed";

let cachedSeed: number | null = null;

function getSessionSeed(): number {
  if (cachedSeed !== null) return cachedSeed;
  if (typeof window === "undefined") return 1;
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

/** Deterministic PRNG (mulberry32) — same seed always produces the same sequence. */
function mulberry32(seed: number): () => number {
  let a = seed;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Small string→int hash, used to decorrelate shuffles across different lists sharing the same session seed. */
export function hashSalt(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (Math.imul(31, hash) + input.charCodeAt(i)) | 0;
  }
  return hash;
}

/** Fisher-Yates shuffle, seeded per-session (optionally salted per-list). */
export function seededShuffle<T>(items: T[], salt = 0): T[] {
  const rng = mulberry32(getSessionSeed() + salt);
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Keeps every `isPinned` item in front (their existing relative order), shuffles the rest. */
export function shuffleTail<T>(
  items: T[],
  isPinned: (item: T) => boolean,
  salt = 0
): T[] {
  const pinned = items.filter(isPinned);
  const rest = items.filter((item) => !isPinned(item));
  return [...pinned, ...seededShuffle(rest, salt)];
}

/** Picks a stable-per-session random item from a candidate list. */
export function seededPick<T>(items: T[], salt = 0): T | null {
  if (items.length === 0) return null;
  const rng = mulberry32(getSessionSeed() + salt);
  return items[Math.floor(rng() * items.length)];
}
