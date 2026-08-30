import fs from "node:fs";
const p = "scripts/blog-engine/lib/validate.mjs";
let s = fs.readFileSync(p, "utf8");

const old = `  const intro = body.split(/^##\s/m)[0] ?? "";
  if (countWords(intro) < 40) errors.push("no meaningful introduction before the first section");`;

const neu = `  // The intro floor is language-aware for the same reason minWords is: Arabic
  // carries the same content in materially fewer words, so a blind 40-word
  // threshold was failing perfectly good Arabic ledes and would have pushed a
  // translator into padding — the exact opposite of quality.
  const introFloor = language === "ar" ? 30 : 40;
  const intro = body.split(/^##\s/m)[0] ?? "";
  if (countWords(intro) < introFloor) {
    errors.push(\`no meaningful introduction before the first section (\${countWords(intro)} words, min \${introFloor})\`);
  }`;

if (s.split(old).length !== 2) throw new Error("intro anchor not found");
s = s.replace(old, neu);
fs.writeFileSync(p, s);
console.log("validator intro threshold is now language-aware");
