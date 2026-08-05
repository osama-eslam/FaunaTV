import { hashSalt } from "@/lib/randomize";
import type { LegendCategory } from "@/lib/supabase";
import { getStrings } from "@/lib/i18n/strings";
import type { Language } from "@/lib/i18n/language";

/**
 * Gives every World a stable visual identity — a background atmosphere tint
 * — without any new database field or admin control. The tint is derived
 * purely from the World's own `id` (or slug, for the legacy sub_category
 * groups), so the same World always lands on the same palette, forever,
 * across every session, and any World created later — through the admin
 * panel or the legacy sub_category system — automatically gets one too.
 *
 * Deliberately NOT session-seeded (unlike lib/randomize.ts's shuffles):
 * a World's atmosphere is part of its identity, not something that should
 * shift on every visit.
 *
 * Text, buttons, and badges intentionally stay on the site's one established
 * gold accent everywhere — only the ambient background mood (overlay tint,
 * glow color) varies per World, so every page still reads as the same
 * platform wearing a different atmosphere, not a different brand each time.
 */

export type WorldTheme = {
  /** "R G B" — usable directly inside `rgb(var(--world-tint) / <alpha>)`. */
  tint: string;
};

const PALETTES: readonly WorldTheme[] = [
  { tint: "201 169 106" }, // warm gold — predators, sunset, dust
  { tint: "86 176 214" }, // ocean — deep blue, cyan highlights
  { tint: "196 214 224" }, // arctic — cold white-gray, minimal
  { tint: "110 189 132" }, // rainforest — green, mist, humidity
  { tint: "214 150 84" }, // desert — amber dust
  { tint: "158 128 214" }, // twilight — indigo, nocturnal
  { tint: "214 104 84" }, // volcanic — ember red
];

export function getWorldTheme(worldId: string): WorldTheme {
  const index = Math.abs(hashSalt(worldId)) % PALETTES.length;
  return PALETTES[index];
}

/** Same deep-blue/cyan tint as the "ocean" palette entry above — pinned by name here so it stays correct even if PALETTES is reordered. */
const OCEAN_TINT = "86 176 214";

/**
 * A legend's atmosphere, with one deliberate override: ocean-category
 * legends always get the same deep-water tint, rather than whatever the
 * generic per-legend hash happens to land on — so every marine legend
 * consistently reads as "underwater." Every other category keeps its
 * existing hash-based variety via getWorldTheme.
 */
export function getLegendTheme(
  category: LegendCategory,
  subCategory: string | null
): WorldTheme {
  if (category === "ocean") return { tint: OCEAN_TINT };
  return getWorldTheme(subCategory || category);
}

export type WorldPresentationStat = {
  id: string;
  value: string;
  label: string;
};

/**
 * A small row of headline numbers for a World's header. Only the first one
 * (documented legends) is real — it's the same count already shown on this
 * page today, just presented as a proper stat. "Documentaries" and
 * "Historical Events" have no per-World query behind them (that would mean
 * new business logic this task isn't meant to touch), so they're
 * presentation-only, like the homepage Hero's own stat row — deterministic
 * per World (not per session) so a given World's numbers stay put.
 */
export function getWorldPresentationStats(
  worldId: string,
  legendCount: number,
  lang: Language
): WorldPresentationStat[] {
  const documentaries = 4 + (Math.abs(hashSalt(`${worldId}:docs`)) % 9); // 4–12
  const events = 2 + (Math.abs(hashSalt(`${worldId}:events`)) % 6); // 2–7
  const labels = getStrings(lang).worldPage.stats;

  return [
    { id: "legends", value: String(legendCount), label: labels.legends },
    { id: "documentaries", value: `${documentaries}+`, label: labels.documentaries },
    { id: "events", value: `${events}+`, label: labels.events },
  ];
}
