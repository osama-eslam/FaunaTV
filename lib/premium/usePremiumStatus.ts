"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/lib/auth/useAuth";

/**
 * Reads the current user's premium standing from the server.
 *
 * The decision itself is made in app/api/premium/status/route.ts, from the
 * session cookie. Nothing here infers premium from anything the browser knows
 * — this hook only carries an answer it was given, which is the distinction
 * that keeps "is this user premium" a server-side question even on surfaces
 * that render in the browser.
 *
 * A signed-out visitor never triggers a request: not being signed in is
 * already a complete answer, and the ad gate runs on every page, so a fetch
 * per page load for anonymous traffic would be pure waste.
 *
 * The response is memoised per user id at module scope so the profile card,
 * the ad gate and the post-checkout screen share one round trip. `refresh()`
 * exists for the one moment that cache is knowingly stale — immediately after
 * a payment activates.
 */

export type PremiumStatusPayload = {
  isPremium: boolean;
  subscription: {
    /** The plan that was actually paid for — used to mark that card active. */
    planId: string;
    planNameAr: string | null;
    planNameEn: string | null;
    billingInterval: "week" | "month" | "year" | null;
    expiresAt: string;
    startedAt: string;
  } | null;
  purchasedLegends: number;
  /** Ids of legends bought outright — lets a card render unlocked instead of locked. */
  entitledLegendIds: string[];
};

const ANONYMOUS: PremiumStatusPayload = {
  isPremium: false,
  subscription: null,
  purchasedLegends: 0,
  entitledLegendIds: [],
};

let cache: { key: string; promise: Promise<PremiumStatusPayload> } | null = null;

function load(key: string, force: boolean): Promise<PremiumStatusPayload> {
  if (!force && cache?.key === key) return cache.promise;

  const promise = fetch("/api/premium/status", {
    // Same-origin credentials so the session cookie travels; `no-store` so a
    // subscription that just activated is never read from the bfcache.
    credentials: "same-origin",
    cache: "no-store",
  })
    .then(async (response) => {
      if (!response.ok) return ANONYMOUS;
      const body = (await response.json()) as Partial<PremiumStatusPayload>;
      // Normalised rather than cast. Every consumer treats these as present,
      // and a response from a deployment that predates a field would
      // otherwise reach the UI as `undefined` and throw on `.includes`.
      return {
        isPremium: body.isPremium === true,
        subscription: body.subscription ?? null,
        purchasedLegends: body.purchasedLegends ?? 0,
        entitledLegendIds: Array.isArray(body.entitledLegendIds) ? body.entitledLegendIds : [],
      } satisfies PremiumStatusPayload;
    })
    // Fail closed. A network error must not read as an upgrade.
    .catch(() => ANONYMOUS);

  cache = { key, promise };
  return promise;
}

export type PremiumStatusState = {
  /** True only once an answer has arrived (or been ruled out by being signed out). */
  ready: boolean;
  status: PremiumStatusPayload;
  refresh: () => void;
};

export function usePremiumStatus(): PremiumStatusState {
  const { user, loading: authLoading } = useAuth();
  const key = user?.id ?? "anon";

  const [fetched, setFetched] = useState<{ key: string; status: PremiumStatusPayload } | null>(
    null
  );
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    // Wait for auth to settle. Treating the brief pre-resolution window as
    // "signed out" would flash ads at a subscriber on every navigation.
    // A signed-out visitor needs no request at all — see below.
    if (authLoading || !user) return;

    let active = true;
    void load(key, nonce > 0).then((status) => {
      // The user may have changed while this was in flight; a stale answer
      // applied to a new session would be wrong in both directions.
      if (active) setFetched({ key, status });
    });

    return () => {
      active = false;
    };
  }, [key, user, authLoading, nonce]);

  const refresh = useCallback(() => {
    cache = null;
    setNonce((n) => n + 1);
  }, []);

  // Being signed out is already a complete answer, and it is known during
  // render. Deriving it here rather than writing it from an effect avoids a
  // second render pass on every page load for anonymous traffic — which is
  // most traffic, and which mounts this hook through the ad gate.
  const signedOut = !authLoading && !user;
  const hasAnswer = fetched?.key === key;

  return {
    ready: signedOut || hasAnswer,
    status: !signedOut && hasAnswer ? fetched.status : ANONYMOUS,
    refresh,
  };
}
