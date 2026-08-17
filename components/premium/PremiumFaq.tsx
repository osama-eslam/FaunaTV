/**
 * The questions a reader has before paying.
 *
 * Built on native `<details>`/`<summary>` rather than state and a click
 * handler. That is not a shortcut — it is the accessible implementation: the
 * browser supplies the expanded/collapsed announcement, keyboard operation and
 * find-in-page expansion for free, and because it needs no JavaScript this
 * whole section stays a Server Component and stays in the HTML, which is also
 * what makes the answers indexable.
 *
 * The marker is suppressed and replaced with a rotating chevron built from two
 * spans, so the affordance is consistent across browsers (Safari's default
 * triangle is not) and flips correctly under `dir="rtl"` because it is drawn
 * rather than positioned.
 */
export default function PremiumFaq({
  title,
  items,
}: {
  title: string;
  items: readonly { q: string; a: string }[];
}) {
  return (
    <section aria-labelledby="premium-faq-title">
      <h2
        id="premium-faq-title"
        className="font-heading text-2xl font-black text-white md:text-[32px]"
      >
        {title}
      </h2>

      <div className="mt-8 divide-y divide-white/[0.07] border-y border-white/[0.07]">
        {items.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-start [&::-webkit-details-marker]:hidden">
              <span className="text-[15px] leading-relaxed font-bold text-white transition-colors duration-300 group-open:text-accent-gold">
                {item.q}
              </span>

              {/* A plus that becomes a minus: two bars, one of which is
                  rotated away when the panel opens. Reads correctly at any
                  text direction and needs no icon asset. */}
              <span
                aria-hidden="true"
                className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 transition-colors duration-300 group-hover:border-accent-gold/50 group-open:border-accent-gold/50"
              >
                <span className="absolute h-px w-2.5 bg-neutral-400 transition-colors duration-300 group-open:bg-accent-gold" />
                <span className="absolute h-px w-2.5 rotate-90 bg-neutral-400 transition-transform duration-300 ease-[var(--ease-cine)] group-open:rotate-0 group-open:bg-accent-gold" />
              </span>
            </summary>

            <p className="pb-6 pe-10 text-[14px] leading-[2] text-neutral-400">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
