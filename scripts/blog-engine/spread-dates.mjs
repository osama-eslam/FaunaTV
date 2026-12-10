/**
 * Sync spread publish dates from content files to Supabase.
 *   node scripts/blog-engine/spread-dates.mjs           # dry run (default)
 *   node scripts/blog-engine/spread-dates.mjs --apply   # update published_at
 * Each content file carries `publishedAt: "YYYY-MM-DD"` (existing corpus
 * spread Mar-Dec 2026, ~1/day). Sitemap lastmod derives from published_at,
 * so it follows automatically. New batch files keep their planned dates and
 * are published on their day via run.mjs --only <key>.
 */
import fs from "node:fs";
import path from "node:path";
import { blogAdmin, log } from "./lib/core.mjs";

const apply = process.argv.includes("--apply");
const dir = path.join(import.meta.dirname, "content");
const dated = [];
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".mjs") && !x.startsWith("_"))) {
  const src = fs.readFileSync(path.join(dir, f), "utf8");
  const key = src.match(/key:\s*"([^"]+)"/)?.[1];
  const date = src.match(/publishedAt:\s*"(\d{4}-\d{2}-\d{2})"/)?.[1];
  if (key && date) dated.push({ key, date });
}
log.info(`${dated.length} dated articles (${dated.map(d=>d.date).sort()[0]} .. ${dated.map(d=>d.date).sort().at(-1)})`);
if (!apply) { log.info("dry run — pass --apply to update Supabase published_at"); process.exit(0); }
const db = blogAdmin();
let updated = 0;
for (const { key, date } of dated) {
  const { data: topic } = await db.from("blog_topics").select("id").eq("topic_key", key).maybeSingle();
  if (!topic) continue;
  const { error, count } = await db.from("blog_articles")
    .update({ published_at: `${date}T09:00:00.000Z` }, { count: "exact" })
    .eq("topic_id", topic.id).eq("status", "published");
  if (error) { log.fail(`${key}: ${error.message}`); continue; }
  updated += count ?? 0;
}
log.ok(`updated published_at on ${updated} article rows`);
