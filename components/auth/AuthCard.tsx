import type { ReactNode } from "react";
import Eyebrow from "@/components/ui/Eyebrow";

/** The one glass-panel shell every auth form (login/register/forgot/reset) shares — same card-glass treatment as LegendStory's ChapterCard. */
export default function AuthCard({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <div className="w-full max-w-md">
      <div className="glass-luxe border-luxe relative overflow-hidden rounded-[2rem] p-8 md:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -end-24 h-56 w-56 rounded-full bg-accent-gold/[0.14] blur-[70px]"
        />
        <div className="relative">
          <Eyebrow label={eyebrow} className="mb-6" />
          <h1 className="text-silk font-heading text-3xl font-black md:text-4xl">{title}</h1>
          {subtitle && <p className="mt-2 text-sm leading-relaxed text-neutral-400">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function AuthError({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs font-semibold text-red-300"
    >
      {message}
    </div>
  );
}
