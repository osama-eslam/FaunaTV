import { redirect } from "next/navigation";
import SuperAdminShell from "@/components/admin/SuperAdminShell";
import { PermissionsProvider } from "@/components/admin/PermissionsProvider";
import { ToastProvider } from "@/components/ui/Toast";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { hasSuperAdminAccess, resolveAdminPermissions } from "@/lib/superAdmin/access";

/**
 * Defense in depth alongside proxy.ts: proxy.ts already keeps an
 * unauthenticated or non-allowlisted request from ever reaching this point,
 * but this route re-checks the session itself so the dashboard never renders
 * without one even if the proxy matcher config ever changes.
 */
export default async function SuperAdminPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirect=/super-admin");
  }
  if (!(await hasSuperAdminAccess(supabase, user.email))) {
    redirect("/super-admin/access-denied");
  }

  // Resolved here rather than in the browser so the shell's very first paint
  // already shows only the sections this admin may open.
  const permissions = await resolveAdminPermissions(supabase, user.id, user.email);

  return (
    <ToastProvider>
      <PermissionsProvider permissions={permissions}>
        <SuperAdminShell />
      </PermissionsProvider>
    </ToastProvider>
  );
}
