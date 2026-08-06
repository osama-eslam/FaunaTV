"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Permission } from "@/lib/permissions/definitions";

/**
 * Carries the signed-in admin's effective permissions through the dashboard.
 *
 * Resolved on the server (see lib/superAdmin/access.ts) and passed in, so the
 * first paint already shows the right navigation — no flash of sections the
 * viewer cannot open, and no client round-trip before the shell can render.
 *
 * This governs what is *shown*. It is not the security boundary: row-level
 * policies in Postgres decide what may actually be read or written, so a
 * crafted request cannot gain anything by lying about permissions here. The
 * two are kept deliberately in step so the UI never offers an action the
 * database will refuse.
 */
const PermissionsContext = createContext<readonly Permission[] | null>(null);

export function PermissionsProvider({
  permissions,
  children,
}: {
  permissions: Permission[];
  children: ReactNode;
}) {
  const value = useMemo(() => Object.freeze([...permissions]), [permissions]);
  return <PermissionsContext.Provider value={value}>{children}</PermissionsContext.Provider>;
}

export function useAdminPermissions(): readonly Permission[] {
  const ctx = useContext(PermissionsContext);
  if (!ctx) throw new Error("useAdminPermissions must be used within a PermissionsProvider");
  return ctx;
}

/** True when the admin holds this permission. */
export function useCan(permission: Permission): boolean {
  return useAdminPermissions().includes(permission);
}

/** True when the admin holds at least one of these — for sections several permissions can open. */
export function useCanAny(...permissions: Permission[]): boolean {
  const held = useAdminPermissions();
  return permissions.some((p) => held.includes(p));
}
