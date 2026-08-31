import { blogAdmin } from "./lib/core.mjs";

const db = blogAdmin();

async function main() {
  console.log("== animals ==");
  const { data: anims, error: ea } = await db
    .from("blog_animals")
    .select("slug, animal_group, status, featured_image_id");
  if (ea) throw ea;
  const groups = {};
  for (const a of anims ?? []) groups[a.animal_group] = (groups[a.animal_group] ?? 0) + 1;
  console.log("total rows:", anims?.length);
  console.log("groups:", JSON.stringify(groups));
  console.log("published:", (anims ?? []).filter((a) => a.status === "published").length);
  console.log("slugs:", (anims ?? []).map((a) => a.slug).sort().join(", "));

  console.log("\n== comparisons ==");
  const { data: comps, error: ec } = await db
    .from("blog_comparisons")
    .select("slug, status, animal_a_id, animal_b_id, featured_image_id");
  if (ec) throw ec;
  console.log("total rows:", comps?.length);
  console.log("published:", (comps ?? []).filter((c) => c.status === "published").length);
  console.log("slugs:", (comps ?? []).map((c) => c.slug).sort().join(", "));

  console.log("\n== articles by content_kind ==");
  const { data: kinds, error: ek } = await db
    .from("blog_articles")
    .select("content_kind, language, status, slug, translation_group_id");
  if (ek) throw ek;
  const kindCounts = {};
  for (const a of kinds ?? []) {
    const key = `${a.content_kind}:${a.status}`;
    kindCounts[key] = (kindCounts[key] ?? 0) + 1;
  }
  console.log(JSON.stringify(kindCounts));
  console.log("events:");
  for (const a of (kinds ?? []).filter((k) => k.content_kind === "event").sort((x, y) => x.language.localeCompare(y.language))) {
    console.log(`  [${a.language}] ${a.slug} (${a.status})`);
  }
  console.log("legends count:", (kinds ?? []).filter((k) => k.content_kind === "legend").length);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});