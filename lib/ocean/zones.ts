import type { UiStrings } from "@/lib/i18n/strings";

/**
 * The six depths the page is divided into.
 *
 * This is the spine of the whole section. /ocean is not a category listing
 * with a blue background — it is a descent, and every band of content is
 * placed at the depth where that material actually belongs: the legends in the
 * sunlit water everybody has seen, the species files through the twilight
 * where most of them live, the documented confrontations and events in the
 * dark, and the extinctions at the bottom, where the page is heaviest and
 * quietest.
 *
 * ------------------------------------------------------------------
 * The numbers are real
 * ------------------------------------------------------------------
 * 200 m, 1,000 m and 4,000 m are the accepted boundaries of the epipelagic,
 * mesopelagic and bathypelagic layers, and 6,000 m is where the abyssal plain
 * gives way to the hadal trenches. They are printed on the page and read out
 * by the depth meter, so they had to be right: this is a site whose entire
 * editorial position is that it does not invent figures, and a made-up depth
 * on the ocean page would be the one place that promise is easiest to check.
 *
 * ------------------------------------------------------------------
 * Why the list lives here and not in the page
 * ------------------------------------------------------------------
 * Three things need to agree about it: the page, which renders one band per
 * zone; the depth meter, which highlights the zone in view; and the structured
 * data, which lists the same bands as an ItemList. Deriving all three from one
 * array is what stops a band from existing on the page but not in the meter —
 * which is exactly the sort of drift a hand-maintained second copy produces.
 *
 * `id` doubles as the fragment identifier, so every band is directly
 * linkable — /ocean#twilight is a real address a reader can share.
 */
export type OceanZoneId =
  | "surface"
  | "sunlight"
  | "twilight"
  | "midnight"
  | "abyss"
  | "ascent";

export type OceanZoneSpec = {
  id: OceanZoneId;
  /** Metres below the surface, or null for the two zones that are not a depth. */
  depth: number | null;
  /** "R G B" — the veil colour for this band, cooling and darkening with depth. */
  tint: string;
};

export const OCEAN_ZONES: readonly OceanZoneSpec[] = [
  // The hero. Lit from directly above, so it keeps the brightest tint.
  { id: "surface", depth: 0, tint: "126 214 238" },
  { id: "sunlight", depth: 200, tint: "86 176 214" },
  { id: "twilight", depth: 1000, tint: "64 132 190" },
  { id: "midnight", depth: 4000, tint: "52 92 158" },
  // The only band with no blue left in it — at this depth there is no light to
  // be blue, and the veil goes to a cold near-violet before black.
  { id: "abyss", depth: 6000, tint: "68 74 132" },
  // The way back up. `null` depth: this band is the reader surfacing with
  // something to read, not another layer of water.
  { id: "ascent", depth: null, tint: "96 190 220" },
];

/** The reader-facing name of a zone, in their language. */
export function zoneLabel(strings: UiStrings, id: OceanZoneId): string {
  return strings.ocean.zones[id];
}

/**
 * A depth as it is printed on the page.
 *
 * Grouping separators come from the reader's own locale (`ar-EG` renders
 * Arabic-Indic digits), and the unit follows the number rather than being
 * concatenated in the template, so the two stay in the right order in both
 * writing directions.
 */
export function formatDepth(
  strings: UiStrings,
  depth: number | null,
  locale: string
): string {
  if (depth === null) return "";
  if (depth === 0) return strings.ocean.surfaceDepth;
  return `${depth.toLocaleString(locale)} ${strings.ocean.depthUnit}`;
}
