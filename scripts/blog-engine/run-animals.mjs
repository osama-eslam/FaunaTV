/**
 * Animal encyclopedia generator.
 *
 *   node scripts/blog-engine/run-animals.mjs                # all animals
 *   node scripts/blog-engine/run-animals.mjs --only lion     # one animal
 *
 * Resumable: upsertAnimal() keys on `slug`, so re-running never duplicates a
 * row — it updates the existing one, exactly like the article generator.
 */

import { blogAdmin, log } from "./lib/knowledge-core.mjs";
import { upsertAnimal } from "./lib/knowledge-core.mjs";
import { ANIMALS } from "./animals-data.mjs";
import { ANIMALS_BATCH2A } from "./animals-batch2a-data.mjs";
import { ANIMALS_BATCH2B } from "./animals-batch2b-data.mjs";
import { ANIMALS_BATCH3 } from "./animals-batch3-data.mjs";

const ALL_ANIMALS = [...ANIMALS, ...ANIMALS_BATCH2A, ...ANIMALS_BATCH2B, ...ANIMALS_BATCH3];

function arg(name) {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? null : (process.argv[i + 1] ?? true);
}

async function main() {
  const db = blogAdmin();
  const only = arg("only");
  const queue = only ? ALL_ANIMALS.filter((a) => a.slug === only) : ALL_ANIMALS;

  log.info(`animal generator: ${queue.length} animal(s)`);

  let ok = 0;
  let failed = 0;
  for (const animal of queue) {
    try {
      await upsertAnimal(db, animal);
      ok += 1;
    } catch (error) {
      log.fail(`${animal.slug}: ${error.message}`);
      failed += 1;
    }
  }

  log.info(`done: ${ok} published, ${failed} failed`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
