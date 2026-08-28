import { NextResponse } from "next/server";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { normaliseAccessCode } from "@/lib/promo/code";

/**
 * Redeeming a promotional code.
 *
 * ```
 * POST /api/access-codes/redeem   { code: "AB3KM-9PQR7" }
 *   200 { ok: true,  legendSlug, expiresAt }
 *   200 { ok: false, reason }        — an ordinary refusal, not an error
 * ```
 *
 * ------------------------------------------------------------------
 * Where the decision is actually made
 * ------------------------------------------------------------------
 * Not here. This route normalises the string, throttles the caller, and hands
 * it to `redeem_access_code()` in Postgres, which does everything that matters
 * inside one transaction under a row lock: checks the code is live, that this
 * account has not used it, that the cap is not reached, writes the entitlement
 * and the redemption, and increments the count.
 *
 * That placement is the point. Two tabs redeeming the last remaining use at
 * the same instant serialise on the lock; the unique index on
 * `(code_id, user_id)` refuses a second redemption by the same account even if
 * this route were bypassed entirely. Neither guarantee depends on code in this
 * file.
 *
 * The account comes from the verified session cookie inside the function, via
 * `auth.uid()`. There is no user id in the request for anyone to substitute.
 *
 * ------------------------------------------------------------------
 * Brute force
 * ------------------------------------------------------------------
 * A code is the only thing between a stranger and one paid story, so guessing
 * has to be made expensive. The keyspace does most of the work — 30^10 is
 * about 6 × 10^14 — but a keyspace alone permits unlimited attempts, and
 * unlimited attempts against many codes at once is a different sum.
 *
 * So attempts are counted per account, in memory, and refused past a modest
 * ceiling. Per *account* rather than per IP because redemption requires a
 * signed-in session: an attacker must therefore create and verify an account
 * per bucket, which is the actual cost being imposed. In-memory means the
 * counter is per lambda instance and resets on redeploy — a real limit, not a
 * perfect one, and appropriate to a mechanism whose real defence is the
 * keyspace. A durable counter belongs in the database if campaigns ever get
 * large enough to attract this.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PRIVATE = { "Cache-Control": "private, no-store" } as const;

/** Wrong guesses allowed per account, per window, before refusing outright. */
const MAX_ATTEMPTS = 10;
const WINDOW_MS = 10 * 60 * 1000;

const attempts = new Map<string, { count: number; resetAt: number }>();

function tooManyAttempts(userId: string): boolean {
  const now = Date.now();
  const entry = attempts.get(userId);

  if (!entry || entry.resetAt <= now) {
    attempts.set(userId, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  entry.count += 1;

  // Opportunistic sweep: without it the map grows for the lifetime of the
  // instance. Cheap, because it only runs when somebody is already failing.
  if (attempts.size > 5000) {
    for (const [key, value] of attempts) {
      if (value.resetAt <= now) attempts.delete(key);
    }
  }

  return entry.count > MAX_ATTEMPTS;
}

/** A successful redemption clears the counter — a real customer is not a threat. */
function clearAttempts(userId: string): void {
  attempts.delete(userId);
}

export async function POST(request: Request) {
  const supabase = await createSupabaseReadOnlyServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { ok: false, reason: "unauthenticated" },
      { status: 401, headers: PRIVATE }
    );
  }

  let body: { code?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, reason: "invalid" }, { status: 400, headers: PRIVATE });
  }

  if (tooManyAttempts(user.id)) {
    return NextResponse.json(
      { ok: false, reason: "rate_limited" },
      { status: 429, headers: PRIVATE }
    );
  }

  // Refused before touching the database: anything that is not ten characters
  // from the code alphabet cannot be a code, so there is nothing to look up.
  const code = typeof body.code === "string" ? normaliseAccessCode(body.code) : null;
  if (!code) {
    return NextResponse.json({ ok: false, reason: "invalid" }, { headers: PRIVATE });
  }

  // Called through the *session* client, not the service role. That is what
  // makes auth.uid() inside the function resolve to this reader — and it means
  // this route holds no credential that could grant access on its own.
  const { data, error } = await supabase.rpc("redeem_access_code", { p_code: code });

  if (error) {
    console.error("[access-codes/redeem] rpc failed", error);
    return NextResponse.json(
      { ok: false, reason: "server_error" },
      { status: 500, headers: PRIVATE }
    );
  }

  const result = (data ?? {}) as {
    ok?: boolean;
    reason?: string;
    legendSlug?: string;
    expiresAt?: string;
  };

  if (result.ok) clearAttempts(user.id);

  return NextResponse.json(result, { headers: PRIVATE });
}
