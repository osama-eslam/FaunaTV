const SCALE = {
  compact: {
    gap: "mb-2.5",
    eyebrow: "text-[10px] font-bold tracking-[0.24em] text-accent-gold/70",
    dash: "h-px w-8 bg-gradient-to-l from-accent-gold/45 to-transparent",
    title: "font-heading text-2xl leading-tight font-black text-white md:text-[28px]",
    subtitleWrap: "mt-2 text-sm leading-relaxed text-neutral-400",
  },
  standard: {
    gap: "mb-3",
    eyebrow: "text-[11px] font-bold tracking-[0.26em] text-accent-gold/70",
    dash: "h-px w-10 bg-gradient-to-l from-accent-gold/45 to-transparent",
    title: "font-heading text-3xl leading-tight font-black text-white md:text-[36px]",
    subtitleWrap: "mt-3 text-sm leading-relaxed text-neutral-400",
  },
  headline: {
    gap: "mb-5",
    eyebrow: "text-[12px] font-bold tracking-[0.28em] text-accent-gold",
    dash: "h-px w-14 bg-gradient-to-l from-accent-gold to-transparent",
    title: "font-heading text-4xl leading-[1.2] font-black text-white md:text-6xl",
    subtitleWrap: "mt-5 max-w-2xl text-sm leading-[2] text-neutral-400 md:text-base",
  },
} as const;

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  scale = "standard",
  className = "",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  scale?: "compact" | "standard" | "headline";
  className?: string;
}) {
  const s = SCALE[scale];

  return (
    <div className={className}>
      <div className={`flex items-center gap-3 ${s.gap}`}>
        <span aria-hidden="true" className={s.dash} />
        <span className={s.eyebrow}>{eyebrow}</span>
      </div>

      <h2 className={s.title}>{title}</h2>

      {subtitle && <p className={s.subtitleWrap}>{subtitle}</p>}
    </div>
  );
}
