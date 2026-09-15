import Link, { type AppLinkProps } from "@/components/ui/Link";
import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "accent" | "secondary" | "ghost";
export type ButtonSize = "md" | "sm";

const BASE =
  "inline-flex items-center justify-center gap-2.5 rounded-full font-bold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50";

const SIZE: Record<ButtonSize, string> = {
  md: "px-8 py-3.5 text-sm",
  sm: "px-5 py-2.5 text-xs",
};

const VARIANT: Record<ButtonVariant, string> = {
  primary:
    "bg-white text-background shadow-[0_0_24px_-4px_rgba(255,255,255,0.12)] hover:bg-accent-gold-bright hover:shadow-[0_0_32px_-6px_rgba(221,192,138,0.35)] hover:scale-[1.03]",
  accent:
    "bg-accent-gold text-background shadow-[0_0_24px_-4px_rgb(var(--accent-gold-rgb) / 0.35)] hover:bg-accent-gold-bright hover:shadow-[0_0_40px_-6px_rgba(221,192,138,0.45)]",
  secondary:
    "border border-edge-strong text-white/90 hover:border-accent-gold/50 hover:text-accent-gold hover:shadow-[0_0_24px_-8px_rgb(var(--accent-gold-rgb) / 0.25)]",
  ghost:
    "border border-edge-strong bg-white/5 text-neutral-300 hover:border-accent-gold/60 hover:text-accent-gold hover:bg-accent-gold/[0.06]",
};

function buttonClass(variant: ButtonVariant, size: ButtonSize, className?: string) {
  return `${BASE} ${SIZE[size]} ${VARIANT[variant]} ${className ?? ""}`;
}

type SharedProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: SharedProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} {...props} className={buttonClass(variant, size, className)} />;
}

/** Uses the language-aware <Link>, so a button in the English tree links into it. */
export function LinkButton({
  variant = "primary",
  size = "md",
  className,
  ...props
}: SharedProps & AppLinkProps) {
  return <Link {...props} className={buttonClass(variant, size, className)} />;
}
