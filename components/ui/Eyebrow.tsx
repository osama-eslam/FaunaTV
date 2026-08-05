/**
 * The small "gold dash + tracked-letter-spacing label" motif used to open a
 * content section (e.g. "الرواية الكاملة", "لحظات موثّقة"). Previously
 * copy-pasted with slightly different values in four different legend-page
 * files — extracted here so it only needs tuning once.
 */
export default function Eyebrow({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span
        aria-hidden="true"
        className="h-px w-10 bg-gradient-to-l from-accent-gold/70 to-transparent"
      />
      <span className="text-[11px] font-bold tracking-[0.28em] text-accent-gold">{label}</span>
    </div>
  );
}
