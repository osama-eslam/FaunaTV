/**
 * Replace every Arabic slug in the live blog project with a Latin one.
 *
 *   node scripts/blog-engine/latinize-slugs.mjs --dry-run   # report only
 *   node scripts/blog-engine/latinize-slugs.mjs             # apply
 *
 * ---------------------------------------------------------------------------
 * WHAT THIS CHANGES AND WHY
 * ---------------------------------------------------------------------------
 * Arabic rows used to carry Arabic slugs, so every Arabic URL reached anything
 * that is not a browser address bar as ~60 characters of percent-encoding.
 * Migration 0004's header carries the full argument. Each Arabic row now takes
 * its English counterpart's slug, found through the pairing the schema already
 * guarantees — translation_group_id for articles, animal_id / comparison_id
 * for the knowledge entities — so the new slug is looked up, never invented.
 *
 * Three things move together, and all three matter:
 *
 *   1. `slug`          — the URL itself.
 *   2. `canonical_url` — stale here would point a crawler at the dead URL.
 *   3. in-body links   — most Arabic articles link to other Arabic articles by
 *                        slug. Left alone, every one of those becomes a
 *                        redirect hop, and internal links that all 308 are a
 *                        real crawl-budget cost, not a cosmetic one.
 *
 * Every rename writes a blog_slug_redirects row first, so an old URL 308s to
 * the new one rather than 404ing. That table is what makes this safe to run
 * against a site that is already indexed.
 *
 * ---------------------------------------------------------------------------
 * IDEMPOTENT, AND SAFE TO RESUME
 * ---------------------------------------------------------------------------
 * The row selector is "this slug still contains characters a URL must encode",
 * so a second run finds nothing left to do. A run interrupted halfway leaves
 * the rows it already converted converted, with their redirects recorded, and
 * the rest untouched — there is no half-state a resume cannot handle.
 *
 * Redirects are written BEFORE each rename, never after. If the process dies
 * between the two, the cost is a redirect row pointing at a slug that has not
 * moved yet — harmless, because a route consults it only when the slug misses.
 * The reverse order would leave a live URL with no redirect, which is exactly
 * the failure that loses inbound links.
 */

import { blogAdmin, log, latinSlug, needsLatinizing } from "./lib/core.mjs";
import { contentPath, SITE } from "./lib/urls.mjs";

const DRY_RUN = process.argv.includes("--dry-run");

/* -------------------------------------------------------------------------- */
/* Redirects                                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Record where an old slug should send readers.
 *
 * Upserted rather than inserted: a rerun after a partial run must not fail on
 * the primary key, and re-affirming the same target is a no-op.
 */
async function recordRedirect(db, entity, language, oldSlug, newSlug) {
  if (oldSlug === newSlug) return;

  const { error } = await db.from("blog_slug_redirects").upsert(
    {
      entity_type: entity,
      language,
      old_slug: oldSlug,
      new_slug: newSlug,
      reason: "latin-slug migration (0004)",
    },
    { onConflict: "entity_type,language,old_slug" }
  );
  if (error) throw new Error(`redirect ${entity}/${language}/${oldSlug}: ${error.message}`);
}

/* -------------------------------------------------------------------------- */
/* Articles, events, legends, extinct, endangered                              */
/* -------------------------------------------------------------------------- */

async function planArticles(db, plan) {
  const { data, error } = await db
    .from("blog_articles")
    .select("id, language, slug, content_kind, translation_group_id");
  if (error) throw error;

  // The English row of each translation group — the source of the new slug.
  const englishByGroup = new Map(
    data.filter((r) => r.language === "en").map((r) => [r.translation_group_id, r.slug])
  );

  for (const row of data) {
    if (!needsLatinizing(row.slug)) continue;

    const counterpart = englishByGroup.get(row.translation_group_id);

    // A group with no usable English row is not something to guess around. A
    // transliterated slug would be nobody's idea of the right URL and would
    // become permanent the moment it is indexed, so the row is reported and
    // left alone for a human to name.
    if (!counterpart) {
      log.fail(
        `${row.content_kind}:${row.language}:${row.slug} — no English counterpart; ` +
          `needs a hand-chosen slug (transliteration suggests "${latinSlug(row.slug)}")`
      );
      plan.unresolved++;
      continue;
    }
    if (needsLatinizing(counterpart)) {
      log.fail(
        `${row.content_kind}:${row.language}:${row.slug} — counterpart "${counterpart}" is not Latin either`
      );
      plan.unresolved++;
      continue;
    }

    plan.articles.push({ ...row, newSlug: counterpart });
  }
}

async function applyArticles(db, plan) {
  for (const row of plan.articles) {
    await recordRedirect(db, row.content_kind, row.language, row.slug, row.newSlug);

    const { error } = await db
      .from("blog_articles")
      .update({
        slug: row.newSlug,
        canonical_url: `${SITE}${contentPath(row.language, row.newSlug, row.content_kind)}`,
      })
      .eq("id", row.id);
    if (error) throw new Error(`article ${row.id}: ${error.message}`);

    log.ok(`${row.content_kind}:${row.language}  ${row.slug} → ${row.newSlug}`);
  }
}

/* -------------------------------------------------------------------------- */
/* Animals and comparisons                                                     */
/* -------------------------------------------------------------------------- */

/**
 * Both knowledge translation tables have the same shape: a parent row whose
 * own `slug` is already Latin and canonical, plus one translation per
 * language. The parent slug IS the new slug — it is what the English
 * translations were generated from — so no counterpart lookup is needed here.
 */
const ENTITY_TABLES = [
  {
    entity: "animal",
    table: "blog_animal_translations",
    parent: "blog_animals",
    fk: "animal_id",
    path: (language, slug) => (language === "en" ? `/en/animals/${slug}` : `/animals/${slug}`),
  },
  {
    entity: "comparison",
    table: "blog_comparison_translations",
    parent: "blog_comparisons",
    fk: "comparison_id",
    path: (language, slug) => (language === "en" ? `/en/compare/${slug}` : `/compare/${slug}`),
  },
];

async function planEntities(db, plan) {
  for (const spec of ENTITY_TABLES) {
    const { data, error } = await db.from(spec.table).select(`id, language, slug, ${spec.fk}`);
    if (error) throw error;

    const { data: parents, error: parentError } = await db.from(spec.parent).select("id, slug");
    if (parentError) throw parentError;
    const parentSlug = new Map(parents.map((p) => [p.id, p.slug]));

    for (const row of data) {
      if (!needsLatinizing(row.slug)) continue;

      const target = parentSlug.get(row[spec.fk]);
      if (!target || needsLatinizing(target)) {
        log.fail(`${spec.entity}:${row.language}:${row.slug} — parent slug unusable (${target})`);
        plan.unresolved++;
        continue;
      }
      plan.entities.push({ spec, row, newSlug: target });
    }
  }
}

async function applyEntities(db, plan) {
  for (const { spec, row, newSlug } of plan.entities) {
    await recordRedirect(db, spec.entity, row.language, row.slug, newSlug);

    const { error } = await db
      .from(spec.table)
      .update({ slug: newSlug, canonical_url: `${SITE}${spec.path(row.language, newSlug)}` })
      .eq("id", row.id);
    if (error) throw new Error(`${spec.table} ${row.id}: ${error.message}`);

    log.ok(`${spec.entity}:${row.language}  ${row.slug} → ${newSlug}`);
  }
}

/* -------------------------------------------------------------------------- */
/* In-body links                                                               */
/* -------------------------------------------------------------------------- */

/**
 * Rewrite markdown links that point at a slug this run renamed.
 *
 * Matches the full section path rather than the bare slug: an Arabic phrase
 * that happens to equal a slug is prose, not a URL, and must not be touched.
 * Both the decoded and percent-encoded forms are matched — the generator wrote
 * plain Arabic into the markdown, but a link pasted from a browser arrives
 * encoded.
 */
const SECTIONS = ["blog", "events", "legends", "extinct", "endangered", "animals", "compare"];

export function rewriteBody(content, renames) {
  let out = content;
  for (const [oldSlug, newSlug] of renames) {
    for (const form of new Set([oldSlug, encodeURIComponent(oldSlug)])) {
      for (const section of SECTIONS) {
        for (const prefix of ["/en/", "/"]) {
          out = out.split(`${prefix}${section}/${form}`).join(`${prefix}${section}/${newSlug}`);
        }
      }
    }
  }
  return out;
}

async function rewriteLinks(db, renames) {
  const { data, error } = await db.from("blog_articles").select("id, content");
  if (error) throw error;

  let touched = 0;
  for (const row of data) {
    const updated = rewriteBody(row.content ?? "", renames);
    if (updated === row.content) continue;

    const { error: updateError } = await db
      .from("blog_articles")
      .update({ content: updated })
      .eq("id", row.id);
    if (updateError) throw new Error(`body ${row.id}: ${updateError.message}`);
    touched++;
  }
  log.ok(`${touched} article bodies had internal links rewritten`);
}

/* -------------------------------------------------------------------------- */
/* Run                                                                         */
/* -------------------------------------------------------------------------- */

async function main() {
  const db = blogAdmin();

  // Fail early and legibly if migration 0004 has not been applied. The
  // alternative is renaming 400 rows and only then discovering there is
  // nowhere to record the redirects that keep the old URLs alive.
  const { error: probe } = await db.from("blog_slug_redirects").select("old_slug").limit(1);
  if (probe) {
    log.fail(
      "blog_slug_redirects is not readable — apply " +
        `supabase-blog/migrations/0004_latin_slugs.sql first.\n  (${probe.message})`
    );
    process.exit(1);
  }

  const plan = { articles: [], entities: [], unresolved: 0 };
  await planArticles(db, plan);
  await planEntities(db, plan);

  log.info(
    `${plan.articles.length} article rows, ${plan.entities.length} entity rows to rename` +
      (plan.unresolved ? `, ${plan.unresolved} unresolved (listed above)` : "")
  );

  if (DRY_RUN) {
    for (const r of plan.articles.slice(0, 10)) {
      log.info(`  ${r.content_kind}: ${r.slug} → ${r.newSlug}`);
    }
    for (const r of plan.entities.slice(0, 10)) {
      log.info(`  ${r.spec.entity}: ${r.row.slug} → ${r.newSlug}`);
    }
    log.info("dry run — nothing written");
    return;
  }

  await applyArticles(db, plan);
  await applyEntities(db, plan);

  // Built from what actually moved, which is why this runs last.
  const renames = [
    ...plan.articles.map((r) => [r.slug, r.newSlug]),
    ...plan.entities.map((r) => [r.row.slug, r.newSlug]),
  ].filter(([from, to]) => from !== to);

  await rewriteLinks(db, renames);
  log.ok("done");
}

// Guarded rather than bare so rewriteBody() above can be imported and checked
// on real article bodies without the import also renaming 400 live rows.
if (import.meta.filename === process.argv[1]) {
  main().catch((error) => {
    log.fail(error.message);
    process.exit(1);
  });
}
