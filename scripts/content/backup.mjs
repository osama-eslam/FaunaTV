// Exports every blog-project content table to backups/<table>-<timestamp>.json.
// Run before any script that writes to the database:  node scripts/content/backup.mjs
// Restore one table with:  node scripts/content/restore.mjs backups/<file>.json
import fs from "node:fs";
import path from "node:path";
import { blogAdmin } from "./env.mjs";

export const CONTENT_TABLES = [
  "blog_articles", "blog_animals", "blog_animal_translations", "blog_comparisons",
  "blog_comparison_translations", "blog_categories", "blog_tags", "blog_article_tags",
  "blog_media", "blog_entity_links", "blog_entity_media", "blog_article_links",
  "blog_slug_redirects", "blog_topics",
];

export async function fetchAll(db, table) {
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await db.from(table).select("*").range(from, from + 999);
    if (error) throw new Error(`${table}: ${error.message}`);
    rows.push(...data);
    if (data.length < 1000) return rows;
  }
}

export async function backup(tables = CONTENT_TABLES) {
  const db = blogAdmin();
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  fs.mkdirSync("backups", { recursive: true });
  const files = [];
  for (const table of tables) {
    const rows = await fetchAll(db, table);
    const file = path.join("backups", `${table}-${stamp}.json`);
    fs.writeFileSync(file, JSON.stringify(rows, null, 1));
    console.warn(`${table}: ${rows.length} rows -> ${file}`);
    files.push(file);
  }
  return files;
}

if (process.argv[1]?.endsWith("backup.mjs")) {
  await backup();
}
