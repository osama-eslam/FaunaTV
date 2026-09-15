"use client";

import Link from "@/components/ui/Link";
import { ChevronIcon } from "@/components/ui/Icon";
import type { LegendCategory } from "@/lib/supabase";
import { useLanguage } from "@/lib/i18n/language";
import { categoryLabel } from "@/lib/i18n/strings";
import { useT } from "@/lib/i18n/useT";

type Crumb = { label: string; href?: string };

/**
 * Floats over the top of the hero rather than sitting in normal flow, so it
 * adds wayfinding without reflowing the existing hero layout. Scrolls away
 * with the page like any other content — it is not fixed.
 */
export default function Breadcrumbs({
  category,
  subCategory,
  name,
  worldHref,
}: {
  category: LegendCategory;
  subCategory: string | null;
  name: string;
  worldHref?: string;
}) {
  const { lang } = useLanguage();
  const t = useT();
  const world = subCategory?.trim() || categoryLabel(lang, category);

  const crumbs: Crumb[] = [
    { label: t.common.home, href: "/" },
    { label: world, href: worldHref },
    { label: name },
  ];

  return (
    <nav
      aria-label={t.breadcrumbs.nav}
      className="absolute inset-x-0 top-0 z-20 px-6 pt-[92px] md:px-10"
    >
      <div className="mx-auto w-full max-w-[var(--page-max)]">
        <ol className="flex w-fit max-w-full items-center gap-2 rounded-full border border-edge bg-white/[0.04] px-4 py-2 text-caption font-medium backdrop-blur-md">
          {crumbs.map((crumb, i) => {
            const isLast = i === crumbs.length - 1;
            return (
              <li key={i} className="flex min-w-0 items-center gap-2">
                {i > 0 && (
                  <ChevronIcon direction="left" className="h-3 w-3 shrink-0 text-neutral-500" />
                )}
                {crumb.href && !isLast ? (
                  <Link
                    href={crumb.href}
                    className="truncate rounded-md text-neutral-300/90 transition-colors duration-300 hover:text-accent-gold"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={`truncate ${isLast ? "font-bold text-white" : "text-neutral-300/90"}`}
                  >
                    {crumb.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
