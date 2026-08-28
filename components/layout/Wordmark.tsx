/**
 * The FAUNATV wordmark.
 *
 * ------------------------------------------------------------------
 * Why this is a component and not a CSS class
 * ------------------------------------------------------------------
 * The mark is two-toned — FAUNA in white, TV in the site's gold — so it is two
 * elements, not one string. Putting that in a component means the split lives
 * in one place instead of being re-typed at each of the four sites the logo
 * appears, where one of them would eventually get the colours the wrong way
 * round.
 *
 * ------------------------------------------------------------------
 * Why it is always Latin, on the Arabic site too
 * ------------------------------------------------------------------
 * Not a style preference — a constraint. Michroma ships no Arabic glyphs, so
 * "فاونا تيفي" set in it would fall back to whatever the browser picks, which
 * is the one outcome worse than leaving it alone.
 *
 * A wordmark is a brand asset rather than a translated string, and the supplied
 * artwork is Latin, so rendering FAUNATV in both languages matches both the
 * artwork and normal practice. The Arabic reading stays available to assistive
 * technology through `aria-label`, so nothing is lost to a screen reader.
 */

export default function Wordmark({
  className = "",
  /** The Arabic or English brand name, for assistive technology only. */
  label,
}: {
  className?: string;
  label: string;
}) {
  return (
    <span
      // The visible glyphs are Latin regardless of page language, so the span
      // is marked as such. Without it a screen reader in Arabic mode would try
      // to pronounce "FAUNATV" with Arabic phonetics.
      lang="en"
      dir="ltr"
      aria-label={label}
      className={`font-wordmark inline-flex items-baseline whitespace-nowrap tracking-[0.06em] ${className}`}
    >
      {/* aria-hidden: the accessible name comes from the label above, and
          without this a screen reader would read the mark twice. */}
      <span aria-hidden="true">FAUNA</span>
      <span aria-hidden="true" className="text-accent-gold">
        TV
      </span>
    </span>
  );
}
