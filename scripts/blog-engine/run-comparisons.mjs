/**
 * Animal comparison generator.
 *
 *   node scripts/blog-engine/run-comparisons.mjs                       # all comparisons
 *   node scripts/blog-engine/run-comparisons.mjs --only lion-vs-tiger  # one comparison
 *
 * Requires run-animals.mjs to have already published both animals in a pair —
 * upsertComparison() looks each one up by slug and fails loudly (not
 * silently) if either is missing, since a comparison with a dangling animal
 * reference is worse than one that never ran.
 *
 * Resumable: upsertComparison() keys on `slug`, so re-running never
 * duplicates a row — it updates the existing one, exactly like the animal
 * and article generators.
 */

import { blogAdmin, log, upsertComparison } from "./lib/knowledge-core.mjs";
import { COMPARISONS } from "./comparisons-data.mjs";

function arg(name) {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? null : (process.argv[i + 1] ?? true);
}

async function main() {
  const db = blogAdmin();
  const only = arg("only");
  const queue = only ? COMPARISONS.filter((c) => c.slug === only) : COMPARISONS;

  log.info(`comparison generator: ${queue.length} comparison(s)`);

  let ok = 0;
  let failed = 0;
  for (const comparison of queue) {
    try {
      await upsertComparison(db, comparison);
      ok += 1;
    } catch (error) {
      log.fail(`${comparison.slug}: ${error.message}`);
      failed += 1;
    }
  }

  log.info(`done: ${ok} published, ${failed} failed`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
