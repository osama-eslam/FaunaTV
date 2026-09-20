/**
 * What counts as marine.
 *
 * /ocean gathers content that already exists across two databases and five
 * content kinds. Nothing in either schema carries a "marine" boolean, so the
 * question "is this animal an ocean animal?" has to be answered somewhere —
 * and it is answered *here*, once, rather than inline at each of the four call
 * sites that need it.
 *
 * ------------------------------------------------------------------
 * Why taxonomy and not a text search
 * ------------------------------------------------------------------
 * The obvious alternative is to match the animal's `habitat` prose against
 * /ocean|marine|sea|coastal/. That was measured against the live corpus and is
 * wrong in both directions: it claims the aye-aye ("coastal forest"), the emu
 * ("coastal scrub"), the kiwi ("near sea level"), the red kangaroo and the
 * Tasmanian devil, while a phrasing that happens to say "continental shelf"
 * instead of "sea" slips through. Habitat prose is written for a reader, not
 * as a classifier, and it should not be pressed into service as one.
 *
 * Taxonomic rank is the honest signal: an order is a fact about the animal
 * that does not depend on how its profile was worded, it is already indexed,
 * and a species published next year lands in the right place with no edit
 * here. Everything the rank cannot decide is listed explicitly below, with the
 * reason it is on the list.
 *
 * ------------------------------------------------------------------
 * Why a curated list is acceptable alongside the rules
 * ------------------------------------------------------------------
 * Some orders genuinely straddle the shoreline — Testudines holds both sea
 * turtles and the alligator snapping turtle; Carnivora holds both seals and
 * the red fox — so no rank-level rule can separate them. For those, naming the
 * handful of species is more accurate than any rule, and a wrong answer is
 * visible (a desert tortoise in the ocean section) rather than silent.
 */

/** The shape this module needs. Satisfied by a `blog_animals` fact row. */
export type MarineTaxonomy = {
  slug: string;
  animal_group: string | null;
  taxon_class: string | null;
  taxon_order: string | null;
};

/**
 * Orders that are marine in their entirety — every living member of each one
 * lives in salt water, so membership alone settles it.
 *
 * Decapoda is included for the corpus's own reason rather than a universal
 * one: the order contains freshwater crayfish, but every decapod published
 * here (the American lobster, the Japanese spider crab) is a sea-floor
 * species, and a freshwater one added later would be caught by review long
 * before it reached a reader. Salmoniformes is deliberately *absent* — the
 * Atlantic salmon is named below instead, because it is anadromous rather than
 * marine and belongs here for a specific reason worth stating.
 */
const MARINE_ORDERS: ReadonlySet<string> = new Set([
  "Cetacea", // whales, dolphins, porpoises
  "Sirenia", // manatees, dugongs
  "Sphenisciformes", // penguins
  "Procellariiformes", // albatrosses, petrels
  "Octopoda",
  "Sepiida", // cuttlefish
  "Stomatopoda", // mantis shrimp
  "Myliobatiformes", // rays
  "Istiophoriformes", // billfish
  "Syngnathiformes", // seahorses, pipefish
  "Scorpaeniformes", // lionfish and relatives
  "Decapoda", // see the note above
]);

/**
 * Species the rank cannot reach, each with the reason it belongs.
 *
 * Kept as slugs because a slug is the one identifier that is stable across
 * both languages and both databases — a common name is per-language and a
 * uuid means nothing to a reader of this file.
 */
const MARINE_SPECIES: ReadonlySet<string> = new Set([
  // Sea turtles. Testudines also holds tortoises and the freshwater snapping
  // turtles, so the order cannot be used and the three sea-going species are
  // named instead.
  "green-sea-turtle",
  "loggerhead-sea-turtle",
  "leatherback-turtle",
  // A seabird in Charadriiformes, an order that is mostly waders and gulls.
  "atlantic-puffin",
  // Ursus maritimus is classified as a marine mammal by the IUCN and by the
  // US Marine Mammal Protection Act: it hunts from sea ice and is dependent on
  // the sea for everything it eats. The `animal_group` column files it under
  // the generic "mammal", so the rule below would miss it.
  "polar-bear",
  // Anadromous rather than marine, and here on purpose: the archive carries a
  // full ocean legend about the salmon run, and the species page is the
  // profile that legend sends a reader to.
  "atlantic-salmon",
  // Estuarine and genuinely sea-going — the only crocodilian that crosses open
  // ocean, and the subject of a marine comparison already in the corpus.
  "saltwater-crocodile",
]);

/**
 * True when this animal belongs in the ocean section.
 *
 * The `animal_group` check catches the twelve profiles an editor already
 * filed as "marine mammal", including the pinnipeds that sit in Carnivora
 * alongside every terrestrial bear and cat. `Chondrichthyes` — the whole
 * cartilaginous class — covers sharks and rays in one stroke, so a shark order
 * added later needs no edit here.
 */
export function isMarineAnimal(animal: MarineTaxonomy): boolean {
  return (
    animal.animal_group === "marine mammal" ||
    animal.taxon_class === "Chondrichthyes" ||
    (animal.taxon_order !== null && MARINE_ORDERS.has(animal.taxon_order)) ||
    MARINE_SPECIES.has(animal.slug)
  );
}

/**
 * The blog category whose articles, events and species accounts are marine.
 *
 * A slug, not the row's uuid: the uuid differs between the production blog
 * project and any restored copy of it, and a constant that is silently wrong
 * in one environment produces an ocean page that is simply empty there.
 */
export const MARINE_CATEGORY_SLUG = "marine";

/** The category slug ocean legends are filed under in the application database. */
export const OCEAN_CATEGORY_SLUG = "ocean";
