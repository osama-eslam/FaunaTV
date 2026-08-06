import { redirect } from "next/navigation";
import SuperAdminShell from "@/components/admin/SuperAdminShell";
import { ToastProvider } from "@/components/ui/Toast";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { hasSuperAdminAccess } from "@/lib/superAdmin/access";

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

  return (
    <ToastProvider>
      <SuperAdminShell />
    </ToastProvider>
  );
}
