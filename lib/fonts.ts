import {
  Reem_Kufi,
  Playfair_Display,
  IBM_Plex_Sans_Arabic,
  Michroma,
  Cinzel,
} from "next/font/google";

/**
 * Every web font the public site loads, declared once.
 *
 * This module exists because of how `next/font` turns a loader call into an
 * asset. Each call emits its own copy of every `@font-face` in the family,
 * under its own URLs, and the browser has no way to tell two identical copies
 * apart: it sees two `src` URLs and fetches both.
 *
 * The tree here owns three roots — app/[lang]/layout.tsx, global-error.tsx and
 * global-not-found.tsx, each with its own <html> — and all three used to
 * declare their faces independently. Their stylesheets ship in the same chunk,
 * so pages were downloading the same bytes several times over. One call per
 * face, imported by all three roots, is the fix.
 *
 * It also puts the preload decisions in one place. `next/font` preloads a
 * shared file if *any* caller asked it to, so a single `preload: true` left in
 * a rarely-rendered tree put that file on the critical path of every page.
 *
 * ## What `subsets` actually does
 *
 * It selects **what is preloaded, not what is emitted**. Every call ships the
 * whole family's `@font-face` set whatever is listed here; the subsets named
 * are the ones that additionally get a `<link rel="preload">`. Everything else
 * stays in the stylesheet and is fetched only when a glyph on the page needs
 * it.
 *
 * This is worth spelling out because reading it the other way costs real
 * bytes. Splitting the body face into an Arabic call and a Latin call — on the
 * assumption that each would carry only its own script — produced two full
 * copies of the family instead of two halves of one, and the page fetched
 * 136KB of Arabic weights twice over. Measured, not theorised: 16 font
 * requests for 12 distinct files.
 *
 * So there is exactly one call per family, and `subsets` names only what the
 * first viewport genuinely needs:
 *
 *   - the Arabic cuts of the body face and Reem Kufi, because Arabic is the
 *     default language and they set essentially every word above the fold;
 *   - Cinzel, because the monumental wordmark is the largest element in the
 *     hero and very likely the page's LCP.
 *
 * The Latin cuts of the body face still exist and still load — just on demand,
 * under `display: swap`, without a claim on the first viewport.
 */
/**
 * Headings, Arabic side of the stack (see `--font-heading` in globals.css).
 * A refined geometric Kufi, variable up to 700, which is what `font-black`
 * resolves to.
 */
export const reemKufi = Reem_Kufi({
  variable: "--font-heading-ar",
  subsets: ["arabic"],
  weight: "variable",
  display: "swap",
});

/**
 * Headings, Latin side — a high-contrast editorial serif, the register of
 * luxury print, with a true 900.
 *
 * `adjustFontFallback: false` is load-bearing: the generated metric fallback
 * is `local("Times New Roman")`, which carries Arabic glyphs on Windows and
 * would claim every Arabic heading before Reem Kufi was ever consulted.
 *
 * One variable file covers the 600-900 range four static cuts used to. Not
 * preloaded: on the default Arabic tree, headings are set in Reem Kufi and
 * this face is reached only for a stray Latin word.
 */
export const playfair = Playfair_Display({
  variable: "--font-heading-en",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: [],
});

/**
 * The instrument face — small Latin HUD labels only (REC · 4K, CTRL K), never
 * body or headings. Latin-only, which is why it is scoped to those labels and
 * not attached to `--font-heading`.
 *
 * Not preloaded: four decorative labels at 10px, three of them hidden below
 * the `md` breakpoint.
 */
export const michroma = Michroma({
  variable: "--font-wordmark",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: false,
});

/**
 * The brand face — FAUNATV itself. Roman inscriptional capitals, the
 * letterform family of luxury marques; Latin only, which is fine because the
 * wordmark is always Latin (see components/layout/Wordmark.tsx).
 *
 * One variable file in place of three static cuts, and the one accent face
 * that keeps its preload — see the note at the top of this module.
 */
export const cinzel = Cinzel({
  variable: "--font-luxe",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

/**
 * Body copy — IBM Plex Sans Arabic: a precise, highly legible text face whose
 * Arabic and Latin were drawn together, so mixed-language lines sit evenly.
 * One call carries both scripts (see the note above); `subsets` preloads only
 * the Arabic side.
 *
 * The family publishes no variable axis, so every weight is its own file.
 * Weight 300 is not here because nothing in the codebase renders `font-light`
 * or any 300.
 */
export const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-body",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Every face, for a root layout that needs them all on its <html>. */
export const FONT_VARIABLES = [
  reemKufi.variable,
  playfair.variable,
  plexArabic.variable,
  michroma.variable,
  cinzel.variable,
].join(" ");
