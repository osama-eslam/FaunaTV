import { NextResponse } from "next/server";
import { getPremiumStatus, getEntitledLegendIds } from "@/lib/premium/access";

/**
 * The signed-in user's own premium standing.
 *
 * Exists so client-rendered surfaces — the profile card, the post-checkout
 * screen, the ad gate — can act on a decision the *server* made, instead of
 * inferring one in the browser. The browser asks; it never concludes.
 *
 * ------------------------------------------------------------------
 * What this endpoint is and is not
 * ------------------------------------------------------------------
 * It is **not** the access control for premium content. That lives in RLS and
 * in has_legend_access(), and it holds whether or not this route is ever
 * called. Someone who forges a `{ isPremium: true }` response in their own
 * devtools changes what their own profile card says and stops their own ads
 * rendering; the chapters, videos and timeline stay exactly as unreachable as
 * they were, because Postgres — not this JSON — decides what rows come back.
 *
 * The user is taken from the verified session cookie, so there is no id to
 * substitute and no way to read anyone else's standing.
 *
 * `private, no-store` is load-bearing: this response is per-user, and a shared
 * or CDN cache serving one visitor's subscription state to another would be
 * both a privacy leak and a free upgrade.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [status, entitledLegendIds] = await Promise.all([
      getPremiumStatus(),
      getEntitledLegendIds(),
    ]);

    const plan = status.subscription?.plan ?? null;

    return NextResponse.json(
      {
        isPremium: status.isPremium,
        subscription: status.subscription
          ? {
              /**
               * The plan actually purchased, so the pricing page can mark that
               * exact card active. Taken from user_subscriptions.plan_id,
               * which activate_payment copies from the transaction — so it is
               * the plan that was paid for, never one inferred from a price.
               */
              planId: status.subscription.plan_id,
              // Both languages travel together so the client can render in
              // whichever tree it is in without this route needing to be told.
              planNameAr: plan?.name_ar ?? null,
              planNameEn: plan?.name_en ?? null,
              billingInterval: plan?.billing_interval ?? null,
              expiresAt: status.subscription.expires_at,
              startedAt: status.subscription.started_at,
            }
          : null,
        /** Legends bought outright — access that survives a lapsed subscription. */
        purchasedLegends: entitledLegendIds.length,
        /**
         * Which ones, so a poster card can show a premium legend as unlocked
         * rather than locked. Display only, and the reader's own data: it
         * names legends they already have, and reveals nothing about any they
         * do not. The rows behind those ids stay governed by RLS either way.
         */
        entitledLegendIds,
      },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch {
    // Fail closed, and quietly: an error here must read as "not premium"
    // rather than surfacing an error state on an unrelated page.
    return NextResponse.json(
      { isPremium: false, subscription: null, purchasedLegends: 0, entitledLegendIds: [] },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  }
}
