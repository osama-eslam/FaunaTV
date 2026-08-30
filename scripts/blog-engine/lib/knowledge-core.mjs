/**
 * Shared machinery for the knowledge-platform generators (animals,
 * comparisons). Sits beside core.mjs / images.mjs / validate.mjs rather than
 * duplicating them — same blogAdmin() client, same retry(), same Commons
 * image sourcing, same licence rules.
 */

import { blogAdmin, log, retry } from "./core.mjs";
import { sourceImageForTopic } from "./images.mjs";
import { SITE } from "./urls.mjs";

export { blogAdmin, log, retry, sourceImageForTopic };

/**
 * Slugify for both scripts — ASCII for English, Arabic-preserving for Arabic,
 * matching scripts/blog-engine/lib/core.mjs's slugifyEn/slugifyAr exactly so
 * animal and comparison slugs look identical in style to article slugs.
 */
export function slugifyEn(text) {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function slugifyAr(text) {
  return text
    .replace(/[ً-ْٰـ]/g, "")
    .replace(/[^ء-ي0-9a-zA-Z]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/**
 * Upsert one animal (facts row + two translation rows) from a content module
 * shaped like scripts/blog-engine/animals/*.mjs.
 *
 * Resumable by `slug`: re-running with the same key updates the same row
 * rather than creating a duplicate, exactly like the article generator.
 */
export async function upsertAnimal(db, animal) {
  const { data: existing } = await db
    .from("blog_animals")
    .select("id, featured_image_id")
    .eq("slug", animal.slug)
    .maybeSingle();

  let mediaId = existing?.featured_image_id ?? null;
  let imageStatus = mediaId ? "reused" : "none";
  if (!mediaId && animal.imageQueries?.length) {
    const media = await sourceImageForTopic(db, `animal-${animal.slug}`, animal.imageQueries);
    if (media) {
      mediaId = media.id;
      imageStatus = "uploaded";
    } else {
      imageStatus = "failed";
    }
  }

  const factsRow = {
    slug: animal.slug,
    scientific_name: animal.scientificName ?? null,
    taxon_class: animal.taxonClass ?? null,
    taxon_order: animal.taxonOrder ?? null,
    taxon_family: animal.taxonFamily ?? null,
    taxon_genus: animal.taxonGenus ?? null,
    taxon_species: animal.taxonSpecies ?? null,
    animal_group: animal.group,
    weight_min_kg: animal.weightMinKg ?? null,
    weight_max_kg: animal.weightMaxKg ?? null,
    weight_note: animal.weightNote ?? null,
    length_min_cm: animal.lengthMinCm ?? null,
    length_max_cm: animal.lengthMaxCm ?? null,
    length_note: animal.lengthNote ?? null,
    height_min_cm: animal.heightMinCm ?? null,
    height_max_cm: animal.heightMaxCm ?? null,
    height_note: animal.heightNote ?? null,
    lifespan_wild_years: animal.lifespanWildYears ?? null,
    lifespan_max_years: animal.lifespanMaxYears ?? null,
    lifespan_note: animal.lifespanNote ?? null,
    top_speed_kmh: animal.topSpeedKmh ?? null,
    speed_note: animal.speedNote ?? null,
    bite_force_psi: animal.biteForcePsi ?? null,
    bite_force_note: animal.biteForceNote ?? null,
    is_venomous: animal.isVenomous ?? false,
    venom_note: animal.venomNote ?? null,
    conservation_status: animal.conservationStatus ?? null,
    population_note: animal.populationNote ?? null,
    featured_image_id: mediaId,
    sources: animal.sources ?? [],
    faunatv_legend_slug: animal.faunatvLegendSlug ?? null,
    status: "draft",
  };

  const { data: row, error } = await retry(`upsert animal ${animal.slug}`, async () => {
    const result = await db.from("blog_animals").upsert(factsRow, { onConflict: "slug" }).select().single();
    if (result.error) throw result.error;
    return result;
  });
  if (error) throw error;

  for (const language of ["en", "ar"]) {
    const tr = animal[language];
    const trRow = {
      animal_id: row.id,
      language,
      common_name: tr.commonName,
      slug: tr.slug,
      summary: tr.summary,
      habitat: tr.habitat ?? null,
      distribution: tr.distribution ?? null,
      diet: tr.diet ?? null,
      hunting_behaviour: tr.huntingBehaviour ?? null,
      predators: tr.predators ?? null,
      threats: tr.threats ?? null,
      defences: tr.defences ?? null,
      senses: tr.senses ?? null,
      abilities: tr.abilities ?? null,
      reproduction: tr.reproduction ?? null,
      social_behaviour: tr.socialBehaviour ?? null,
      facts: tr.facts ?? [],
      seo_title: tr.seoTitle ?? null,
      seo_description: tr.seoDescription ?? null,
      canonical_url: `${SITE}${language === "en" ? "/en" : ""}/animals/${tr.slug}`,
      keywords: tr.keywords ?? [],
      image_alt: tr.imageAlt ?? null,
    };
    const { error: trError } = await db
      .from("blog_animal_translations")
      .upsert(trRow, { onConflict: "animal_id,language" });
    if (trError) throw trError;
  }

  await db.from("blog_animals").update({ status: "published", published_at: new Date().toISOString() }).eq("id", row.id);

  log.ok(`animal ${animal.slug} published (image: ${imageStatus})`);
  return row.id;
}

/** Look up an animal's id by slug — used to wire comparisons and entity links. */
export async function animalIdBySlug(db, slug) {
  const { data } = await db.from("blog_animals").select("id").eq("slug", slug).maybeSingle();
  return data?.id ?? null;
}

/**
 * Upsert one comparison (facts row + two translation rows) from a content
 * module shaped like scripts/blog-engine/comparisons-data.mjs.
 *
 * animal_a_id/animal_b_id are ordered by the database's own uuid comparison
 * (blog_comparisons_ordered check), not by which slug the content author
 * listed first — so prose must refer to animals by name, never by "A"/"B"
 * position, since which one lands in animal_a is not something this script
 * controls.
 *
 * Resumable by `slug`, exactly like upsertAnimal().
 */
export async function upsertComparison(db, comparison) {
  const [rawIdA, rawIdB] = await Promise.all([
    animalIdBySlug(db, comparison.animalASlug),
    animalIdBySlug(db, comparison.animalBSlug),
  ]);
  if (!rawIdA || !rawIdB) {
    throw new Error(
      `comparison ${comparison.slug}: missing animal row(s) for "${comparison.animalASlug}" / "${comparison.animalBSlug}" — run run-animals.mjs first`
    );
  }
  const [animal_a_id, animal_b_id] = rawIdA < rawIdB ? [rawIdA, rawIdB] : [rawIdB, rawIdA];

  const { data: existing } = await db
    .from("blog_comparisons")
    .select("id, featured_image_id")
    .eq("slug", comparison.slug)
    .maybeSingle();

  let mediaId = existing?.featured_image_id ?? null;
  let imageStatus = mediaId ? "reused" : "none";
  if (!mediaId && comparison.imageQueries?.length) {
    const media = await sourceImageForTopic(db, `comparison-${comparison.slug}`, comparison.imageQueries);
    if (media) {
      mediaId = media.id;
      imageStatus = "uploaded";
    } else {
      imageStatus = "failed";
    }
  }

  const factsRow = {
    slug: comparison.slug,
    animal_a_id,
    animal_b_id,
    featured_image_id: mediaId,
    sources: comparison.sources ?? [],
    faunatv_legend_slug: comparison.faunatvLegendSlug ?? null,
    status: "draft",
  };

  const { data: row, error } = await retry(`upsert comparison ${comparison.slug}`, async () => {
    const result = await db.from("blog_comparisons").upsert(factsRow, { onConflict: "slug" }).select().single();
    if (result.error) throw result.error;
    return result;
  });
  if (error) throw error;

  for (const language of ["en", "ar"]) {
    const tr = comparison[language];
    const trRow = {
      comparison_id: row.id,
      language,
      title: tr.title,
      slug: tr.slug,
      summary: tr.summary,
      key_differences: tr.keyDifferences ?? null,
      similarities: tr.similarities ?? null,
      body: tr.body ?? null,
      seo_title: tr.seoTitle ?? null,
      seo_description: tr.seoDescription ?? null,
      canonical_url: `${SITE}${language === "en" ? "/en" : ""}/compare/${tr.slug}`,
      keywords: tr.keywords ?? [],
      image_alt: tr.imageAlt ?? null,
    };
    const { error: trError } = await db
      .from("blog_comparison_translations")
      .upsert(trRow, { onConflict: "comparison_id,language" });
    if (trError) throw trError;
  }

  await db.from("blog_comparisons").update({ status: "published", published_at: new Date().toISOString() }).eq("id", row.id);

  log.ok(`comparison ${comparison.slug} published (image: ${imageStatus})`);
  return row.id;
}
