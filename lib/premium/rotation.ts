/**
 * Rotation for the Premium collection — a different centrepiece and a different
 * running order over time, rather than one arrangement frozen at build.
 *
 * ------------------------------------------------------------------
 * Why this runs on the server, and not in the browser
 * ------------------------------------------------------------------
 * The obvious implementation is to shuffle after mount. It is wrong here, and
 * the reason is worth recording because it is not visible from the call site.
 *
 * /premium/collection is prerendered (`●` in the build output). A shuffle
 * chosen during render on the client cannot match the HTML the server already
 * produced, so the order has to change *after* hydration — and the centrepiece
 * is a full-width hero image. The visitor would watch it swap to a different
 * legend a beat after the page settled, and the `priority` preload would have
 * fetched the wrong image at full size on the way there. On a page whose whole
 * job is to look considered, that reads as a bug.
 *
 * Rotating during rendering avoids all of it: the HTML is already correct, the
 * hero preload points at the image actually shown, and there is no second
 * arrangement for anyone to see arrive. The page pairs this with a short
 * `revalidate`, so the arrangement is regenerated on a timer instead of per
 * request — which keeps the page cacheable and keeps one Supabase read serving
 * many visitors, rather than one per visit.
 */

/**
 * A seed for one arrangement.
 *
 * Not cryptographic and does not need to be — this decides which poster leads a
 * marketing page. `Math.random` is exactly the right tool.
 */
export function rotationSeed(): number {
  return Math.floor(Math.random() * 2_147_483_647) + 1;
}

/**
 * mulberry32 — a small, fast, well-distributed 32-bit PRNG.
 *
 * Seeded rather than calling `Math.random` inside the shuffle so that one seed
 * fully determines one arrangement. That makes a surprising order reproducible
 * from its seed rather than unexplainable, which matters the first time someone
 * asks why the same legend led twice in a row.
 */
function mulberry32(a: number): () => number {
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * A seeded Fisher-Yates shuffle.
 *
 * Returns a new array; the input is left untouched because it is the caller's
 * slice of the shared home feed, and reordering it in place would reorder the
 * shelves every other surface builds from those same rows.
 */
export function shuffled<T>(items: readonly T[], seed: number): T[] {
  const out = items.slice();
  if (out.length < 2) return out;

  const random = mulberry32(seed);
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
