/**
 * Content engine report.
 *
 *   node scripts/blog-engine/report.mjs
 *
 * Reads the live state out of the blog database rather than tallying what a
 * run thought it did. That distinction matters: a run's own counters describe
 * its intentions, and the point of this report is to describe the corpus.
 */

import { blogAdmin } from "./lib/core.mjs";
import { selectTopics, CANDIDATES } from "./topics.mjs";

/** Selected topics in the corpus. Raise this to commission another batch. */
const CORPUS_SIZE = 52;

const pad = (label, value) => `${String(label).padEnd(34)}${value}`;

async function main() {
  const db = blogAdmin();

  const count = async (table, filter = (q) => q) => {
    const { count: n } = await filter(db.from(table).select("*", { count: "exact", head: true }));
    return n ?? 0;
  };

  const selected = selectTopics(CORPUS_SIZE);

  const [
    topics, categories, tags, media, links,
    enPublished, arPublished, enDraft, arDraft, failed,
  ] = await Promise.all([
    count("blog_topics"),
    count("blog_categories"),
    count("blog_tags"),
    count("blog_media"),
    count("blog_article_links"),
    count("blog_articles", (q) => q.eq("language", "en").eq("status", "published")),
    count("blog_articles", (q) => q.eq("language", "ar").eq("status", "published")),
    count("blog_articles", (q) => q.eq("language", "en").eq("status", "draft")),
    count("blog_articles", (q) => q.eq("language", "ar").eq("status", "draft")),
    count("blog_generation_log", (q) => q.eq("status", "failed")),
  ]);

  const { data: articles } = await db
    .from("blog_articles")
    .select("id, language, slug, status, word_count, featured_image_id, translation_group_id, category_id");

  const { data: linkRows } = await db
    .from("blog_article_links")
    .select("source_article_id, target_article_id");

  const inbound = new Set((linkRows ?? []).map((l) => l.target_article_id));
  const published = (articles ?? []).filter((a) => a.status === "published");
  const orphans = published.filter((a) => !inbound.has(a.id));
  const withImage = published.filter((a) => a.featured_image_id).length;
  const uncategorised = published.filter((a) => !a.category_id).length;

  // A topic is complete only when BOTH languages are published.
  const groups = new Map();
  for (const a of published) {
    if (!groups.has(a.translation_group_id)) groups.set(a.translation_group_id, new Set());
    groups.get(a.translation_group_id).add(a.language);
  }
  const completePairs = [...groups.values()].filter((s) => s.has("en") && s.has("ar")).length;

  // A log row records an ATTEMPT, and an article is normally attempted twice:
  // once by run.mjs (which holds it as a draft because its link targets do not
  // exist yet) and once by link.mjs (which resolves them and publishes). The
  // first attempt is logged as failed and is not a failure in any meaningful
  // sense. Only a topic+language with no published article behind it counts.
  const publishedIds = new Set(published.map((a) => a.id));
  const { data: failedRows } = await db
    .from("blog_generation_log")
    .select("topic_key, language, article_id")
    .eq("status", "failed");
  const stillFailing = new Set();
  for (const row of failedRows ?? []) {
    if (!row.article_id || !publishedIds.has(row.article_id)) {
      stillFailing.add(`${row.topic_key}:${row.language}`);
    }
  }
  const unresolvedFailures = stillFailing.size;

  const words = published.reduce((sum, a) => sum + (a.word_count ?? 0), 0);

  console.log(`
FAUNA TV CONTENT ENGINE REPORT
${"=".repeat(52)}

Topics researched                 ${CANDIDATES.length}
Topics selected                   ${selected.length}
Topics recorded in database       ${topics}

English articles                  ${enPublished} / ${selected.length}
Arabic articles                   ${arPublished} / ${selected.length}
Total localized pages             ${enPublished + arPublished} / ${selected.length * 2}
Complete EN+AR pairs              ${completePairs} / ${selected.length}

Drafts (held by validation)       ${enDraft + arDraft}   (en ${enDraft}, ar ${arDraft})
Failed items (currently)          ${unresolvedFailures}
Transient failures (since fixed)  ${failed - unresolvedFailures}

Images uploaded to Supabase       ${media}
Published articles with an image  ${withImage} / ${published.length}

Categories                        ${categories}
Tags                              ${tags}
Internal links created            ${links}
Orphan articles (no inbound link) ${orphans.length}
Uncategorised published articles  ${uncategorised}

Total published words             ${words.toLocaleString()}
${"=".repeat(52)}
`);

  if (orphans.length) {
    console.log("Orphans (nothing links to these yet):");
    for (const o of orphans.slice(0, 20)) console.log(pad(`  ${o.language}`, o.slug));
    if (orphans.length > 20) console.log(`  … and ${orphans.length - 20} more`);
    console.log("");
  }

  const remaining = selected.length - completePairs;
  if (remaining > 0) {
    const { data: logRows } = await db
      .from("blog_generation_log")
      .select("topic_key, status, error")
      .eq("status", "skipped");
    const pending = new Set((logRows ?? []).filter((r) => r.error).map((r) => r.topic_key));
    console.log(`Remaining work: ${remaining} topics without a complete EN+AR pair.`);
    if (pending.size) {
      console.log(`Awaiting content modules (${pending.size}):`);
      console.log("  " + [...pending].slice(0, 60).join(", "));
    }
  } else {
    console.log("Remaining work: none — all selected topics are complete in both languages.");
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
