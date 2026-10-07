/**
 * Escapes Arabic punctuation and digits in the RSC payload Next.js inlines
 * into the HTML (`self.__next_f.push(...)`). Runs on postinstall and prebuild,
 * because the change lives in node_modules and every install resets it.
 *
 * Why: React carries any string of 1024+ characters as a text row prefixed
 * with its length in UTF-8 bytes. Google's AdSense renderer (the one behind
 * the dashboard preview) rewrites the Arabic comma `،` (2 bytes) to `,`
 * (1 byte) — and the semicolon `؛` likewise — in the page source before it
 * runs, so every long Arabic text in the payload comes up short. The parser
 * then reads past the row into the next one, hits a row ID it has already
 * resolved, and throws "t.reason.enqueueModel is not a function"; the whole
 * page falls into the error boundary, which is all the preview ever shows.
 *
 * Written as `\u060c`, the character never appears in the source for the
 * renderer to rewrite, and the JavaScript string the browser evaluates is
 * identical, so a real visitor gets byte-for-byte the same payload. Only the
 * HTML serialisation changes, and only for these rare characters.
 *
 * The patch extends Next's own escape table (the `&`, `<`, `>`, U+2028/9
 * one used for `htmlEscapeJsonString`), which is only ever applied to JSON
 * inlined in <script> tags — where `\uXXXX` is always valid. Idempotent. If a
 * Next upgrade changes the minified code, it warns and leaves the file
 * alone: the site keeps working; only the AdSense preview would regress.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const CHARS = [
  0x060c, // ، ARABIC COMMA
  0x061b, // ؛ ARABIC SEMICOLON
  0x061f, // ؟ ARABIC QUESTION MARK
  0x066a, // ٪ ARABIC PERCENT SIGN
  0x066b, // ٫ ARABIC DECIMAL SEPARATOR
  0x066c, // ٬ ARABIC THOUSANDS SEPARATOR
  0x066d, // ٭ ARABIC FIVE POINTED STAR
  0x06d4, // ۔ ARABIC FULL STOP
  ...Array.from({ length: 10 }, (_, i) => 0x0660 + i), // ٠-٩
  ...Array.from({ length: 10 }, (_, i) => 0x06f0 + i), // ۰-۹
];

const hex = (c) => c.toString(16).padStart(4, "0");
// As they appear in the minified source: the key is a JS escape (`"\u060c"`),
// the value an escaped backslash (`"\\u060c"`).
const EXTRA_ENTRIES = CHARS.map((c) => `,"\\u${hex(c)}":"\\\\u${hex(c)}"`).join("");
const EXTRA_CLASS = CHARS.map((c) => `\\u${hex(c)}`).join("");
const MARKER = `"\\u${hex(CHARS[0])}":"\\\\u${hex(CHARS[0])}"`;

// `{"&":"\\u0026",...,"\u2029":"\\u2029"},NAME=/[&><\u2028\u2029]/g`
const PATTERN =
  /(\{"&":"\\\\u0026",">":"\\\\u003e","<":"\\\\u003c","\\u2028":"\\\\u2028","\\u2029":"\\\\u2029")\},([\w$]+)=\/\[&><\\u2028\\u2029\]\/g/g;

let nextDir;
try {
  nextDir = path.dirname(createRequire(import.meta.url).resolve("next/package.json"));
} catch {
  console.warn("[patch-next-flight-escape] next is not installed; nothing to patch.");
  process.exit(0);
}

const runtimeDir = path.join(nextDir, "dist", "compiled", "next-server");
let patched = 0;
let already = 0;
let candidates = 0;

for (const name of fs.readdirSync(runtimeDir)) {
  if (!/^app-page.*\.runtime\.(prod|dev)\.js$/.test(name)) continue;
  candidates++;
  const file = path.join(runtimeDir, name);
  const src = fs.readFileSync(file, "utf8");
  if (src.includes(MARKER)) {
    already++;
    continue;
  }
  let hits = 0;
  const out = src.replace(PATTERN, (_, mapBody, varName) => {
    hits++;
    return `${mapBody}${EXTRA_ENTRIES}},${varName}=/[&><\\u2028\\u2029${EXTRA_CLASS}]/g`;
  });
  if (hits !== 1) {
    console.warn(
      `[patch-next-flight-escape] ${name}: expected 1 escape table, found ${hits}; left unchanged.`
    );
    continue;
  }
  fs.writeFileSync(file, out);
  patched++;
}

if (candidates === 0 || patched + already === 0) {
  console.warn(
    "[patch-next-flight-escape] No Next.js runtime was patched. The AdSense preview will " +
      "show the error page again until this script is updated for this Next.js version."
  );
} else {
  process.stdout.write(
    `[patch-next-flight-escape] ${patched} patched, ${already} already patched (of ${candidates}).\n`
  );
}
