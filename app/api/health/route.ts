import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";

/**
 * Real health checks for the Command Center's status strip — no decorative
 * green dots. Each subsystem is actually probed with a timed network call;
 * "down" means the call genuinely failed, "degraded" means it succeeded but
 * was slow (>2s), "operational" otherwise.
 *
 * Admin-gated for the same reason the probes are real: every call fans out
 * into three upstream requests (database, auth, storage), so left open this
 * would be both an unauthenticated way to generate load on those subsystems
 * and a public readout of their status. The only caller is the Command
 * Center's own status strip, which already runs behind an admin session.
 */
export const runtime = "nodejs";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/**
 * Must stay identical to MEDIA_BUCKET in lib/supabase.ts — see the note there
 * for why the bucket keeps its pre-rebrand name. Duplicated rather than
 * imported because that module instantiates the browser client at import time.
 *
 * This probe named a bucket that did not exist from the rename until now, so
 * the Command Center's storage light has been reporting "down" continuously —
 * correctly, as it turns out, just not for the reason it appeared to give.
 */
const MEDIA_BUCKET = "wild-legends-media";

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
  const sessionClient = await createSupabaseReadOnlyServerClient();

  const {
    data: { user },
  } = await sessionClient.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "يجب تسجيل الدخول." }, { status: 401 });
  }

  const { data: isAdmin, error: adminCheckError } = await sessionClient.rpc("is_active_admin");
  if (adminCheckError || !isAdmin) {
    return NextResponse.json({ error: "غير مصرَّح لك بتنفيذ هذا الإجراء." }, { status: 403 });
  }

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
      const { error } = await supabase.storage.from(MEDIA_BUCKET).list("", { limit: 1 });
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
