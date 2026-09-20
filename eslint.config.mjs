import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      "no-console": ["error", { allow: ["warn", "error"] }],
    },
  },
  {
    /**
     * The blog content engine is a set of Node CLI scripts, not application
     * code. Three of the app's rules are actively wrong for it:
     *
     * - `no-console`: a generator that reports nothing while writing 100
     *   articles is unusable. stdout IS the interface here.
     * - `no-assign-module-variable`: this is a Next bundler rule about the
     *   `module` global in bundled code. These files are plain ESM run by
     *   `node`, never bundled, and `const module = await import(...)` is the
     *   ordinary way to load one.
     * - `import/no-anonymous-default-export`: content files are data
     *   documents whose whole purpose is one default-exported object.
     */
    // Same reasoning for scripts/seo/: the coverage report's entire output is
    // a table on stdout, so `no-console` would forbid it from doing its job.
    // And for scripts/assets/: the asset builder's output is the list of files
    // it wrote and how large each one came out, which is the only way to see
    // that a re-export has not quietly reintroduced a megabyte.
    files: [
      "scripts/blog-engine/**/*.mjs",
      "scripts/seo/**/*.mjs",
      "scripts/assets/**/*.mjs",
    ],
    rules: {
      "no-console": "off",
      "@next/next/no-assign-module-variable": "off",
      "import/no-anonymous-default-export": "off",
    },
  },
]);

export default eslintConfig;
