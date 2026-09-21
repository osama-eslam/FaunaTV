"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { hasAuthCookie } from "@/lib/auth/sessionCookie";

type AuthState = { user: User | null; loading: boolean };

/**
 * Thin wrapper around Supabase Auth's own client-side session. Used by Header
 * (the login/avatar button) and the profile/activity-tracking code.
 *
 * Two things changed here, both for the same reason: Header is mounted on
 * every page, so a static `import { supabase }` at the top of this file put
 * the 246KB Supabase client into the initial, render-blocking JavaScript of
 * the entire site in order to decide which of two icons to draw.
 *
 *   1. The import is dynamic, so the client is fetched as its own chunk after
 *      hydration rather than ahead of it.
 *   2. It is not fetched at all when there is no session cookie — which is
 *      every signed-out reader and every crawler, so nearly all traffic. The
 *      state resolves straight to "signed out", which is what the absence of
 *      the cookie already said.
 *
 * What (2) gives up: a sign-in performed in ANOTHER tab is not reflected in
 * this one until it navigates, because there is no `onAuthStateChange`
 * subscription listening. Within a tab nothing changes — the auth screens
 * import the client directly, so by the time any page mounts this hook after
 * a sign-in the cookie is there and the subscription is live.
 */
export function useAuth(): AuthState {
  // Starting as `loading: true` with no cookie would leave every signed-out
  // page in a pending state it never leaves, since nothing would resolve it.
  const [state, setState] = useState<AuthState>({ user: null, loading: hasAuthCookie() });

  useEffect(() => {
    // Nothing to resolve, and nothing to set: the initial state above already
    // read the same cookie and settled on "signed out, not loading".
    if (!hasAuthCookie()) return;

    let cancelled = false;
    let unsubscribe: (() => void) | null = null;

    void import("@/lib/supabase").then(({ supabase }) => {
      if (cancelled) return;

      void supabase.auth.getUser().then(({ data }) => {
        if (!cancelled) setState({ user: data.user, loading: false });
      });

      const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
        if (!cancelled) setState({ user: session?.user ?? null, loading: false });
      });
      unsubscribe = () => subscription.subscription.unsubscribe();
    });

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, []);

  return state;
}
