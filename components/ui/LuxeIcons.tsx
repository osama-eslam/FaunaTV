/**
 * The chrome's own icon set — fine 1.4px strokes with a single gold accent
 * each, drawn for the header orbs. The base `Icon.tsx` set stays as it is for
 * dense UI; these are for the few controls that sit next to the wordmark.
 */

type P = { className?: string };
const S = 1.4;

/** A lens with a small four-point glint on its rim. */
export function LuxeSearchIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth={S} />
      <path d="M15.5 15.5 20.5 20.5" stroke="currentColor" strokeWidth={S * 1.4} strokeLinecap="round" />
      <path
        className="text-accent-gold-bright"
        d="M8 6.2c.2 1 .5 1.3 1.5 1.5-1 .2-1.3.5-1.5 1.5-.2-1-.5-1.3-1.5-1.5 1-.2 1.3-.5 1.5-1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** A bust inside a laurel-like arc — a member, not a generic avatar. */
export function LuxeUserIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="9" r="3.4" stroke="currentColor" strokeWidth={S} />
      <path d="M5.8 19.2c1.2-3 3.5-4.4 6.2-4.4s5 1.4 6.2 4.4" stroke="currentColor" strokeWidth={S} strokeLinecap="round" />
      <path
        className="text-accent-gold-bright"
        d="M3.6 13.5a8.8 8.8 0 0 1 1.9-8.2M20.4 13.5a8.8 8.8 0 0 0-1.9-8.2"
        stroke="currentColor"
        strokeWidth={S}
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Two rules of unequal length and a gold point — a menu that reads as type. */
export function LuxeMenuIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 8.5h16" stroke="currentColor" strokeWidth={S} strokeLinecap="round" />
      <path d="M9 15.5h11" stroke="currentColor" strokeWidth={S} strokeLinecap="round" />
      <circle className="text-accent-gold-bright" cx="4.8" cy="15.5" r="1.3" fill="currentColor" />
    </svg>
  );
}

/** A globe with a single gold meridian. */
export function LuxeGlobeIcon({ className = "h-4 w-4" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth={S} />
      <path d="M3.5 12h17M12 3.5c2.4 2.4 3.4 5.2 3.4 8.5s-1 6.1-3.4 8.5" stroke="currentColor" strokeWidth={S} strokeLinecap="round" />
      <path
        className="text-accent-gold-bright"
        d="M12 3.5c-2.4 2.4-3.4 5.2-3.4 8.5s1 6.1 3.4 8.5"
        stroke="currentColor"
        strokeWidth={S}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LuxeCloseIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" stroke="currentColor" strokeWidth={S} strokeLinecap="round" />
    </svg>
  );
}
