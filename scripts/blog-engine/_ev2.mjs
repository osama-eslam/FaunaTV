const db = (await import("./lib/core.mjs")).blogAdmin();
const { data, error } = await db.from("blog_articles")
  .select("translation_group_id, language, content_kind, generation_metadata")
  .eq("content_kind","event");
console.log("error:", error?.message||"none");
const langs = {};
for (const r of data||[]) langs[r.language]=(langs[r.language]||0)+1;
console.log("event rows by lang:", JSON.stringify(langs), "total:", data?.length);
const groups = new Set((data||[]).map(r=>r.generation_metadata?.topic_key));
console.log("distinct event topics:", groups.size);
