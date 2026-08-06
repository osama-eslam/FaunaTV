"use client";

import Link from "@/components/ui/Link";
import { useT } from "@/lib/i18n/useT";

/** Body of the 404 page — a Client Component so it can read the active language from context. */
export default function NotFoundView() {
  const t = useT();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="font-heading text-6xl font-black text-foreground">404</h1>
      <p className="mt-3 max-w-md text-lg leading-relaxed text-neutral-400">{t.notFound.body}</p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center gap-2.5 rounded-full bg-accent-gold px-8 py-3.5 text-sm font-bold text-background shadow-[0_0_24px_-4px_rgba(201,169,106,0.35)] transition-all duration-300 hover:bg-accent-gold-bright"
      >
        {t.notFound.cta}
      </Link>
    </div>
  );
}
