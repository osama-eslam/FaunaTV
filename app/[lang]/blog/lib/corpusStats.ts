import "server-only";
import { db, type ContentKind, type Language } from "./blog";

/**
 * How many published pages each knowledge section actually holds, per
 * language.
 *
 * Used by /llms.txt to state real totals instead of an adjective. "An
 * encyclopedia of animals" is a claim a reader has to take on trust; "412
 * species profiles in English" is a checkable fact, and checkable facts are
 * what an answer engine can repeat without hedging.
 *
 * ---------------------------------------------------------------------------
 * HEAD COUNTS, NOT ROWS
 * ---------------------------------------------------------------------------
 * Every query below is `select("*", { count: "exact", head: true })`, so
 * PostgREST returns the count in a header and no row data crosses the wire.
 * Counting a corpus of tens of thousands of rows by fetching them would be a
 * slow query on a route a crawler hits.
 *
 * Keyed by the same section paths as KNOWLEDGE_SECTIONS in lib/seo/entity.ts,
 * so the caller can look a section's total up by its route.
 */

/** `content_kind` for the five article-shaped corpora, keyed by route. */
const ARTICLE_SECTIONS: Record<string, ContentKind> = {
  "/blog": "article",
  "/events": "event",
  "/legends": "legend",
  "/extinct": "extinct",
  "/endangered": "endangered",
};

async function countArticles(language: Language, kind: ContentKind): Promise<number> {
  const { count } = await db
    .from("blog_articles")
    .select("*", { count: "exact", head: true })
    .eq("language", language)
    .eq("status", "published")
    .eq("content_kind", kind);
  return count ?? 0;
}

/**
 * The two entity-shaped corpora count their TRANSLATION rows, not their fact
 * rows.
 *
 * That is the honest number for a per-language total: an animal whose facts
 * exist but which has no Arabic translation is not an Arabic page, and
 * counting the fact row would claim it is. The inner join on a published
 * parent is what keeps drafts out.
 */
async function countEntities(
  table: "blog_animal_translations" | "blog_comparison_translations",
  parent: "animal" | "comparison",
  language: Language
): Promise<number> {
  const { count } = await db
    .from(table)
    .select(`*, ${parent}:${parent}_id!inner ( status )`, { count: "exact", head: true })
    .eq("language", language)
    .eq(`${parent}.status`, "published");
  return count ?? 0;
}

/**
 * Published page counts for every knowledge section in one language.
 *
 * A read failure returns an empty map rather than throwing. /llms.txt is a
 * descriptive document, and a database hiccup should cost it its counts, not
 * turn it into a 500 that a crawler records as the site being down.
 */
export async function countPublished(language: Language): Promise<Record<string, number>> {
  try {
    const articleEntries = Object.entries(ARTICLE_SECTIONS);
    const [articleCounts, animals, comparisons] = await Promise.all([
      Promise.all(articleEntries.map(([, kind]) => countArticles(language, kind))),
      countEntities("blog_animal_translations", "animal", language),
      countEntities("blog_comparison_translations", "comparison", language),
    ]);

    const counts: Record<string, number> = {
      "/animals": animals,
      "/compare": comparisons,
    };
    articleEntries.forEach(([path], index) => {
      counts[path] = articleCounts[index];
    });
    return counts;
  } catch (error) {
    console.error("[llms.txt] could not count the published corpus", error);
    return {};
  }
}
