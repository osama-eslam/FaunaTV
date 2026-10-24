// Loads .env.local and returns a service-role client for the BLOG project.
import fs from "node:fs";
import { createClient } from "@supabase/supabase-js";

export function loadEnv() {
  if (!fs.existsSync(".env.local")) return;
  for (const line of fs.readFileSync(".env.local", "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^"|"$/g, "");
  }
}

export function blogAdmin() {
  loadEnv();
  const url = process.env.BLOG_SUPABASE_URL;
  const key = process.env.BLOG_SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("BLOG_SUPABASE_URL / BLOG_SUPABASE_SECRET_KEY missing");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
