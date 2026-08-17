import { CrownIcon } from "@/components/ui/Icon";

/**
 * The shared masthead for every Premium surface — the plans page, the
 * collection, and the post-checkout outcome.
 *
 * Takes finished strings rather than calling `useT()` so it stays a Server
 * Component: each of those pages already resolves its own copy server-side for
 * metadata, and a client hook here would drag the whole masthead into the
 * browser bundle for no gain.
 *
 * The gold wash is the same radial the premium plans page already used, lifted
 * into one place so the three surfaces cannot drift apart.
 */
export default function PremiumSectionHeader({
  eyebrow,
  title,
  subtitle,
  /** Narrower measure suits the plans page; the collection wants full width. */
  width = "wide",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  width?: "wide" | "narrow";
}) {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-[0.16]"
        style={{
          background:
            "radial-gradient(ellipse 70% 100% at 50% 0%, var(--accent-gold) 0%, transparent 70%)",
        }}
      />

      <div
        className={`relative mx-auto w-full px-6 pt-32 pb-12 md:px-10 md:pt-44 ${
          width === "narrow" ? "max-w-5xl" : "max-w-[1500px]"
        }`}
      >
        <header className="max-w-2xl">
          <div className="flex items-center gap-3">
            {/* Logical gradient direction: `to-l` follows the Arabic tree's
                inline direction, matching the rule the rest of the site uses
                for this rule-and-eyebrow pattern. */}
            <span
              aria-hidden="true"
              className="h-px w-14 bg-gradient-to-l from-accent-gold to-transparent"
            />
            <CrownIcon className="h-4 w-4 shrink-0 text-accent-gold" />
            <span className="text-[12px] font-bold tracking-[0.28em] text-accent-gold">
              {eyebrow}
            </span>
          </div>

          <h1 className="mt-5 font-heading text-4xl leading-[1.15] font-black text-white md:text-6xl">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-6 text-[15px] leading-[1.95] text-neutral-400 md:text-lg">
              {subtitle}
            </p>
          )}
        </header>
      </div>
    </div>
  );
}
