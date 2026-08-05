"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export type AdminRpcState<T> =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; data: T };

/**
 * Generic caller for the admin_* RPCs (all security-definer, all gated by
 * is_active_admin() — see supabase/migrations/20260804_analysis_and_permissions.sql).
 * No synchronous setState inside the mount effect (first statement is always
 * the RPC call itself) — matches the pattern already established in
 * lib/useProfileData.ts to satisfy react-hooks/set-state-in-effect.
 */
export function useAdminRpc<T>(fn: string, args?: Record<string, unknown>) {
  const [state, setState] = useState<AdminRpcState<T>>({ status: "loading" });
  const argsKey = JSON.stringify(args ?? {});

  const load = useCallback(() => {
    setState({ status: "loading" });
    void supabase.rpc(fn, args).then(({ data, error }) => {
      setState(error ? { status: "error", message: error.message } : { status: "ready", data: data as T });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fn, argsKey]);

  useEffect(() => {
    let cancelled = false;
    void supabase.rpc(fn, args).then(({ data, error }) => {
      if (cancelled) return;
      setState(error ? { status: "error", message: error.message } : { status: "ready", data: data as T });
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fn, argsKey]);

  return { state, reload: load };
}
