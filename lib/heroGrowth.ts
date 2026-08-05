/**
 * Presentation-only headline numbers for the Hero — explicitly NOT the real
 * database counts (see HeroStats.tsx). Instead of a fixed "500+" that never
 * moves, these grow slowly and deterministically from real wall-clock time,
 * so the platform quietly feels like it's always expanding — with zero
 * database calls, zero server involvement, and the same numbers for every
 * visitor on a given day.
 */

import { getStrings } from "@/lib/i18n/strings";
import type { Language } from "@/lib/i18n/language";

const LAUNCH = Date.UTC(2026, 6, 30); // anchor day — every count starts here
const DAY_MS = 86_400_000;

function daysSinceLaunch(): number {
  return Math.max(0, Math.floor((Date.now() - LAUNCH) / DAY_MS));
}

export type GrowingStat = {
  id: string;
  value: number;
  label: string;
};

export function getGrowingStats(lang: Language): GrowingStat[] {
  const days = daysSinceLaunch();

  // Alternates +3/+2 per day (≈2.5/day average) rather than a perfectly
  // smooth ramp, so the pace itself feels organic.
  const stories = 500 + Math.floor(days / 2) * 5 + (days % 2 === 0 ? 0 : 3);
  const documentaries = 120 + days * 2;
  const worlds = 35 + Math.floor(days / 5); // +1 every ~5 days — "occasionally"
  const labels = getStrings(lang).heroStats;

  return [
    { id: "legends", value: stories, label: labels.legends },
    { id: "documentaries", value: documentaries, label: labels.documentaries },
    { id: "worlds", value: worlds, label: labels.worlds },
  ];
}
