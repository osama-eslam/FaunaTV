/**
 * The small "gold dash + tracked label" motif that opens a content section
 * (e.g. "الرواية الكاملة", "لحظات موثّقة").
 *
 * It had drifted into three slightly different definitions: this component at
 * `text-[11px]/0.28em/full-opacity gold`, SectionHeading's `standard` scale at
 * `text-[11px]/0.26em/70% gold`, and its `compact` scale at
 * `text-[10px]/0.24em/70%`. Nothing distinguished them — they are the same
 * motif at three sizes — so the sizes now come from the shared type scale and
 * the tracking from `--tracking-eyebrow`, and SectionHeading renders this
 * component rather than reimplementing it.
 *
 * The dash is `.eyebrow-dash` rather than a Tailwind `bg-gradient-to-l`,
 * because `to-l` is a physical direction: it faded the correct way in Arabic
 * and backwards in English.
 */
export default function Eyebrow({
  label,
  size = "md",
  className = "",
}: {
  label: string;
  /** `sm` for a dense rail header, `lg` to open a page. */
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const scale = SIZES[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span aria-hidden="true" className={`eyebrow-dash ${scale.dash}`} />
      <span
        aria-hidden="true"
        className="h-1 w-1 shrink-0 rotate-45 bg-accent-gold shadow-[0_0_8px_rgb(var(--accent-gold-rgb)/0.9)]"
      />
      <span className={`font-bold tracking-eyebrow ${scale.label}`}>{label}</span>
    </div>
  );
}

const SIZES = {
  sm: { dash: "w-8", label: "text-micro text-accent-gold/75" },
  md: { dash: "w-10", label: "text-micro text-accent-gold" },
  lg: { dash: "w-14", label: "text-caption text-accent-gold" },
} as const;
