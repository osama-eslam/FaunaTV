import Eyebrow from "./Eyebrow";
import LuxeTitle from "./LuxeTitle";

/**
 * The heading block that opens every content section: gold eyebrow, title,
 * optional subtitle.
 *
 * The three scales used to hard-code their own font sizes — `text-2xl
 * md:text-[28px]`, `text-3xl md:text-[36px]`, `text-4xl md:text-6xl` — which
 * is three unrelated pairs of numbers and two breakpoint jumps per heading.
 * They now name a step on the shared fluid scale instead, so a section title
 * is the same size wherever it appears and grows continuously with the
 * viewport rather than snapping at `md`.
 *
 * The eyebrow is delegated to <Eyebrow> rather than reimplemented here; see
 * the note in that file about the three copies this consolidates.
 */
const SCALE = {
  compact: {
    gap: "mb-2.5",
    eyebrow: "sm",
    title: "text-h3",
    subtitle: "mt-2 text-caption leading-body text-neutral-400",
  },
  standard: {
    gap: "mb-3",
    eyebrow: "md",
    title: "text-h2",
    subtitle: "mt-3 text-body leading-body text-neutral-400",
  },
  headline: {
    gap: "mb-5",
    eyebrow: "lg",
    title: "text-display",
    subtitle: "mt-5 max-w-2xl text-lede leading-body text-neutral-400",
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
      <Eyebrow label={eyebrow} size={s.eyebrow} className={s.gap} />

      <h2
        className={`font-heading font-black leading-heading tracking-[-0.01em] text-white ${s.title} ${
          scale === "compact" ? "" : "text-silk"
        }`}
      >
        {scale === "headline" ? <LuxeTitle title={title} /> : title}
      </h2>

      {subtitle && <p className={s.subtitle}>{subtitle}</p>}
    </div>
  );
}

