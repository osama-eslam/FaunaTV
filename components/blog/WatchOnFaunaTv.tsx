import Link from "@/components/ui/Link";
import { faunaTvLegendPath } from "@/app/[lang]/blog/lib/knowledge";
import type { Language } from "@/app/[lang]/blog/lib/blog";

/**
 * The bridge back to the application's own legend page.
 *
 * This is the ONLY place the knowledge platform points at Fauna TV's premium
 * content, and it points — it never reproduces. The blog project holds no
 * chapters, no video, no gated material; `legendSlug` is a plain string
 * resolved to a URL on the application, which is a separate Next.js route
 * tree entirely (see lib/supabase.ts's LegendRow, is_premium).
 *
 * `isPremium` only changes the label so the click is honest — a reader should
 * know before clicking whether the legend page requires a subscription.
 */
export default function WatchOnFaunaTv({
  legendSlug,
  isPremium,
  language,
  label,
}: {
  legendSlug: string;
  isPremium: boolean;
  language: Language;
  label: string;
}) {
  return (
    <Link
      href={faunaTvLegendPath(language, legendSlug)}
      className="group inline-flex items-center gap-2 rounded-xl border border-accent-gold/40 bg-accent-gold/[0.08] px-5 py-3 text-sm font-bold text-accent-gold transition-colors hover:bg-accent-gold/[0.14]"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 transition-transform group-hover:scale-110"
      >
        <path d="M8 5v14l11-7z" />
      </svg>
      {label}
      {isPremium && (
        <span className="rounded-full bg-accent-gold/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide">
          Premium
        </span>
      )}
    </Link>
  );
}
