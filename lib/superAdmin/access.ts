import type { SupabaseClient } from "@supabase/supabase-js";
import { isPrimarySuperAdmin } from "./allowlist";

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
