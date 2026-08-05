/**
 * Which logged-in Supabase Auth accounts may reach /super-admin — shared by
 * proxy.ts (edge/node gate) and app/super-admin/page.tsx (defense in depth).
 * Server-only: SUPER_ADMIN_EMAILS is never a NEXT_PUBLIC_ var and this file
 * is never imported from a "use client" component.
 */
const ADMIN_EMAILS = (process.env.SUPER_ADMIN_EMAILS ?? "")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export function isSuperAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.toLowerCase());
}
