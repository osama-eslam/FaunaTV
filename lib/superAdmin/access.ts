import type { SupabaseClient } from "@supabase/supabase-js";
import { isPrimarySuperAdmin } from "./allowlist";
import { PERMISSIONS, getRole, type Permission } from "@/lib/permissions/definitions";

/**
 * The single authorisation check for /super-admin, shared by proxy.ts (the
 * gate that runs before any dashboard code is sent) and
 * app/super-admin/page.tsx (defence in depth, in case the proxy matcher ever
 * changes).
 *
 * The database is the authority. `is_active_admin()` returns true only for an
 * `admin_users` row whose `user_id` matches the caller and whose status is
 * 'active' — exactly the rows the Super Admin permissions panel writes. That
 * is what makes "add someone in the panel and they can get in, remove them
 * and they cannot" actually true, which was not the case while this gate read
 * an environment variable the panel never touches.
 *
 * The owner address short-circuits ahead of the query purely as a lockout
 * escape hatch; see PRIMARY_SUPER_ADMIN_EMAIL.
 *
 * Fails closed: any error from the RPC denies access rather than assuming the
 * caller is fine.
 */
export async function hasSuperAdminAccess(
  supabase: SupabaseClient,
  email: string | null | undefined
): Promise<boolean> {
  if (isPrimarySuperAdmin(email)) return true;

  const { data, error } = await supabase.rpc("is_active_admin");
  if (error) return false;
  return data === true;
}

/**
 * The signed-in admin's effective permissions, resolved on the server so the
 * dashboard renders the correct navigation on its very first paint — no
 * loading flash, and nothing the viewer isn't entitled to ever reaches the
 * browser.
 *
 * Mirrors admin_has_permission() in SQL exactly: an explicit
 * `custom_permissions` list replaces the role's defaults entirely rather than
 * extending them. Keeping the two in step matters, because this only decides
 * what is *shown* — the database policies decide what is actually allowed. A
 * mismatch would mean buttons that appear and then fail.
 *
 * Returns an empty list for a caller with no active admin row, which renders
 * as no sections at all.
 */
export async function resolveAdminPermissions(
  supabase: SupabaseClient,
  userId: string,
  email: string | null | undefined
): Promise<Permission[]> {
  const { data, error } = await supabase
    .from("admin_users")
    .select("role_id, custom_permissions, status")
    .eq("user_id", userId)
    .maybeSingle();

  if (!error && data && data.status === "active") {
    const custom = data.custom_permissions as Permission[] | null;
    if (custom && custom.length > 0) return custom;
    return getRole(data.role_id)?.defaults ?? [];
  }

  // The owner keeps everything even with no row — the same lockout escape
  // hatch the access gate uses, so a deleted or suspended owner record can
  // still be repaired from inside the panel.
  if (isPrimarySuperAdmin(email)) return [...PERMISSIONS];

  return [];
}
