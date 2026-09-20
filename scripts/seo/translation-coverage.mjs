/**
 * English translation coverage.
 *
 *   npm run seo:coverage
 *   npm run seo:coverage -- --missing      # also list what is untranslated
 *
 * ---------------------------------------------------------------------------
 * WHAT THIS MEASURES AND WHY IT EXISTS
 * ---------------------------------------------------------------------------
 * FaunaTV stores its two languages in two different shapes, and only one of
 * them can silently lie about its coverage:
 *
 *   BLOG PROJECT (animals, comparisons, articles, events, legends, extinct,
 *   endangered) — one ROW per language. A missing English translation is a
 *   missing row, so the English page simply does not exist. Honest by
 *   construction; the only question is how many are missing.
 *
 *   APP PROJECT (legends, worlds, story chapters, timeline events, videos) —
 *   one row with `_en` sibling COLUMNS, resolved by pickText() in
 *   lib/i18n/pick.ts, which falls back to Arabic when the English column is
 *   empty. So `/en/legend/<slug>` returns 200 and renders **Arabic prose
 *   inside `<html lang="en">`**. Nothing anywhere reported how often that
 *   happens, which is exactly why it went unnoticed.
 *
 * The second number is the one that matters. `components/i18n/Localized.tsx`
 * now labels those runs `lang="ar" dir="rtl"` so the markup is at least
 * truthful, but a label is a mitigation and a translation is the fix. This
 * report says how much fixing is left.
 *
 * Read-only. It touches both Supabase projects and writes to neither.
 */

import { createClient } from "@supabase/supabase-js";
import { loadEnv } from "../blog-engine/lib/core.mjs";

loadEnv();

const SHOW_MISSING = process.argv.includes("--missing");

/* -------------------------------------------------------------------------- */
/* Clients                                                                     */
/* -------------------------------------------------------------------------- */

function client(urlKey, keyKey) {
  const url = process.env[urlKey];
  const key = process.env[keyKey];
  if (!url || !key) throw new Error(`Missing ${urlKey} / ${keyKey} in .env.local`);
  return createClient(url, key, { auth: { persistSession: false } });
}

/**
 * The application project, read with the service-role key.
 *
 * The anon key would work for published rows, but the point of this report is
 * to see the WHOLE corpus including anything RLS hides — a draft with no
 * English text is still untranslated work, and a report that silently skipped
 * it would understate the gap.
 */
const app = client("NEXT_PUBLIC_SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY");
const blog = client("BLOG_SUPABASE_URL", "BLOG_SUPABASE_SECRET_KEY");

/* -------------------------------------------------------------------------- */
/* Formatting                                                                  */
/* -------------------------------------------------------------------------- */

const pct = (part, whole) => (whole === 0 ? "—" : `${((part / whole) * 100).toFixed(1)}%`);

/** A fixed-width row so the columns line up without a table library. */
function row(label, translated, total, extra = "") {
  const bar = total === 0 ? "" : barFor(translated / total);
  return [
    String(label).padEnd(26),
    `${String(translated).padStart(6)}/${String(total).padEnd(6)}`,
    String(pct(translated, total)).padStart(7),
    ` ${bar}`,
    extra ? `  ${extra}` : "",
  ].join("");
}

function barFor(ratio) {
  const filled = Math.round(ratio * 20);
  return `[${"█".repeat(filled)}${"░".repeat(20 - filled)}]`;
}

function heading(text) {
  return `\n${text}\n${"─".repeat(Math.max(text.length, 60))}`;
}

/* -------------------------------------------------------------------------- */
/* The app project — `_en` column coverage                                     */
/* -------------------------------------------------------------------------- */

/**
 * Every table whose English text lives in `_en` columns, with the columns that
 * actually matter for the page a reader sees.
 *
 * `required` are the fields whose absence produces visible Arabic on an
 * English page. A row counts as translated only when ALL of them are filled —
 * a legend with an English name and an Arabic story is not a translated
 * legend, and scoring it as one is how a coverage report becomes useless.
 */
const APP_TABLES = [
  {
    table: "legends",
    label: "Legends",
    identity: "slug",
    required: ["name_en", "title_en", "desc_text_en"],
  },
  { table: "worlds", label: "Worlds", identity: "id", required: ["name_en"] },
  {
    table: "story_chapters",
    label: "Story chapters",
    identity: "id",
    required: ["title_en", "content_en"],
  },
  {
    table: "legend_timelines",
    label: "Timeline events",
    identity: "id",
    required: ["title_en", "description_en"],
  },
  {
    table: "legend_videos",
    label: "Legend videos",
    identity: "id",
    // Only the title: an English *cut* of a film is genuinely optional (see
    // localizeVideo in lib/i18n/localize.ts), but a title always renders.
    required: ["title_en"],
  },
];

const filled = (value) => typeof value === "string" && value.trim().length > 0;

async function appCoverage() {
  const results = [];

  for (const spec of APP_TABLES) {
    const columns = [spec.identity, ...spec.required].join(", ");
    const { data, error } = await app.from(spec.table).select(columns);

    if (error) {
      results.push({ ...spec, error: error.message });
      continue;
    }

    const rows = data ?? [];
    const complete = rows.filter((r) => spec.required.every((c) => filled(r[c])));
    // A row with some English columns and some empty ones is the worst case:
    // the page mixes scripts mid-article rather than being wholly one or the
    // other, so it is counted and reported separately.
    const partial = rows.filter(
      (r) => spec.required.some((c) => filled(r[c])) && !spec.required.every((c) => filled(r[c]))
    );
    const none = rows.length - complete.length - partial.length;

    results.push({
      ...spec,
      total: rows.length,
      complete: complete.length,
      partial: partial.length,
      none,
      missingIds: rows
        .filter((r) => !spec.required.every((c) => filled(r[c])))
        .map((r) => r[spec.identity])
        .slice(0, 40),
    });
  }

  return results;
}

/* -------------------------------------------------------------------------- */
/* The blog project — row-per-language coverage                                */
/* -------------------------------------------------------------------------- */

async function count(db, table, apply = (q) => q) {
  const { count: n, error } = await apply(db.from(table).select("*", { count: "exact", head: true }));
  if (error) throw new Error(`${table}: ${error.message}`);
  return n ?? 0;
}

const CONTENT_KINDS = ["article", "event", "legend", "extinct", "endangered"];

async function blogCoverage() {
  const sections = [];

  for (const kind of CONTENT_KINDS) {
    const [ar, en] = await Promise.all([
      count(blog, "blog_articles", (q) =>
        q.eq("language", "ar").eq("status", "published").eq("content_kind", kind)
      ),
      count(blog, "blog_articles", (q) =>
        q.eq("language", "en").eq("status", "published").eq("content_kind", kind)
      ),
    ]);
    sections.push({ label: kind, ar, en });
  }

  for (const [label, table, parent] of [
    ["animals", "blog_animal_translations", "animal"],
    ["comparisons", "blog_comparison_translations", "comparison"],
  ]) {
    const [ar, en] = await Promise.all([
      count(blog, table, (q) =>
        q
          .select(`*, ${parent}:${parent}_id!inner ( status )`, { count: "exact", head: true })
          .eq("language", "ar")
          .eq(`${parent}.status`, "published")
      ),
      count(blog, table, (q) =>
        q
          .select(`*, ${parent}:${parent}_id!inner ( status )`, { count: "exact", head: true })
          .eq("language", "en")
          .eq(`${parent}.status`, "published")
      ),
    ]);
    sections.push({ label, ar, en });
  }

  return sections;
}

/* -------------------------------------------------------------------------- */
/* Report                                                                      */
/* -------------------------------------------------------------------------- */

async function main() {
  console.log(heading("FaunaTV — English translation coverage"));
  console.log(`Generated ${new Date().toISOString()}`);

  /* ---- The part that can silently render Arabic on an English page ------ */
  console.log(heading("APPLICATION PROJECT — `_en` columns (SILENT FALLBACK RISK)"));
  console.log(
    "A row that is not fully translated still serves /en/... with a 200 and\n" +
      "renders its Arabic text there. These are the pages that need work.\n"
  );

  const appRows = await appCoverage();
  let appTotal = 0;
  let appComplete = 0;
  let appFallback = 0;

  for (const r of appRows) {
    if (r.error) {
      console.log(`${String(r.label).padEnd(26)}  could not read: ${r.error}`);
      continue;
    }
    appTotal += r.total;
    appComplete += r.complete;
    appFallback += r.total - r.complete;
    const extra = r.partial > 0 ? `${r.partial} partial` : "";
    console.log(row(r.label, r.complete, r.total, extra));
  }

  console.log("");
  console.log(row("TOTAL", appComplete, appTotal));
  console.log(
    `\nPages that will render Arabic under <html lang="en">: ${appFallback}` +
      (appTotal ? ` (${pct(appFallback, appTotal)} of the corpus)` : "")
  );

  if (SHOW_MISSING) {
    for (const r of appRows) {
      if (r.error || !r.missingIds?.length) continue;
      console.log(`\n  ${r.label} — untranslated (first ${r.missingIds.length}):`);
      for (const id of r.missingIds) console.log(`    ${id}`);
    }
  }

  /* ---- The part that is honest by construction -------------------------- */
  console.log(heading("BLOG PROJECT — one row per language (no silent fallback)"));
  console.log(
    "A missing English row means the English page does not exist, so there is\n" +
      "no mislabelled content here — only untapped English reach.\n"
  );

  const blogRows = await blogCoverage();
  let arTotal = 0;
  let enTotal = 0;
  for (const s of blogRows) {
    arTotal += s.ar;
    enTotal += s.en;
    console.log(row(s.label, s.en, s.ar, s.en > s.ar ? `${s.en - s.ar} English-only` : ""));
  }
  console.log("");
  console.log(row("TOTAL (en vs ar)", enTotal, arTotal));

  /* ---- The one line someone will actually act on ------------------------ */
  console.log(heading("SUMMARY"));
  console.log(`  Arabic pages (blog corpora):        ${arTotal}`);
  console.log(`  English pages (blog corpora):       ${enTotal}`);
  console.log(`  English coverage of blog corpora:   ${pct(enTotal, arTotal)}`);
  console.log(`  App rows fully translated:          ${appComplete}/${appTotal} (${pct(appComplete, appTotal)})`);
  console.log(`  App rows that fall back to Arabic:  ${appFallback}`);
  console.log("");

  // A non-zero exit when anything falls back, so this can gate a deploy or a
  // CI job once the backlog is cleared. It is informational until then —
  // failing a build over pre-existing debt helps nobody.
  if (process.argv.includes("--strict") && appFallback > 0) {
    console.error(`FAIL: ${appFallback} rows fall back to Arabic on English pages.`);
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
