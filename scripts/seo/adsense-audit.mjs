#!/usr/bin/env node
/**
 * AdSense "low value content" regression audit.
 *
 *   npm run seo:adsense-audit                       # live site
 *   npm run seo:adsense-audit -- http://localhost:3000
 *
 * Crawls every URL in the sitemap the way a reviewer's crawler sees it (raw
 * server HTML) and fails (exit 1) when any page Google is invited to index or
 * monetise breaks one of the rules that caused the rejection:
 *
 *   THIN        indexable, ads-eligible, and under MIN_WORDS of main content
 *   EMBED-ADS   ads-eligible page whose content is an embedded YouTube video
 *   SITEMAP-NOINDEX  submitted in the sitemap but marked noindex
 *   ADS-TXT     ads.txt missing the publisher line
 *
 * "Ads-eligible" mirrors the loader in app/[lang]/layout.tsx: not noindex,
 * not an auth/premium route, and not under NO_ADS_PATH_PREFIXES
 * (lib/seo/contentQuality.ts). Keep the three in step.
 */
import process from "node:process";

const BASE = (process.argv[2] || "https://faunatv.com").replace(/\/$/, "");
const PUB = "pub-7122533733437182";
const MIN_WORDS = 500;
const CONCURRENCY = 10;
// Required trust pages: short by nature, reported but never failed.
const EXEMPT = /^\/(en\/)?(about|contact|legal)(\/|$)/;
const NO_ADS = /^\/(en\/)?(premium|login|register|profile|forgot-password|reset-password)(\/|$)|^\/(en\/)?(legend|ocean|world|category|animals|compare)\/./;

async function get(url) {
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; FaunaTV-AdSense-Audit)" }, redirect: "follow" });
  return { status: res.status, body: await res.text() };
}

const decode = (s) =>
  s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");

function analyse(html) {
  const stripped = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "");
  const main = stripped.match(/<main[\s\S]*?<\/main>/)?.[0] ?? stripped;
  const words = decode(main.replace(/<[^>]+>/g, " ")).split(/\s+/).filter(Boolean).length;
  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? "";
  const embeds = new Set([...html.matchAll(/youtube(?:-nocookie)?\.com\/embed\/([\w-]+)/g)].map((m) => m[1])).size;
  return { words, noindex: /noindex/i.test(robots), embeds };
}

async function sitemapUrls(url, seen = new Set()) {
  if (seen.has(url)) return [];
  seen.add(url);
  const { body } = await get(url);
  const locs = [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]).trim());
  if (/<sitemapindex/.test(body)) return (await Promise.all(locs.map((l) => sitemapUrls(l, seen)))).flat();
  return locs;
}

async function pool(items, n, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k]).catch((e) => ({ error: String(e) })); }
  }));
  return out;
}

const failures = [];
const notes = [];

const ads = await get(`${BASE}/ads.txt`).catch(() => ({ status: 0, body: "" }));
if (ads.status !== 200 || !ads.body.includes(`google.com, ${PUB}, DIRECT`)) failures.push(["ADS-TXT", "/ads.txt"]);

const urls = [...new Set(await sitemapUrls(`${BASE}/sitemap.xml`))];
console.log(`Auditing ${urls.length} sitemap URLs on ${BASE} …`);

const results = await pool(urls, CONCURRENCY, async (loc) => {
  const path = decodeURI(new URL(loc).pathname);
  // Fetch against BASE so a local run audits local pages even if the
  // sitemap prints the production host.
  const { status, body } = await get(BASE + new URL(loc).pathname);
  return { path, status, ...analyse(body) };
});

const counts = { ok: 0, adsEligible: 0 };
for (const r of results) {
  if (r.error) { failures.push(["FETCH", r.error]); continue; }
  if (r.status !== 200) { failures.push([`HTTP-${r.status}`, r.path]); continue; }
  if (r.noindex) { failures.push(["SITEMAP-NOINDEX", r.path]); continue; }
  const adsEligible = !NO_ADS.test(r.path);
  if (adsEligible) counts.adsEligible++;
  if (adsEligible && r.embeds > 0) failures.push(["EMBED-ADS", `${r.path} (${r.embeds} YouTube embeds)`]);
  if (r.words < MIN_WORDS) {
    if (EXEMPT.test(r.path)) notes.push(["SHORT-TRUST-PAGE", `${r.path} (${r.words} words)`]);
    else if (adsEligible) failures.push(["THIN", `${r.path} (${r.words} words)`]);
  }
  counts.ok++;
}

const group = (rows) => rows.reduce((m, [k, v]) => ((m[k] ??= []).push(v), m), {});
for (const [kind, list] of Object.entries(group(notes))) {
  console.log(`\nNOTE ${kind}: ${list.length}`);
  list.slice(0, 10).forEach((v) => console.log(`  ${v}`));
}
for (const [kind, list] of Object.entries(group(failures))) {
  console.log(`\nFAIL ${kind}: ${list.length}`);
  list.slice(0, 25).forEach((v) => console.log(`  ${v}`));
  if (list.length > 25) console.log(`  … and ${list.length - 25} more`);
}
console.log(`\n${counts.ok} pages checked, ${counts.adsEligible} ads-eligible, ${failures.length} failures.`);
process.exit(failures.length ? 1 : 0);
