import "server-only";

import { cache } from "react";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import type { SubscriptionPlanRow, UserSubscriptionRow } from "./types";

/**
 * Server-side access control for premium content.
 *
 * The authoritative rule lives in one place — the `has_legend_access(uuid)`
 * SQL function — and this module calls it rather than reimplementing it. That
 * matters because the same function backs the RLS policies on story_chapters,
 * legend_videos and legend_timelines. A second copy of the logic in TypeScript
 * would be a second thing to keep in step, and the two disagreeing means
 * either content leaking or a paying customer locked out.
 *
 * So: RLS is the enforcement, this is the *presentation* of the same decision
 * — what the page needs in order to render a lock instead of a chapter. Even
 * if every function here were bypassed, the database would still refuse to
 * return the rows.
 *
 * Wrapped in React's `cache()` so a page that asks about access in
 * generateMetadata and again while rendering makes one round trip.
 */

/**
 * True when the current user may read this legend's premium payload.
 *
 * Takes no user id on purpose. The SQL function reads `auth.uid()` from the
 * session itself, so there is no parameter for a caller to forge — passing a
 * user id would be an IDOR waiting to happen the first time some route read
 * one out of a request body.
 */
export const hasLegendAccess = cache(async (legendId: string): Promise<boolean> => {
  try {
    const supabase = await createSupabaseReadOnlyServerClient();
    const { data, error } = await supabase.rpc("has_legend_access", {
      p_legend_id: legendId,
    });
    if (error) {
      // Fail closed. An access check that errors must not become an unlock;
      // a paying customer briefly seeing a lock is recoverable, premium
      // content served to everyone is not.
      return false;
    }
    return data === true;
  } catch {
    return false;
  }
});

export type PremiumStatus = {
  isPremium: boolean;
  subscription: (UserSubscriptionRow & { plan: SubscriptionPlanRow | null }) | null;
};

const NOT_PREMIUM: PremiumStatus = { isPremium: false, subscription: null };

/**
 * The signed-in user's subscription state, for the profile page.
 *
 * Reads through the user's own session, so RLS restricts it to their row
 * without this code having to filter by user id — the pattern used throughout
 * the rest of the app.
 *
 * `expires_at > now()` is re-checked here rather than trusting `status`,
 * because status is only swept to 'expired' by expire_due_subscriptions().
 * Between the moment a subscription lapses and the moment that sweep runs, the
 * row still says 'active' — and access must stop at the lapse, not at the
 * sweep.
 */
export const getPremiumStatus = cache(async (): Promise<PremiumStatus> => {
  try {
    const supabase = await createSupabaseReadOnlyServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NOT_PREMIUM;

    const { data, error } = await supabase
      .from("user_subscriptions")
      .select("*, plan:subscription_plans(*)")
      .eq("status", "active")
      .gt("expires_at", new Date().toISOString())
      .order("expires_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error || !data) return NOT_PREMIUM;

    return {
      isPremium: true,
      subscription: data as UserSubscriptionRow & { plan: SubscriptionPlanRow | null },
    };
  } catch {
    return NOT_PREMIUM;
  }
});

/**
 * The legends the current user has bought outright.
 *
 * Used by the profile page to list purchases. Returns ids only — the caller
 * joins to whatever legend fields it needs.
 */
export const getEntitledLegendIds = cache(async (): Promise<string[]> => {
  try {
    const supabase = await createSupabaseReadOnlyServerClient();
    const { data, error } = await supabase
      .from("entitlements")
      .select("legend_id")
      .eq("status", "active");

    if (error || !data) return [];
    return data.map((row) => row.legend_id as string);
  } catch {
    return [];
  }
});
