// Restores rows from a backup file written by backup.mjs (upsert on primary key).
//   node scripts/content/restore.mjs backups/blog_articles-<stamp>.json [--only id1,id2]
// The table name is read from the file name. Rows are upserted, so restoring
// reverts edited fields without touching rows that were not in the backup.
import fs from "node:fs";
import path from "node:path";
import { blogAdmin } from "./env.mjs";

const file = process.argv[2];
if (!file) { console.error("usage: restore.mjs <backup-file> [--only id,id]"); process.exit(1); }
const table = path.basename(file).replace(/-\d{4}-\d{2}-\d{2}T.*$/, "");
const onlyIdx = process.argv.indexOf("--only");
const only = onlyIdx > 0 ? new Set(process.argv[onlyIdx + 1].split(",")) : null;
let rows = JSON.parse(fs.readFileSync(file, "utf8"));
if (only) rows = rows.filter((r) => only.has(r.id));
const conflict = table === "blog_article_tags" ? "article_id,tag_id" : "id";
const db = blogAdmin();
for (let i = 0; i < rows.length; i += 200) {
  const { error } = await db.from(table).upsert(rows.slice(i, i + 200), { onConflict: conflict });
  if (error) { console.error(error.message); process.exit(1); }
}
console.warn(`restored ${rows.length} rows into ${table}`);
