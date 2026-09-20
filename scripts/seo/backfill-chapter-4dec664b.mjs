/**
 * One-off backfill: the single untranslated story chapter in the application
 * project.
 *
 *   node scripts/seo/backfill-chapter-4dec664b.mjs --check
 *   node scripts/seo/backfill-chapter-4dec664b.mjs --write
 *
 * ---------------------------------------------------------------------------
 * WHAT THIS FIXES
 * ---------------------------------------------------------------------------
 * `npm run seo:coverage` found exactly one row in the whole application corpus
 * with empty `_en` columns: chapter 1 of the legend `shark-attacks-on-humans`,
 * which is that legend's ONLY chapter. So `/en/legend/shark-attacks-on-humans`
 * served its entire story body — ~5,900 characters — in Arabic underneath
 * `<html lang="en">`.
 *
 * `components/i18n/Localized.tsx` would have labelled that run `lang="ar"`,
 * which makes the markup honest, but a label is a mitigation and a translation
 * is the fix. This is the fix.
 *
 * ---------------------------------------------------------------------------
 * RULES THIS SCRIPT FOLLOWS
 * ---------------------------------------------------------------------------
 *   - It writes `title_en` and `content_en` and NOTHING else. The Arabic
 *     columns, the id, the legend_id, the chapter_number and the display_order
 *     are never touched.
 *   - It refuses to overwrite a non-empty `_en` value. If someone translates
 *     this row by hand first, running this becomes a no-op rather than a
 *     silent clobber.
 *   - `quote_en` is deliberately left NULL: `quote` is NULL in Arabic too, so
 *     there is nothing to translate and inventing a pull-quote would be
 *     fabricating content.
 *   - The translation below invents no facts. Every name, date, number and
 *     hedge in the Arabic is carried across unchanged — including the
 *     article's careful insistence that sharks did not kill the Indianapolis
 *     survivors on their own, and that unprovoked attacks are rare. Those
 *     qualifications are the substance of the piece, not padding.
 *   - Paragraph structure is 1:1 with the Arabic (11 paragraphs), because
 *     components/legend/LegendStory.tsx splits the body on blank lines to
 *     render it.
 *
 * Kept in the repo rather than run as an ad-hoc query so the exact text that
 * went into the database is reviewable, and so the write can be re-verified.
 */

import { createClient } from "@supabase/supabase-js";
import { loadEnv } from "../blog-engine/lib/core.mjs";

loadEnv();

const CHAPTER_ID = "4dec664b-8c8a-40c3-88f4-bcaf09b1c5b3";
const LEGEND_SLUG = "shark-attacks-on-humans";

/** Arabic: "البحر الذي لا تستطيع الهرب منه" */
const TITLE_EN = "The Sea You Cannot Escape";

const CONTENT_EN = [
  // 1 — land vs water
  "There is a terrifying difference between facing a predator on land and facing one in the sea. On land, a person can run, climb, hide, or reach higher ground; in the water, most of those options disappear. You become slower, your vision narrows, and you have no idea what is behind you or beneath you — while the shark moves through an environment it spent millions of years evolving to hunt in with extraordinary efficiency.",

  // 2 — senses, and the limits of what they imply
  "A shark does not need to be a mythical monster to kill; it only needs the encounter to happen under the wrong conditions. Sharks have highly developed senses that help them detect other creatures in the water: they can pick up scents and chemical traces, sense vibration and movement, and they carry sensory organs capable of detecting the faint electrical fields that living bodies produce. None of this, however, makes a human being natural prey. Most shark species do not feed on people at all, and unprovoked attacks are vanishingly rare set against the millions who enter the sea every year.",

  // 3 — why the rare case goes wrong
  "But rarity does nothing to soften the moment it happens. In murky water, or in heavy surf, a shark may not easily make out what the shape in front of it actually is — particularly when that shape is a surfer or a swimmer moving along the surface. In some cases the bite occurs and the animal moves off; the encounter becomes far more dangerous when the shark keeps engaging with its victim, or when the conditions make it impossible to get clear quickly.",

  // 4 — New Jersey, 1916
  "Among the most famous historical examples is the series of attacks along the New Jersey shore in 1916. On 1 July, Charles Vansant was attacked near Beach Haven; further attacks followed over the days after. Then, on 12 July, the panic reached Matawan Creek, where Lester Stilwell, an eleven-year-old boy, was killed in a tidal creek well inland of the open sea. The idea that a shark could reach water people believed was safer was enough to set off a wave of public terror, and the attacks became one of the best-known episodes in the history of sharks in the United States.",

  // 5 — USS Indianapolis
  "Yet if the New Jersey attacks were frightening, one of the cruellest stories of all unfolded somewhere the victims had no route of escape to begin with: the open ocean. On 30 July 1945 the American warship USS Indianapolis was struck by torpedoes fired from the Japanese submarine I-58. The ship went down in a matter of minutes, leaving hundreds of men in the waters of the Pacific. Around 800 survived the sinking itself, only to be stranded at sea for days — facing dehydration, heat, injury and drowning, and the sharks that began to gather around them.",

  // 6 — the honest accounting of that disaster
  "The records indicate that survivors watched sharks moving among them, that some men were attacked, and that bodies bearing signs of predation were later recovered. Even so, it is wrong to say that sharks alone killed hundreds of men. The disaster was the product of several lethal factors at once, and drowning, dehydration, exposure and injury were the principal causes of death, with shark attacks contributing to the toll. That detail does not make the episode any less horrifying — it makes it more real. The survivors were not facing a single predator they might have driven off; they were trapped in an open environment they could not control, while predators moved around them.",

  // 7 — the imaginative turn
  "Imagine being in the middle of the ocean: injured, desperate for water, unable to reach land, with no idea what lies beneath the surface. Every movement around you might be a piece of wreckage, a body, or a predator. In those conditions a shark does not have to attack everyone for its presence to be terrifying; simply knowing that something large is moving below you, where you cannot see it, is enough to turn every second of waiting into sustained fear.",

  // 8 — the species, described as the Arabic describes them
  "Some shark species are more dangerous than others because of their size, their power and the way they hunt. The great white has an enormous body, powerful musculature and teeth built to tear through prey; the tiger shark is distinguished by an unusually broad diet; and the bull shark can live in coastal environments and in some low-salinity waters as well. All three have documented records of serious attacks — but that does not mean they deliberately seek out human beings. Behaviour varies with the species, the environment, and the circumstances in which the encounter happens.",

  // 9 — the 2025 figures
  "In 2025, the International Shark Attack File recorded 65 confirmed unprovoked bites worldwide, nine of them fatal. That is a very small number measured against the sheer number of people who enter the oceans and seas each year, which is why the probability of being attacked by a shark remains extremely low. But statistics are worthless to the person who suddenly finds a large shark in front of them. In that moment the victim is not looking at a figure in a database; they are looking at a predator moving through an environment where almost none of a human being's natural defences apply.",

  // 10 — the real paradox
  "And that is where the true paradox of the shark story lies. They are not sea monsters hunting for humans, and attacks on people are a rare exception in their behaviour — but when a person enters the sea, they are simultaneously entering a world in which these animals evolved to be highly efficient predators. A person can watch a shark in a film and escape it on a screen; in open water, they may not even know the shark is there until it is very close.",

  // 11 — the closing
  "So the real horror of sharks was never that they attack people constantly. It is that a rare encounter with one can take place in an environment that hands the predator almost every advantage. There is no ground to run to and nowhere to hide, visibility is limited, and the animal can approach from below or from behind without a sound. In a few seconds, the sea can turn from somewhere calm into a confrontation with one of the most efficient predators on this planet.",
].join("\n\n");

/* -------------------------------------------------------------------------- */

const app = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } }
);

const filled = (v) => typeof v === "string" && v.trim().length > 0;

async function read() {
  const { data, error } = await app
    .from("story_chapters")
    .select("id, legend_id, chapter_number, title, title_en, content, content_en, quote, quote_en")
    .eq("id", CHAPTER_ID)
    .single();
  if (error) throw new Error(`could not read the chapter: ${error.message}`);
  return data;
}

function report(row, label) {
  console.log(`\n${label}`);
  console.log(`  title_en   : ${filled(row.title_en) ? `"${row.title_en}"` : "NULL"}`);
  console.log(
    `  content_en : ${filled(row.content_en) ? `${row.content_en.length} chars, ${row.content_en.split(/\n{2,}/).length} paragraphs` : "NULL"}`
  );
  console.log(`  quote_en   : ${filled(row.quote_en) ? "set" : "NULL (Arabic quote is also NULL — nothing to translate)"}`);
}

async function main() {
  const before = await read();

  console.log(`Chapter ${CHAPTER_ID}`);
  console.log(`Legend   ${LEGEND_SLUG} (chapter ${before.chapter_number})`);
  console.log(`  title      : "${before.title}"`);
  console.log(
    `  content    : ${before.content.length} chars, ${before.content.split(/\n{2,}/).length} paragraphs (Arabic — never modified)`
  );
  report(before, "BEFORE");

  if (process.argv.includes("--check")) {
    console.log("\n--check only; nothing written.");
    return;
  }
  if (!process.argv.includes("--write")) {
    console.log("\nPass --write to apply, or --check to inspect only.");
    return;
  }

  // Refuse to clobber. If either column is already populated, someone has
  // translated this row since the report ran and their text wins.
  if (filled(before.title_en) || filled(before.content_en)) {
    console.warn("\nAlready translated — refusing to overwrite. Nothing written.");
    return;
  }

  // A paragraph-count mismatch would mean the translation silently lost or
  // gained a section, so it is checked rather than assumed.
  const arParagraphs = before.content.split(/\n{2,}/).length;
  const enParagraphs = CONTENT_EN.split(/\n{2,}/).length;
  if (arParagraphs !== enParagraphs) {
    throw new Error(
      `paragraph mismatch: Arabic has ${arParagraphs}, English has ${enParagraphs}`
    );
  }

  const { error } = await app
    .from("story_chapters")
    // Exactly two columns. Nothing else on the row is in scope.
    .update({ title_en: TITLE_EN, content_en: CONTENT_EN })
    .eq("id", CHAPTER_ID);
  if (error) throw new Error(`update failed: ${error.message}`);

  const after = await read();
  report(after, "AFTER");

  // Prove the Arabic survived the write byte for byte.
  const arabicIntact =
    after.title === before.title && after.content === before.content;
  console.log(`\nArabic columns unchanged: ${arabicIntact ? "yes" : "NO — INVESTIGATE"}`);
  if (!arabicIntact) process.exit(1);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
