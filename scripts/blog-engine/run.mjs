/**
 * The content engine.
 *
 *   node scripts/blog-engine/run.mjs                  # all pending topics
 *   node scripts/blog-engine/run.mjs --batch 1        # one batch of 5
 *   node scripts/blog-engine/run.mjs --only tsavo-man-eaters
 *   node scripts/blog-engine/run.mjs --force tsavo-man-eaters
 *   node scripts/blog-engine/run.mjs --seed-only      # taxonomy + topics only
 *
 * RESUMABILITY is the property this file is built around. Every identity in
 * the system is derived, never generated:
 *
 *   translation_group_id = uuid_v5(topic_key)   — same on every run, forever
 *   slug                 = fixed per language   — unique constraint catches dupes
 *   media                = keyed by checksum    — same photo uploads once
 *
 * so a crash at article 27 costs the run, not the work. Re-running skips
 * everything already `published` and picks up where it stopped. Nothing in
 * here deletes.
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { blogAdmin, log, readingMinutes, countWords, retry } from "./lib/core.mjs";
import { sourceImageForTopic } from "./lib/images.mjs";
import { validateArticle, validateTranslationPair } from "./lib/validate.mjs";
import { articleUrl } from "./lib/urls.mjs";
import { CANDIDATES, selectTopics, scoreOf } from "./topics.mjs";
import { CATEGORIES, TAGS } from "./taxonomy.mjs";

/** Selected topics in the corpus. Raise this to commission another batch. */
const CORPUS_SIZE = 552;

const CONTENT_DIR = path.join(import.meta.dirname, "content");
const BATCH_SIZE = 5;

/* -------------------------------------------------------------------------- */
/* Deterministic ids                                                           */
/* -------------------------------------------------------------------------- */

/**
 * RFC 4122 v5 UUID from the topic key.
 *
 * The whole resume guarantee rests on this being a pure function of the topic
 * key: run the generator on a fresh machine a year from now and the English
 * and Arabic rows still find each other through the same group id.
 */
const NAMESPACE = "6f9b1a52-3c4d-4e8a-9b7f-2d1c8e5a4b30";

function uuidV5(name) {
  const nsBytes = Buffer.from(NAMESPACE.replace(/-/g, ""), "hex");
  const hash = crypto.createHash("sha1").update(nsBytes).update(Buffer.from(name, "utf8")).digest();
  const bytes = Buffer.from(hash.subarray(0, 16));
  bytes[6] = (bytes[6] & 0x0f) | 0x50;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = bytes.toString("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/* -------------------------------------------------------------------------- */
/* Seeding                                                                     */
/* -------------------------------------------------------------------------- */

async function seedTaxonomy(db) {
  log.step("seeding categories and tags");

  const { error: catError } = await db
    .from("blog_categories")
    .upsert(CATEGORIES, { onConflict: "slug" });
  if (catError) throw catError;

  const { error: tagError } = await db.from("blog_tags").upsert(TAGS, { onConflict: "slug" });
  if (tagError) throw tagError;

  log.ok(`${CATEGORIES.length} categories, ${TAGS.length} tags`);
}

/**
 * Record the full research ledger — all candidates, not just the winners.
 *
 * The rejected topics and their scores are the audit trail for the selection,
 * and the pool a future run draws from when asked for the next 50.
 */
async function seedTopics(db) {
  log.step("recording topic research");
  const selected = selectTopics(CORPUS_SIZE);
  const rankByKey = new Map(selected.map((t) => [t.key, t.selectionRank]));

  const rows = CANDIDATES.map((c) => ({
    topic_key: c.key,
    title_en: c.titleEn,
    cluster: c.cluster,
    content_type: c.type,
    intent: c.intent,
    primary_keyword_en: c.kw,
    score: scoreOf(c),
    score_breakdown: c.scores,
    selected: rankByKey.has(c.key),
    selection_rank: rankByKey.get(c.key) ?? null,
    notes: c.note,
  }));

  const { error } = await db.from("blog_topics").upsert(rows, { onConflict: "topic_key" });
  if (error) throw error;
  log.ok(`${rows.length} candidates recorded, ${selected.length} selected`);
  return selected;
}

/* -------------------------------------------------------------------------- */
/* Content loading                                                             */
/* -------------------------------------------------------------------------- */

async function loadContent(topicKey) {
  const file = path.join(CONTENT_DIR, `${topicKey}.mjs`);
  if (!fs.existsSync(file)) return null;
  const module = await import(`file://${file}`);
  return module.default;
}

/* -------------------------------------------------------------------------- */
/* Writing one language version                                                */
/* -------------------------------------------------------------------------- */

async function upsertVersion(db, { topic, article, language, groupId, topicRow, mediaId, categoryId }) {
  const version = article[language];
  const slug = version.slug;
  const canonical = articleUrl(language, slug);

  const row = {
    translation_group_id: groupId,
    topic_id: topicRow?.id ?? null,
    language,
    title: version.title,
    slug,
    excerpt: version.excerpt,
    content: version.markdown,
    category_id: categoryId,
    featured_image_id: mediaId,
    featured_image_alt: version.imageAlt ?? null,
    seo_title: version.seoTitle,
    seo_description: version.seoDescription,
    canonical_url: canonical,
    og_title: version.ogTitle ?? version.seoTitle,
    og_description: version.ogDescription ?? version.seoDescription,
    keywords: version.keywords ?? [],
    key_takeaways: version.keyTakeaways ?? [],
    faq: version.faq ?? [],
    reading_minutes: readingMinutes(version.markdown),
    word_count: countWords(version.markdown),
    sources: article.sources ?? [],
    research_metadata: { cluster: topic.cluster, content_type: topic.type, notes: topic.note },
    generation_metadata: {
      engine: "claude-opus-5/faunatv-content-engine",
      topic_key: topic.key,
      generated_at: new Date().toISOString(),
    },
    // Deliberately draft here. Status is raised only after validation below,
    // so a crash between write and validate can never leave a half-checked
    // article publicly readable.
    status: "draft",
  };

  const { data, error } = await retry(`upsert ${language}:${slug}`, async () => {
    const result = await db
      .from("blog_articles")
      .upsert(row, { onConflict: "translation_group_id,language" })
      .select()
      .single();
    if (result.error) throw result.error;
    return result;
  });
  if (error) throw error;
  return data;
}

async function linkTags(db, articleId, tagSlugs) {
  if (!tagSlugs?.length) return;
  const { data: tags } = await db.from("blog_tags").select("id, slug").in("slug", tagSlugs);
  if (!tags?.length) return;
  await db
    .from("blog_article_tags")
    .upsert(tags.map((t) => ({ article_id: articleId, tag_id: t.id })), {
      onConflict: "article_id,tag_id",
    });
}

/* -------------------------------------------------------------------------- */
/* One topic, end to end                                                       */
/* -------------------------------------------------------------------------- */

async function processTopic(db, topic, { batch, force, categoryIds, topicRows }) {
  const groupId = uuidV5(topic.key);
  const logRow = {
    topic_key: topic.key,
    batch,
    status: "started",
    started_at: new Date().toISOString(),
  };

  const existing = await db
    .from("blog_articles")
    .select("id, language, status, featured_image_id")
    .eq("translation_group_id", groupId);

  const bothPublished =
    (existing.data ?? []).filter((a) => a.status === "published").length === 2;

  if (bothPublished && !force) {
    log.info(`skip ${topic.key} — already published in both languages`);
    await db.from("blog_generation_log").insert({
      ...logRow,
      status: "skipped",
      completed_at: new Date().toISOString(),
    });
    return { key: topic.key, status: "skipped" };
  }

  const article = await loadContent(topic.key);
  if (!article) {
    log.warn(`no content module for ${topic.key} — not yet authored`);
    await db.from("blog_generation_log").insert({
      ...logRow,
      status: "skipped",
      error: "content module not authored",
      completed_at: new Date().toISOString(),
    });
    return { key: topic.key, status: "pending-content" };
  }

  log.step(`${topic.key}`);

  /* --- image: one physical asset shared by both language versions --------- */
  let mediaId = existing.data?.find((a) => a.featured_image_id)?.featured_image_id ?? null;
  let imageStatus = mediaId ? "reused" : "none";
  if (!mediaId) {
    const media = await sourceImageForTopic(db, topic.key, article.imageQueries ?? [topic.kw]);
    if (media) {
      mediaId = media.id;
      imageStatus = "uploaded";
    } else {
      imageStatus = "failed";
    }
  }

  const categoryId = categoryIds.get(article.category) ?? null;
  const topicRow = topicRows.get(topic.key);

  /* --- both language versions --------------------------------------------- */
  const written = {};
  const results = [];

  for (const language of ["en", "ar"]) {
    try {
      const saved = await upsertVersion(db, {
        topic, article, language, groupId, topicRow, mediaId, categoryId,
      });
      written[language] = saved;
      await linkTags(db, saved.id, article.tags);
    } catch (error) {
      log.fail(`${topic.key} [${language}]: ${error.message}`);
      await db.from("blog_generation_log").insert({
        ...logRow,
        language,
        status: "failed",
        error: String(error.message).slice(0, 500),
        image_status: imageStatus,
        completed_at: new Date().toISOString(),
      });
      results.push({ language, ok: false });
    }
  }

  /* --- validate, then and only then publish -------------------------------- */
  const pair = validateTranslationPair(written.en, written.ar);

  for (const language of ["en", "ar"]) {
    const saved = written[language];
    if (!saved) continue;

    const check = validateArticle(saved, { language });
    const ok = check.ok && pair.ok;

    await db
      .from("blog_articles")
      .update({
        status: ok ? "published" : "draft",
        published_at: ok ? (topic.publishedAt ? `${topic.publishedAt}T09:00:00.000Z` : new Date().toISOString()) : null,
        validation: { ...check, pair: pair.errors },
      })
      .eq("id", saved.id);

    await db.from("blog_generation_log").insert({
      ...logRow,
      language,
      article_id: saved.id,
      status: ok ? "succeeded" : "failed",
      image_status: imageStatus,
      seo_status: saved.seo_title && saved.seo_description ? "ok" : "incomplete",
      validation_status: ok ? "passed" : check.errors.concat(pair.errors).join("; ").slice(0, 400),
      error: ok ? null : check.errors.concat(pair.errors).join("; ").slice(0, 500),
      completed_at: new Date().toISOString(),
    });

    if (ok) {
      log.ok(`${topic.key} [${language}] published — ${check.metrics.words} words`);
    } else {
      log.fail(`${topic.key} [${language}] held as draft: ${check.errors.concat(pair.errors).join("; ")}`);
    }
    if (check.warnings.length) {
      log.warn(`${topic.key} [${language}] warnings: ${check.warnings.join("; ")}`);
    }
    results.push({ language, ok });
  }

  return {
    key: topic.key,
    status: results.every((r) => r.ok) ? "published" : "draft",
    imageStatus,
  };
}

/* -------------------------------------------------------------------------- */
/* Entry point                                                                 */
/* -------------------------------------------------------------------------- */

function arg(name) {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? null : (process.argv[i + 1] ?? true);
}

async function main() {
  const db = blogAdmin();

  log.info("Fauna TV content engine");
  log.info(`target: ${process.env.BLOG_SUPABASE_URL}`);

  await seedTaxonomy(db);
  const selected = await seedTopics(db);

  if (arg("seed-only")) {
    log.ok("seed complete");
    return;
  }

  const { data: catRows } = await db.from("blog_categories").select("id, slug");
  const categoryIds = new Map((catRows ?? []).map((c) => [c.slug, c.id]));
  const { data: topicRowList } = await db.from("blog_topics").select("id, topic_key");
  const topicRows = new Map((topicRowList ?? []).map((t) => [t.topic_key, t]));

  const only = arg("only");
  const force = arg("force");
  // Re-process every authored topic even if already published. Needed after
  // editing a content module: the skip-if-published guard exists to make
  // re-runs cheap, but it would otherwise hide corrections to SEO fields,
  // takeaways or FAQ, none of which link.mjs rewrites.
  const refresh = arg("refresh");
  const batchArg = arg("batch");

  let queue = selected;
  if (only) queue = selected.filter((t) => t.key === only);
  if (force) queue = selected.filter((t) => t.key === force);
  if (batchArg) {
    const n = Number(batchArg);
    queue = selected.slice((n - 1) * BATCH_SIZE, n * BATCH_SIZE);
  }

  const summary = [];
  for (let i = 0; i < queue.length; i += BATCH_SIZE) {
    const batchNumber = Math.floor(i / BATCH_SIZE) + 1;
    const batch = queue.slice(i, i + BATCH_SIZE);
    log.info(`--- batch ${batchNumber} (${batch.length} topics) ---`);

    for (const topic of batch) {
      try {
        summary.push(
          await processTopic(db, topic, {
            batch: batchNumber,
            force: Boolean(force) || Boolean(refresh),
            categoryIds,
            topicRows,
          })
        );
      } catch (error) {
        // Section 29: one failure never ends the run.
        log.fail(`${topic.key} threw: ${error.message}`);
        summary.push({ key: topic.key, status: "error", error: error.message });
      }
    }
  }

  const counts = summary.reduce((acc, r) => ({ ...acc, [r.status]: (acc[r.status] ?? 0) + 1 }), {});
  log.info(`done: ${JSON.stringify(counts)}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
