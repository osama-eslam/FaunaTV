import { NextResponse } from "next/server";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { createSupabaseServiceClient, hasServiceRole } from "@/lib/supabase/service";
import { syncPayPalPlans } from "@/lib/paypal/plans";
import { isPayPalLive, PayPalError } from "@/lib/paypal/client";
import type { SubscriptionPlanRow } from "@/lib/premium/types";

/**
 * Create (or read back) the PayPal billing plans behind our own.
 *
 * ```
 * GET  /api/paypal/plans   — what exists now. Safe, read-only.
 * POST /api/paypal/plans   — create any that are missing. Administrators only.
 * ```
 *
 * ------------------------------------------------------------------
 * Why POST is gated on an administrator
 * ------------------------------------------------------------------
 * On a live account this creates real billing plans on the merchant's PayPal,
 * and **PayPal plans cannot be deleted — only deactivated**. An unauthenticated
 * or lazily-triggered version of this would let anyone who found the URL litter
 * the account permanently.
 *
 * It is idempotent against our own database: a plan row that already carries a
 * `paypal_plan_id` is skipped, and each creation carries a `PayPal-Request-Id`
 * derived from our plan id so a retried request returns the original rather
 * than making a second one.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** The signed-in caller, if they are on the super-admin allowlist. */
async function requireAdmin(): Promise<{ ok: true } | { ok: false; response: NextResponse }> {
  const supabase = await createSupabaseReadOnlyServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return {
      ok: false,
      response: NextResponse.json({ error: "unauthenticated" }, { status: 401 }),
    };
  }

  const allowlist = (process.env.SUPER_ADMIN_EMAILS ?? "")
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);

  if (!allowlist.includes(user.email.toLowerCase())) {
    // 403 rather than 404: the caller is authenticated and this is a real
    // endpoint they simply may not use.
    return { ok: false, response: NextResponse.json({ error: "forbidden" }, { status: 403 }) };
  }

  return { ok: true };
}

export async function GET() {
  const admin = await requireAdmin();
  if (!admin.ok) return admin.response;

  if (!hasServiceRole()) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const service = createSupabaseServiceClient();
  const { data } = await service
    .from("subscription_plans")
    .select("*")
    .order("sort_order", { ascending: true });

  const plans = (data ?? []) as SubscriptionPlanRow[];

  return NextResponse.json(
    {
      mode: isPayPalLive() ? "live" : "sandbox",
      // Live and sandbox plan ids are different objects on different systems.
      // Saying which one these belong to prevents the "the id is right but
      // nothing works" afternoon that follows switching PAYPAL_MODE.
      note: "PayPal plan ids are per-mode. Switching PAYPAL_MODE means creating them again.",
      plans: plans.map((plan) => ({
        id: plan.id,
        name: plan.name_en,
        interval: plan.billing_interval,
        intervalCount: plan.interval_count,
        priceUsd: (plan.price_usd_minor / 100).toFixed(2),
        isActive: plan.is_active,
        paypalPlanId: plan.paypal_plan_id ?? null,
      })),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST() {
  const admin = await requireAdmin();
  if (!admin.ok) return admin.response;

  if (!hasServiceRole()) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  try {
    const results = await syncPayPalPlans();
    return NextResponse.json(
      {
        mode: isPayPalLive() ? "live" : "sandbox",
        created: results.filter((result) => result.created).length,
        plans: results,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    const detail = error instanceof PayPalError ? error.message : String(error);
    console.error("[paypal/plans] sync failed", detail);
    // The detail is returned because this endpoint is administrators-only and
    // the message can carry a created-but-unsaved plan id that must not be lost.
    return NextResponse.json({ error: "sync_failed", detail }, { status: 502 });
  }
}
