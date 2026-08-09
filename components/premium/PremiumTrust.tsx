import { ShieldIcon, RefreshIcon, ZapIcon } from "@/components/ui/Icon";

/**
 * The reassurance strip, directly beneath the plans.
 *
 * Placed after the prices rather than before them because it answers the
 * questions a price *creates* — is this safe, will it keep charging me, when
 * does it start. Placed before the FAQ because those three are the ones
 * everyone has and nobody should have to open an accordion to find.
 *
 * Every claim here is one the implementation actually keeps: card details go
 * to Paymob's hosted page and never reach this server; there is no recurring
 * charge because activate_payment adds a period to expires_at and nothing
 * re-bills; and activation is immediate because the webhook grants access in
 * the same transaction that marks the payment paid.
 */
const ICONS = [ShieldIcon, RefreshIcon, ZapIcon] as const;

export default function PremiumTrust({
  items,
}: {
  items: readonly { title: string; body: string }[];
}) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-[22px] border border-white/[0.08] bg-white/[0.05] sm:grid-cols-3">
      {items.map((item, i) => {
        const Icon = ICONS[i % ICONS.length];
        return (
          <li key={item.title} className="bg-background/80 p-6 backdrop-blur-sm md:p-7">
            <Icon className="h-4 w-4 text-accent-gold" />
            <h3 className="mt-4 text-[13.5px] font-bold text-white">{item.title}</h3>
            <p className="mt-2 text-[12.5px] leading-[1.85] text-neutral-400">{item.body}</p>
          </li>
        );
      })}
    </ul>
  );
}
