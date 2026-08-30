/**
 * Knowledge-graph wiring pass — populates blog_entity_links.
 *
 *   node scripts/blog-engine/run-graph.mjs
 *
 * Two kinds of edge, both mechanical (never guessed):
 *
 *  1. comparison → animal ("compares"). Deterministic from blog_comparisons
 *     itself: every published comparison's animal_a/animal_b become edges.
 *     This is what makes an animal profile's "Related Comparisons" rail show
 *     up at all — without it, getRelatedEntities() has nothing to read.
 *
 *  2. animal → article ("related" / "subject"). A real text match against
 *     each published English article's title and keywords — never a fabricated
 *     link. ANIMAL_TERMS below is a curated set of unambiguous search terms
 *     per animal (e.g. "hyena" for spotted-hyena, "komodo dragon" for
 *     komodo-dragon), derived by inspecting the actual 52-article corpus so a
 *     short term like "wolf" doesn't accidentally match an unrelated animal.
 *     An animal with no genuine match (gorilla, jaguar, honey-badger,
 *     king-cobra, green-anaconda as of this corpus) gets no article edges at
 *     all — that is the correct, honest outcome, not a bug.
 *
 * Edges are recorded against the ENGLISH article row's id, matching the
 * convention documented in knowledge.ts's articlesInLanguage(): the graph is
 * language-neutral, and the reader's language is resolved at render time via
 * translation_group_id.
 *
 * Resumable: every insert upserts on the table's own unique constraint
 * (source_type, source_id, target_type, target_id, relation), so re-running
 * after adding more animals, comparisons or articles only adds new edges.
 */

import { blogAdmin, log } from "./lib/knowledge-core.mjs";

/**
 * animal slug → search terms (lowercase). A term matches if it appears
 * (case-insensitively) in an article's title OR anywhere in its keywords
 * array. Keep terms specific enough not to cross-match a different species
 * covered elsewhere in the corpus (e.g. "crocodile" alone is deliberately
 * avoided since both a Nile and a saltwater crocodile are in the corpus).
 */
const ANIMAL_TERMS = {
  lion: ["lion", "lions", "lioness"],
  leopard: ["leopard", "leopards"],
  tiger: ["tiger", "tigress"],
  "gray-wolf": ["wolf", "wolves"],
  "african-bush-elephant": ["elephant"],
  "nile-crocodile": ["nile crocodile"],
  "saltwater-crocodile": ["saltwater crocodile", "crocodylus porosus", "lolong"],
  "great-white-shark": ["great white shark", "white shark"],
  orca: ["orca", "killer whale"],
  "polar-bear": ["polar bear"],
  "grizzly-bear": ["grizzly"],
  "spotted-hyena": ["hyena", "hyenas"],
  cheetah: ["cheetah"],
  gorilla: ["gorilla"],
  "komodo-dragon": ["komodo dragon"],
  "common-octopus": ["octopus"],
  "african-wild-dog": ["wild dog", "lycaon pictus", "painted dog"],
  jaguar: ["jaguar"],
  "honey-badger": ["honey badger"],
  "king-cobra": ["king cobra"],
  "green-anaconda": ["anaconda"],
};

/** Upsert one edge, ignoring the "already exists" case so re-runs are free. */
async function upsertEdge(db, edge) {
  const { error } = await db
    .from("blog_entity_links")
    .upsert(edge, { onConflict: "source_type,source_id,target_type,target_id,relation", ignoreDuplicates: true });
  if (error) throw error;
}

async function wireComparisons(db) {
  const { data: comparisons, error } = await db
    .from("blog_comparisons")
    .select("id, slug, animal_a_id, animal_b_id")
    .eq("status", "published");
  if (error) throw error;

  let count = 0;
  for (const cmp of comparisons ?? []) {
    for (const animalId of [cmp.animal_a_id, cmp.animal_b_id]) {
      await upsertEdge(db, {
        source_type: "comparison",
        source_id: cmp.id,
        target_type: "animal",
        target_id: animalId,
        relation: "compares",
        weight: 100,
      });
      count += 1;
    }
  }
  log.ok(`comparison ↔ animal edges: ${count} upserted (${comparisons?.length ?? 0} comparisons)`);
}

async function wireAnimalArticles(db) {
  const [{ data: animals, error: animalsError }, { data: articles, error: articlesError }] = await Promise.all([
    db.from("blog_animals").select("id, slug").eq("status", "published"),
    db
      .from("blog_articles")
      .select("id, title, keywords")
      .eq("language", "en")
      .eq("status", "published")
      .eq("content_kind", "article"),
  ]);
  if (animalsError) throw animalsError;
  if (articlesError) throw articlesError;

  let subjectCount = 0;
  let relatedCount = 0;
  let animalsMatched = 0;

  for (const animal of animals ?? []) {
    const terms = ANIMAL_TERMS[animal.slug];
    if (!terms?.length) continue;

    let matchedAny = false;
    for (const article of articles ?? []) {
      const title = (article.title ?? "").toLowerCase();
      const keywordText = (article.keywords ?? []).join(" ").toLowerCase();

      const titleMatch = terms.some((term) => title.includes(term));
      const keywordMatch = terms.some((term) => keywordText.includes(term));
      if (!titleMatch && !keywordMatch) continue;

      matchedAny = true;
      const relation = titleMatch ? "subject" : "related";
      await upsertEdge(db, {
        source_type: "animal",
        source_id: animal.id,
        target_type: "article",
        target_id: article.id,
        relation,
        weight: titleMatch ? 20 : 10,
      });
      if (titleMatch) subjectCount += 1;
      else relatedCount += 1;
    }
    if (matchedAny) animalsMatched += 1;
  }

  log.ok(
    `animal ↔ article edges: ${subjectCount} subject + ${relatedCount} related upserted ` +
      `(${animalsMatched}/${animals?.length ?? 0} animals matched at least one article)`
  );
}

async function main() {
  const db = blogAdmin();
  log.info("knowledge-graph wiring pass");
  await wireComparisons(db);
  await wireAnimalArticles(db);
  log.info("done");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
