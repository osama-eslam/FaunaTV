"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Permission } from "@/lib/permissions/definitions";

export type AdminUserRow = {
  id: string;
  user_id: string | null;
  full_name: string;
  email: string;
  role_id: string;
  custom_permissions: Permission[] | null;
  status: "active" | "suspended";
  created_at: string;
  last_login_at: string | null;
};

type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; data: AdminUserRow[] };

/** Shared by the Permissions dashboard (full CRUD) and the Users analysis section (last-login/most-active lists). */
export function useAdminUsersList() {
  const [state, setState] = useState<State>({ status: "loading" });

  const fetchList = () =>
    supabase.from("admin_users").select("*").order("created_at", { ascending: false });

  const load = useCallback(() => {
    setState({ status: "loading" });
    void fetchList().then(({ data, error }) => {
      setState(
        error ? { status: "error", message: error.message } : { status: "ready", data: (data ?? []) as AdminUserRow[] }
      );
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    void fetchList().then(({ data, error }) => {
      if (cancelled) return;
      setState(
        error ? { status: "error", message: error.message } : { status: "ready", data: (data ?? []) as AdminUserRow[] }
      );
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return { state, reload: load };
}
