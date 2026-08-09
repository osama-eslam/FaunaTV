import { BookIcon, ClockIcon, PlayIcon, ShieldIcon } from "@/components/ui/Icon";

/**
 * What actually changes on subscribing, stated as four concrete things rather
 * than as adjectives.
 *
 * The icons map one-to-one onto the four sections a premium legend gates —
 * story, timeline, films — plus the site-wide ad suppression. That is
 * deliberate: someone who has hit the paywall has just seen exactly those
 * sections withheld, so recognising them here connects the price to the thing
 * they were stopped from reading, which no amount of "unlock the full
 * experience" copy does.
 *
 * A Server Component; the copy arrives already resolved from the page.
 */

const ICONS = [BookIcon, ClockIcon, PlayIcon, ShieldIcon] as const;

export default function PremiumValues({
  eyebrow,
  title,
  values,
}: {
  eyebrow: string;
  title: string;
  values: readonly { title: string; body: string }[];
}) {
  return (
    <section aria-labelledby="premium-values-title" className="relative">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-px w-14 bg-gradient-to-l from-accent-gold to-transparent"
          />
          <span className="text-[11.5px] font-bold tracking-[0.26em] text-accent-gold">
            {eyebrow}
          </span>
        </div>

        <h2
          id="premium-values-title"
          className="mt-5 max-w-2xl font-heading text-[28px] leading-[1.25] font-black text-white md:text-[40px]"
        >
          {title}
        </h2>

        <ul className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <li key={value.title} className="group relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-gold/25 bg-gradient-to-b from-accent-gold/[0.12] to-transparent shadow-[0_0_30px_-14px_rgba(201,169,106,0.6)]">
                  <Icon className="h-5 w-5 text-accent-gold" />
                </span>

                <h3 className="mt-6 font-heading text-[17px] font-black text-white">
                  {value.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.9] text-neutral-400">{value.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
