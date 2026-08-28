import { NextResponse } from "next/server";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { createSupabaseServiceClient, hasServiceRole } from "@/lib/supabase/service";
import { isPrimarySuperAdmin } from "@/lib/superAdmin/allowlist";
import { generateAccessCode } from "@/lib/promo/code";

/**
 * Managing promotional codes. **The owner only.**
 *
 * ```
 * GET    /api/access-codes?legendId=…   list the codes for one legend
 * POST   /api/access-codes              create one
 * PATCH  /api/access-codes              switch one off (or back on)
 * ```
 *
 * ------------------------------------------------------------------
 * The authorisation, and why it is this one
 * ------------------------------------------------------------------
 * `isPrimarySuperAdmin()` — the single owner address, not the admin
 * permissions table. A code is money: it opens paid content to whoever holds
 * it, for free. The brief asked for exactly one person to be able to mint
 * them, and tying that to the permissions panel would mean any future
 * administrator granted an unrelated permission could also print free access.
 *
 * The email comes from the verified session, never from the request.
 *
 * Everything below runs through the service role, because `access_codes` has
 * row-level security with **no permissive policy at all** — no ordinary role
 * can read it. That is deliberate: a reader who could list that table would
 * hold every live code on the platform.
 *
 * Failures answer 404, not 403. An endpoint that says "forbidden" confirms it
 * exists and is worth attacking; one that says "not found" tells a prober
 * nothing they did not already know.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PRIVATE = { "Cache-Control": "private, no-store" } as const;

/** The signed-in owner, or a response to return instead. */
async function requireOwner(): Promise<
  { ok: true; userId: string } | { ok: false; response: NextResponse }
> {
  const supabase = await createSupabaseReadOnlyServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !isPrimarySuperAdmin(user.email)) {
    return {
      ok: false,
      response: NextResponse.json({ error: "not_found" }, { status: 404, headers: PRIVATE }),
    };
  }

  if (!hasServiceRole()) {
    console.error("[access-codes] SUPABASE_SERVICE_ROLE_KEY is not configured");
    return {
      ok: false,
      response: NextResponse.json({ error: "not_configured" }, { status: 503, headers: PRIVATE }),
    };
  }

  return { ok: true, userId: user.id };
}

export async function GET(request: Request) {
  const owner = await requireOwner();
  if (!owner.ok) return owner.response;

  const legendId = new URL(request.url).searchParams.get("legendId");
  if (!legendId) {
    return NextResponse.json({ error: "missing_legend" }, { status: 400, headers: PRIVATE });
  }

  const service = createSupabaseServiceClient();
  const { data, error } = await service
    .from("access_codes")
    .select("*")
    .eq("legend_id", legendId)
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    console.error("[access-codes] list failed", error);
    return NextResponse.json({ error: "db_error" }, { status: 500, headers: PRIVATE });
  }

  return NextResponse.json({ codes: data ?? [] }, { headers: PRIVATE });
}

export async function POST(request: Request) {
  const owner = await requireOwner();
  if (!owner.ok) return owner.response;

  let body: {
    legendId?: unknown;
    durationHours?: unknown;
    maxRedemptions?: unknown;
    note?: unknown;
    validUntil?: unknown;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400, headers: PRIVATE });
  }

  const legendId = typeof body.legendId === "string" ? body.legendId : null;
  if (!legendId) {
    return NextResponse.json({ error: "missing_legend" }, { status: 400, headers: PRIVATE });
  }

  // Bounds are re-checked here as well as in the table's CHECK constraints.
  // The constraint is the guarantee; this is what turns a violation into a
  // readable message instead of a 500 from Postgres.
  const durationHours = Math.trunc(Number(body.durationHours));
  const maxRedemptions = Math.trunc(Number(body.maxRedemptions));

  if (!Number.isFinite(durationHours) || durationHours < 1 || durationHours > 720) {
    return NextResponse.json(
      { error: "invalid_duration", message: "Duration must be between 1 and 720 hours." },
      { status: 400, headers: PRIVATE }
    );
  }
  if (!Number.isFinite(maxRedemptions) || maxRedemptions < 1 || maxRedemptions > 100000) {
    return NextResponse.json(
      { error: "invalid_uses", message: "Uses must be between 1 and 100000." },
      { status: 400, headers: PRIVATE }
    );
  }

  const service = createSupabaseServiceClient();

  // The legend must exist and be premium. A code for a free legend would grant
  // nothing and read as broken; a code for a legend that does not exist would
  // be unredeemable, and both are worth refusing at the point of creation
  // rather than discovering when a reader types it in.
  const { data: legend } = await service
    .from("legends")
    .select("id, is_premium")
    .eq("id", legendId)
    .maybeSingle();

  if (!legend) {
    return NextResponse.json({ error: "legend_not_found" }, { status: 404, headers: PRIVATE });
  }
  if (!legend.is_premium) {
    return NextResponse.json(
      { error: "legend_not_premium", message: "This legend is already free." },
      { status: 400, headers: PRIVATE }
    );
  }

  // Retry on the astronomically unlikely collision rather than returning an
  // opaque unique-violation. Three attempts is generous: at 30^10 the second
  // is already superstition.
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const code = generateAccessCode();

    const { data, error } = await service
      .from("access_codes")
      .insert({
        code,
        legend_id: legendId,
        duration_hours: durationHours,
        max_redemptions: maxRedemptions,
        created_by: owner.userId,
        note: typeof body.note === "string" ? body.note.slice(0, 200) : null,
        valid_until: typeof body.validUntil === "string" ? body.validUntil : null,
      })
      .select("*")
      .single();

    if (!error) return NextResponse.json({ code: data }, { headers: PRIVATE });

    // 23505 is unique_violation — a collision. Anything else is a real fault.
    if (error.code !== "23505") {
      console.error("[access-codes] create failed", error);
      return NextResponse.json({ error: "db_error" }, { status: 500, headers: PRIVATE });
    }
  }

  return NextResponse.json({ error: "collision" }, { status: 500, headers: PRIVATE });
}

export async function PATCH(request: Request) {
  const owner = await requireOwner();
  if (!owner.ok) return owner.response;

  let body: { id?: unknown; isActive?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400, headers: PRIVATE });
  }

  const id = typeof body.id === "string" ? body.id : null;
  if (!id || typeof body.isActive !== "boolean") {
    return NextResponse.json({ error: "invalid_body" }, { status: 400, headers: PRIVATE });
  }

  const service = createSupabaseServiceClient();
  const { data, error } = await service
    .from("access_codes")
    .update({ is_active: body.isActive, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    console.error("[access-codes] update failed", error);
    return NextResponse.json({ error: "db_error" }, { status: 500, headers: PRIVATE });
  }

  // Switching a code off stops new redemptions and leaves granted access
  // alone. Said in the response so the interface can say it too, rather than
  // letting the owner assume it cut everyone off.
  return NextResponse.json(
    { code: data, note: "existing_access_unchanged" },
    { headers: PRIVATE }
  );
}
