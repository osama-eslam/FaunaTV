import type { InputHTMLAttributes, ReactNode } from "react";

/**
 * The public site's one reusable form input — same visual language as the
 * existing gold/dark chrome (rounded-xl, white/15 border, gold focus ring),
 * modeled on the input treatment already used in the admin panel's
 * components/admin/fields.tsx, since no public equivalent existed yet.
 */
export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full rounded-xl border border-edge-strong bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-neutral-500 transition-colors duration-300 focus:border-accent-gold/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${props.className ?? ""}`}
    />
  );
}

export function FormField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold text-neutral-300">{label}</span>
      {children}
    </label>
  );
}
