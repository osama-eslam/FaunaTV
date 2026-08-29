/**
 * Fauna TV blog content engine — shared core.
 *
 * Environment loading, the blog Supabase client, slugs, and the run log.
 *
 * THE ONE RULE THIS FILE ENFORCES: every client built here points at the
 * DEDICATED blog project. The application's Supabase project is reached
 * through NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY and those names
 * are never read in this directory. `assertNotAppProject` below turns that
 * from a convention into a check that actually fails.
 */

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const ROOT = path.resolve(import.meta.dirname, "..", "..", "..");

/** The application's Supabase project ref. Nothing here may ever address it. */
const APP_PROJECT_REF = "gkxcuxdzlgabirqdfnbt";

/**
 * Minimal .env.local reader.
 *
 * Node does not load .env.local on its own and these scripts run outside Next,
 * so the file is parsed here. Deliberately simple: `KEY=value`, comments and
 * blank lines skipped, no interpolation, no `export` prefix handling — the
 * file it reads is one this repo controls.
 */
export function loadEnv() {
  const file = path.join(ROOT, ".env.local");
  if (!fs.existsSync(file)) throw new Error(`Missing ${file}`);

  for (const raw of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  }
}

function assertNotAppProject(url) {
  if (url.includes(APP_PROJECT_REF)) {
    throw new Error(
      "REFUSING TO RUN: the blog engine was pointed at the Fauna TV application " +
        "Supabase project. The blog uses its own project; check BLOG_SUPABASE_URL."
    );
  }
}

/**
 * Service-role client for the blog project.
 *
 * Bypasses RLS, which is exactly what a content generator needs and exactly
 * what must never reach a browser. Only ever constructed from a Node script.
 */
export function blogAdmin() {
  loadEnv();
  const url = process.env.BLOG_SUPABASE_URL;
  const key = process.env.BLOG_SUPABASE_SECRET_KEY;
  if (!url) throw new Error("Missing BLOG_SUPABASE_URL");
  if (!key) {
    throw new Error(
      "Missing BLOG_SUPABASE_SECRET_KEY — privileged blog operations need the " +
        "server-side secret key; the publishable key cannot write."
    );
  }
  assertNotAppProject(url);

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function blogStorageUrl(bucket, objectPath) {
  const url = process.env.BLOG_SUPABASE_URL;
  return `${url}/storage/v1/object/public/${bucket}/${objectPath}`;
}

export const BUCKET = "blog-media";

/* -------------------------------------------------------------------------- */
/* Slugs                                                                       */
/* -------------------------------------------------------------------------- */

/**
 * English slug: lowercase, ASCII, hyphenated.
 *
 * Deterministic, because the slug IS the resumability key — a re-run must
 * derive the identical slug for the identical topic or the unique constraint
 * on (language, slug) stops protecting anything.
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

/**
 * Arabic slug: keep Arabic letters, strip diacritics and punctuation.
 *
 * Arabic URLs are percent-encoded by the browser but display as readable
 * Arabic in the address bar and in search results, which is worth more to an
 * Arabic reader than an ASCII transliteration they would have to decode.
 */
export function slugifyAr(text) {
  return text
    .replace(/[ً-ْٰـ]/g, "")
    .replace(/[^ء-ي0-9a-zA-Z]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/* -------------------------------------------------------------------------- */
/* Content measurements                                                        */
/* -------------------------------------------------------------------------- */

/** Word count that works for both scripts — Arabic has no Latin word breaks. */
export function countWords(markdown) {
  const plain = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`|-]/g, " ");
  return plain.split(/\s+/).filter(Boolean).length;
}

/** ~220 wpm, floored at 1 — a reading time of 0 reads as a bug to a reader. */
export function readingMinutes(markdown) {
  return Math.max(1, Math.round(countWords(markdown) / 220));
}

/* -------------------------------------------------------------------------- */
/* Run log                                                                     */
/* -------------------------------------------------------------------------- */

const stamp = () => new Date().toISOString().slice(11, 19);

export const log = {
  info: (msg) => console.log(`[${stamp()}] ${msg}`),
  step: (msg) => console.log(`[${stamp()}] → ${msg}`),
  ok: (msg) => console.log(`[${stamp()}] ✓ ${msg}`),
  warn: (msg) => console.log(`[${stamp()}] ! ${msg}`),
  fail: (msg) => console.log(`[${stamp()}] ✗ ${msg}`),
};

/**
 * Retry with exponential backoff.
 *
 * Section 29 of the brief: one failure must not end the run. Network calls to
 * Supabase and Wikimedia are the two things that fail transiently here, and
 * both are idempotent enough to retry safely (upserts, GETs).
 */
export async function retry(label, fn, attempts = 3) {
  let lastError;
  for (let i = 1; i <= attempts; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (i < attempts) {
        const wait = 400 * 2 ** (i - 1);
        log.warn(`${label} failed (attempt ${i}/${attempts}), retrying in ${wait}ms`);
        await new Promise((r) => setTimeout(r, wait));
      }
    }
  }
  throw new Error(`${label} failed after ${attempts} attempts: ${lastError?.message}`);
}
