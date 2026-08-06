/**
 * Who counts as the platform owner.
 *
 * Authorisation itself lives in the database — `admin_users` plus
 * `is_active_admin()` — so that an address added through the Super Admin
 * permissions panel is genuinely granted access, and revoking it there
 * genuinely takes it away. See lib/superAdmin/access.ts for the check.
 *
 * This address is the one exception: a constant fallback so the platform can
 * never lock itself out of its own admin panel. If the owner's `admin_users`
 * row were deleted, suspended by mistake, or the table emptied, this account
 * still gets in and can restore everyone else. It is deliberately NOT a list
 * — extra admins belong in the panel, not in an environment variable nobody
 * remembers to audit.
 *
 * Server-only: never a NEXT_PUBLIC_ var, never imported from a client
 * component.
 */
export const PRIMARY_SUPER_ADMIN_EMAIL = (
  process.env.PRIMARY_SUPER_ADMIN_EMAIL ?? "osamaeldeep113@gmail.com"
)
  .trim()
  .toLowerCase();

export function isPrimarySuperAdmin(email: string | null | undefined): boolean {
  if (!email) return false;
  return email.trim().toLowerCase() === PRIMARY_SUPER_ADMIN_EMAIL;
}
