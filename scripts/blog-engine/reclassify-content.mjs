/**
 * Reclassify existing articles into the Events / Legends content types.
 *
 *   node scripts/blog-engine/reclassify-content.mjs
 *
 * Twelve of the 52 already-published articles are, in substance, individual
 * "wildlife legend" biographies (Cecil, Scarface, Mapogo, Machli, Grizzly
 * 399, OR-7, 832F, Echo, Satao, Sudan, Lolong, Alex), and three are bounded
 * historical incidents (the Tsavo man-eaters, the Champawat tigress, the
 * Gombe Chimpanzee War) — i.e. genuinely Events and Legends already, just
 * filed under the generic `content_kind = 'article'` before that
 * discriminator existed.
 *
 * Rather than write duplicate content for /events and /legends, this script
 * reclassifies these rows in place (updates content_kind and, for events,
 * the event_location/event_timeline fields) so they move into their proper
 * section without a single word of new prose or a second copy of anything —
 * directly the "reuse existing content rather than recreate it" instruction.
 *
 * No faunatv_legend_slug is set here for any of these: this script only has
 * access to the DEDICATED BLOG Supabase project, never the application's, so
 * it cannot look up which of these individuals has an actual Fauna TV legend
 * video slug. Setting a guessed slug would risk a dead link on
 * WatchOnFaunaTv, which is worse than showing no CTA at all — leaving it
 * null is the honest choice; it can be filled in later once a slug is
 * confirmed against the app's own catalog.
 *
 * Idempotent: re-running only reaffirms the same content_kind/event fields,
 * matched by `generation_metadata->>topic_key` (set once by run.mjs and never
 * touched again), never by re-deriving an id.
 */

import { blogAdmin, log } from "./lib/knowledge-core.mjs";

const LEGEND_TOPIC_KEYS = [
  "cecil-the-lion",
  "mapogo-lions",
  "scarface-lion",
  "machli-tigress",
  "grizzly-399",
  "or7-journey",
  "wolf-832f",
  "echo-elephant",
  "satao-elephant",
  "sudan-white-rhino",
  "lolong-crocodile",
  "alex-parrot",
];

/**
 * Events: location and timeline are written per language, and every date
 * given here is only as precise as the site's own already-published article
 * commits to (e.g. the Tsavo article states "December 1898", never a day —
 * so the timeline says the same, not a fabricated exact date). event_start_date
 * / event_end_date (the typed date columns) are deliberately left null for
 * all three: none of the underlying sourced content commits to a single
 * calendar day, and a typed date column implies a precision the site's own
 * research does not have.
 */
const EVENTS = [
  {
    topicKey: "tsavo-man-eaters",
    en: {
      location: "Tsavo, Kenya",
      timeline: [
        { period: "March 1898", label: "Killings begin, halting construction of the Tsavo railway bridge" },
        { period: "December 1898", label: "Both lions shot by Lt. Col. J. H. Patterson" },
      ],
    },
    ar: {
      location: "تسافو، كينيا",
      timeline: [
        { period: "مارس 1898", label: "بدء عمليات القتل، ما أوقف بناء جسر سكة حديد تسافو" },
        { period: "ديسمبر 1898", label: "إرداء الأسدين على يد المقدم ج. ﻫ. باترسون" },
      ],
    },
  },
  {
    topicKey: "champawat-tiger",
    en: {
      location: "Western Nepal and the Kumaon region, India",
      timeline: [
        { period: "c. 1900", label: "Killings begin in western Nepal" },
        { period: "1907", label: "Shot by Jim Corbett in the Champawat district" },
      ],
    },
    ar: {
      location: "غرب نيبال وإقليم كوماون، الهند",
      timeline: [
        { period: "نحو 1900", label: "بدء عمليات القتل في غرب نيبال" },
        { period: "1907", label: "أردتها بندقية جيم كوربيت في مقاطعة تشامباوات" },
      ],
    },
  },
  {
    topicKey: "chimp-war",
    en: {
      location: "Gombe Stream National Park, Tanzania",
      timeline: [
        { period: "1974", label: "Kasakela community males begin killing Kahama community males" },
        { period: "1978", label: "The Kahama community ceases to exist" },
      ],
    },
    ar: {
      location: "منتزه مجرى غومبي الوطني، تنزانيا",
      timeline: [
        { period: "1974", label: "بدء ذكور مجتمع كاساكيلا قتل ذكور مجتمع كاهاما" },
        { period: "1978", label: "توقف مجتمع كاهاما عن الوجود" },
      ],
    },
  },
];

async function main() {
  const db = blogAdmin();
  log.info("reclassification pass: articles → events / legends");

  let legendRows = 0;
  for (const topicKey of LEGEND_TOPIC_KEYS) {
    const { data, error } = await db
      .from("blog_articles")
      .update({ content_kind: "legend" })
      .eq("generation_metadata->>topic_key", topicKey)
      .select("id, language");
    if (error) {
      log.fail(`${topicKey}: ${error.message}`);
      continue;
    }
    if (!data?.length) {
      log.warn(`${topicKey}: no rows matched — check the topic key`);
      continue;
    }
    legendRows += data.length;
    log.ok(`${topicKey} → legend (${data.length} row(s))`);
  }

  let eventRows = 0;
  for (const event of EVENTS) {
    for (const language of ["en", "ar"]) {
      const tr = event[language];
      const { data, error } = await db
        .from("blog_articles")
        .update({
          content_kind: "event",
          event_location: tr.location,
          event_timeline: tr.timeline,
        })
        .eq("generation_metadata->>topic_key", event.topicKey)
        .eq("language", language)
        .select("id");
      if (error) {
        log.fail(`${event.topicKey} [${language}]: ${error.message}`);
        continue;
      }
      if (!data?.length) {
        log.warn(`${event.topicKey} [${language}]: no row matched`);
        continue;
      }
      eventRows += data.length;
    }
    log.ok(`${event.topicKey} → event`);
  }

  log.info(`done: ${legendRows} legend row(s), ${eventRows} event row(s) reclassified`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
