export type BadgeTone = "accent" | "neutral" | "solid";

const TONE: Record<BadgeTone, string> = {
  accent: "border border-accent-gold/40 bg-accent-gold/10 text-accent-gold",
  neutral: "border border-edge-strong bg-white/[0.06] text-neutral-200",
  solid: "bg-accent-gold text-background",
};

export default function Badge({
  tone = "accent",
  className = "",
  children,
}: {
  tone?: BadgeTone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      dir="auto"
      className={`inline-block rounded-full px-3.5 py-1.5 text-micro font-bold tracking-wide backdrop-blur-md ${TONE[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
