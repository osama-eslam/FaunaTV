import type { CSSProperties } from "react";

/**
 * The FAUNATV wordmark.
 *
 * ------------------------------------------------------------------
 * The treatment
 * ------------------------------------------------------------------
 * Set in Cinzel — Roman inscriptional capitals, the letterform family of
 * luxury marques — with the two halves finished to match the emblem: FAUNA in
 * polished chrome like the lion, TV in cast gold like the ring. A single
 * highlight travels across the whole mark every few seconds.
 *
 * `variant="monument"` is the home page's opening statement: the same mark at
 * display size, revealed letter by letter.
 *
 * ------------------------------------------------------------------
 * Why it is always Latin, on the Arabic site too
 * ------------------------------------------------------------------
 * Cinzel ships no Arabic glyphs, and a wordmark is a brand asset rather than a
 * translated string, so FAUNATV renders in both languages. The Arabic reading
 * stays available to assistive technology through `aria-label`.
 */

const FAUNA = ["F", "A", "U", "N", "A"];
const TV = ["T", "V"];

export default function Wordmark({
  className = "",
  /** The Arabic or English brand name, for assistive technology only. */
  label,
  variant = "inline",
}: {
  className?: string;
  label: string;
  variant?: "inline" | "monument";
}) {
  const monument = variant === "monument";

  return (
    <span
      // The visible glyphs are Latin regardless of page language. Without
      // this a screen reader in Arabic mode would try to pronounce "FAUNATV"
      // with Arabic phonetics.
      lang="en"
      dir="ltr"
      role="img"
      aria-label={label}
      className={`wordmark-luxe ${monument ? "wordmark-monument" : ""} ${className}`}
    >
      <span aria-hidden="true" className="relative inline-flex items-baseline">
        {monument ? (
          <>
            {FAUNA.map((ch, i) => (
              <span key={`f${i}`} className="wm-letter wm-chrome" style={{ "--i": i } as CSSProperties}>
                {ch}
              </span>
            ))}
            {TV.map((ch, i) => (
              <span
                key={`t${i}`}
                className="wm-letter wm-gold"
                style={{ "--i": FAUNA.length + i } as CSSProperties}
              >
                {ch}
              </span>
            ))}
          </>
        ) : (
          <>
            <span className="wm-chrome">FAUNA</span>
            <span className="wm-gold">TV</span>
          </>
        )}
        {/* The travelling highlight, laid exactly over the letters. */}
        <span className="wm-shine" aria-hidden="true">
          FAUNATV
        </span>
      </span>
    </span>
  );
}
