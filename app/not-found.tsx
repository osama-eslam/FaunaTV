import { LinkButton } from "@/components/ui/Button";

// Spelled out rather than relying on a root-level title template: that
// template was removed so the Arabic brand stops being appended to English
// titles under /en. This was its only remaining user.
export const metadata = {
  title: { absolute: "صفحة غير موجودة | فاونا تيفي" },
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="font-heading text-6xl font-black text-foreground">404</h1>
      <p className="mt-3 max-w-md text-lg leading-relaxed text-neutral-400">
        هذه الصفحة غير موجودة أو تم حذفها.
      </p>
      <LinkButton href="/" variant="accent" className="mt-8">
        العودة إلى الرئيسية
      </LinkButton>
    </div>
  );
}
