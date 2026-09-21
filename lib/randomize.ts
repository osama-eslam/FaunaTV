/**
 * Seeded, deterministic shuffling — the pure half.
 *
 * The seed itself is read through `useSessionSeed()` (lib/useSessionSeed.ts)
 * and passed in explicitly. The shuffles used to read it themselves, which
 * gave the server seed 1 and the browser a random one: every shelf hydrated
 * in a different order than the server had rendered, React discarded the
 * server HTML, and the whole page was rebuilt on the client — a hydration
 * error on every visit, and a long main-thread stall on a phone.
 *
 * `useSessionSeed` used to live here too, and its `useSyncExternalStore`
 * import made this whole module unreachable from a Server Component — which
 * matters now that the feed derivation runs on the server (lib/feed/build.ts
 * imports the shuffles below).
 */

/** What the server renders with, and what the client hydrates with. */
export const SERVER_SEED = 1;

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
export function seededShuffle<T>(items: T[], seed: number, salt = 0): T[] {
  const rng = mulberry32(seed + salt);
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
  seed: number,
  salt = 0
): T[] {
  const pinned = items.filter(isPinned);
  const rest = items.filter((item) => !isPinned(item));
  return [...pinned, ...seededShuffle(rest, seed, salt)];
}

/** Picks a stable-per-session random item from a candidate list. */
export function seededPick<T>(items: T[], seed: number, salt = 0): T | null {
  if (items.length === 0) return null;
  const rng = mulberry32(seed + salt);
  return items[Math.floor(rng() * items.length)];
}
