import type { Metadata } from "next";
import { LinkButton } from "@/components/ui/Button";
import { SITE_URL } from "@/lib/seo/site";

/**
 * Shown to a logged-in user with no active `admin_users` row — proxy.ts is
 * what actually enforces this, and app/super-admin/page.tsx re-checks it; this
 * page is only the explanation.
 */
export const metadata: Metadata = {
  /**
   * Declared here as well as in the layout above.
   *
   * `app/opengraph-image.jpg` and `app/twitter-image.jpg` are picked up by the
   * file convention at the app root, which is above this tree's own root
   * layout, so they were resolved against the root segment's metadataBase —
   * of which there is none — and this page shipped
   * `og:image=http://localhost:3000/...`. That is what the build's four
   * metadataBase warnings were.
   */
  metadataBase: new URL(SITE_URL),
  title: { absolute: "الصفحة غير متاحة" },
  robots: { index: false, follow: false },
};

export default function AccessDeniedPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-6 text-center">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 50% 0%, rgba(239,68,68,0.25) 0%, transparent 65%)",
        }}
      />
      <div className="relative w-full max-w-md rounded-3xl border border-edge bg-white/[0.03] p-8 shadow-2xl backdrop-blur-xl">
        <h1 className="font-heading text-2xl font-black text-red-300">
          الصفحة غير متاحة — غير مصرّح لك
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-neutral-400">
          حسابك مسجّل الدخول بنجاح، لكنه غير مصرّح له بالوصول إلى لوحة الإدارة العليا. إذا كنت
          تعتقد أن هذا خطأ، تواصل مع المشرف العام لإضافة حسابك من لوحة الصلاحيات.
        </p>
        <LinkButton href="/" variant="ghost" className="mt-6 w-full">
          العودة للرئيسية
        </LinkButton>
      </div>
    </div>
  );
}
