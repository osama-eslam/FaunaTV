/**
 * Internal linking pass.
 *
 *   node scripts/blog-engine/link.mjs
 *
 * Run after run.mjs. Articles are written with unresolved tokens:
 *
 *   {{link:topic-key|anchor text}}
 *
 * and this pass turns each one into a real Markdown link pointing at the
 * SAME-LANGUAGE version of the target. That indirection is the whole design:
 * an article can be written before the articles it wants to link to exist,
 * because the author writes an intent ("link to the lion-coalitions piece
 * here") rather than a URL that would be wrong until batch 7.
 *
 * The pass is idempotent and re-runnable. It always rebuilds article bodies
 * from the content modules — the source of truth — so running it again after
 * more articles exist upgrades links that could not be resolved last time.
 * A token whose target still does not exist degrades to plain text rather
 * than shipping a dead link or blocking publication.
 *
 * It then re-validates and publishes anything that now passes, which is why
 * `blog:build` is `run` followed by `link`.
 */

import fs from "node:fs";
import path from "node:path";
import { blogAdmin, log, retry } from "./lib/core.mjs";
import { contentPath } from "./lib/urls.mjs";
import { validateArticle, validateTranslationPair } from "./lib/validate.mjs";

const CONTENT_DIR = path.join(import.meta.dirname, "content");
const TOKEN = /\{\{link:([a-z0-9-]+)\|([^}]+)\}\}/g;

async function main() {
  const db = blogAdmin();
  log.info("internal linking pass");

  /* --- what exists right now ---------------------------------------------- */
  const { data: articles, error } = await db
    .from("blog_articles")
    .select("id, language, slug, title, translation_group_id, topic_id, generation_metadata, content_kind");
  if (error) throw error;

  if (!articles?.length) {
    log.warn("no articles yet — nothing to link");
    return;
  }

  // topic_key → { en: article, ar: article }
  const byTopic = new Map();
  for (const article of articles) {
    const key = article.generation_metadata?.topic_key;
    if (!key) continue;
    if (!byTopic.has(key)) byTopic.set(key, {});
    byTopic.get(key)[article.language] = article;
  }

  log.info(`${articles.length} article rows across ${byTopic.size} topics`);

  /* --- rebuild each body from its content module -------------------------- */
  let resolved = 0;
  let degraded = 0;
  let failedUpdates = 0;
  const linkRows = [];
  const outbound = new Map();

  for (const [topicKey, versions] of byTopic) {
    const file = path.join(CONTENT_DIR, `${topicKey}.mjs`);
    if (!fs.existsSync(file)) continue;
    const article = (await import(`file://${file}?t=${Date.now()}`)).default;

    for (const language of ["en", "ar"]) {
      const row = versions[language];
      const source = article[language];
      if (!row || !source) continue;

      let count = 0;
      const body = source.markdown.replace(TOKEN, (_match, targetKey, anchor) => {
        const target = byTopic.get(targetKey)?.[language];
        if (!target) {
          degraded += 1;
          // Plain text, not a broken link. The sentence still reads correctly.
          return anchor;
        }
        resolved += 1;
        count += 1;
        linkRows.push({
          source_article_id: row.id,
          target_article_id: target.id,
          anchor_text: anchor,
          relation: "contextual",
        });
        return `[${anchor}](${contentPath(language, target.slug, target.content_kind)})`;
      });

      outbound.set(row.id, count);

      // Retried, because a transient network failure here is not cosmetic: the
      // article would keep its unresolved {{link:...}} tokens, the validator
      // would then hold it as a draft, and the run would report success for a
      // topic that had silently regressed.
      try {
        await retry(`link update ${topicKey}:${language}`, async () => {
          const { error: updateError } = await db
            .from("blog_articles")
            .update({ content: body })
            .eq("id", row.id);
          if (updateError) throw updateError;
        });
      } catch (error) {
        log.fail(`${topicKey} [${language}]: ${error.message}`);
        failedUpdates += 1;
      }
    }
  }

  log.ok(`${resolved} links resolved, ${degraded} tokens degraded to plain text (target not written yet)`);
  if (failedUpdates) log.fail(`${failedUpdates} article bodies could not be written — re-run blog:link`);

  /* --- record the link graph ---------------------------------------------- */
  if (linkRows.length) {
    // Replace rather than accumulate: the graph must reflect the current
    // bodies, not every link that ever existed across runs.
    const sourceIds = [...new Set(linkRows.map((r) => r.source_article_id))];
    await db.from("blog_article_links").delete().in("source_article_id", sourceIds);

    // De-duplicate on the primary key before inserting — the same pair can
    // legitimately appear twice in one body with different anchor text.
    const seen = new Set();
    const unique = linkRows.filter((r) => {
      const k = `${r.source_article_id}|${r.target_article_id}|${r.relation}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });

    const { error: linkError } = await db.from("blog_article_links").insert(unique);
    if (linkError) log.fail(`link graph: ${linkError.message}`);
    else log.ok(`${unique.length} link edges recorded`);
  }

  /* --- re-validate and publish what now passes ---------------------------- */
  log.step("re-validating");
  const { data: full } = await db.from("blog_articles").select("*");
  const groups = new Map();
  for (const a of full ?? []) {
    if (!groups.has(a.translation_group_id)) groups.set(a.translation_group_id, {});
    groups.get(a.translation_group_id)[a.language] = a;
  }

  let published = 0;
  let held = 0;

  for (const versions of groups.values()) {
    const pair = validateTranslationPair(versions.en, versions.ar);
    for (const language of ["en", "ar"]) {
      const row = versions[language];
      if (!row) continue;
      const check = validateArticle(row, { language });
      const ok = check.ok && pair.ok;

      await db
        .from("blog_articles")
        .update({
          status: ok ? "published" : "draft",
          published_at: ok ? (row.published_at ?? new Date().toISOString()) : null,
          validation: { ...check, pair: pair.errors, outbound_links: outbound.get(row.id) ?? 0 },
        })
        .eq("id", row.id);

      if (ok) published += 1;
      else {
        held += 1;
        log.fail(`${row.language}:${row.slug} — ${check.errors.concat(pair.errors).join("; ")}`);
      }
    }
  }

  log.ok(`${published} published, ${held} held as draft`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
