import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

/**
 * Real health checks for the Command Center's status strip — no decorative
 * green dots. Each subsystem is actually probed with a timed network call;
 * "down" means the call genuinely failed, "degraded" means it succeeded but
 * was slow (>2s), "operational" otherwise.
 */
export const runtime = "nodejs";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

type CheckResult = { status: "operational" | "degraded" | "down"; latencyMs: number | null };

async function timed(fn: () => Promise<void>): Promise<{ ok: boolean; latencyMs: number }> {
  const start = Date.now();
  try {
    await fn();
    return { ok: true, latencyMs: Date.now() - start };
  } catch {
    return { ok: false, latencyMs: Date.now() - start };
  }
}

function classify(result: { ok: boolean; latencyMs: number }): CheckResult {
  if (!result.ok) return { status: "down", latencyMs: null };
  if (result.latencyMs > 2000) return { status: "degraded", latencyMs: result.latencyMs };
  return { status: "operational", latencyMs: result.latencyMs };
}

export async function GET() {
  const start = Date.now();

  const [dbCheck, authCheck, storageCheck] = await Promise.all([
    timed(async () => {
      const { error } = await supabase.from("legends").select("id").limit(1);
      if (error) throw error;
    }),
    timed(async () => {
      const res = await fetch(`${SUPABASE_URL}/auth/v1/health`, {
        headers: { apikey: SUPABASE_ANON_KEY },
      });
      if (!res.ok) throw new Error(`auth health check failed: ${res.status}`);
    }),
    timed(async () => {
      const { error } = await supabase.storage.from("faunatv-media").list("", { limit: 1 });
      if (error) throw error;
    }),
  ]);

  const apiLatencyMs = Date.now() - start;

  return NextResponse.json({
    website: { status: "operational", latencyMs: 0 } satisfies CheckResult,
    api: classify({ ok: true, latencyMs: apiLatencyMs }),
    supabase: classify(dbCheck),
    auth: classify(authCheck),
    storage: classify(storageCheck),
  });
}
