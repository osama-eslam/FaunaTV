"use client";

import { useReveal } from "@/lib/motionPresets";
import { LinkButton } from "@/components/ui/Button";
import { ArrowIcon, PlayIcon } from "@/components/ui/Icon";
import { useT } from "@/lib/i18n/useT";

export default function HomeCTA({ legendsCount }: { legendsCount: number }) {
  const revealRef = useReveal<HTMLElement>();
  const t = useT();
  if (legendsCount === 0) return null;

  return (
    <section
      ref={revealRef}
      className="reveal relative overflow-hidden py-28 text-center md:py-36"
    >
      <div className="ambient-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-accent-gold/[0.04] to-transparent" />

      <div className="relative mx-auto max-w-2xl px-6">
        <div className="mb-6 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gradient-to-l from-accent-gold/70 to-transparent" />
          <span className="text-[10px] font-bold tracking-[0.32em] text-accent-gold/90">
            {t.home.cta.eyebrow}
          </span>
          <span className="h-px w-12 bg-gradient-to-r from-accent-gold/70 to-transparent" />
        </div>

        <h2 className="font-heading text-4xl leading-[1.3] font-black text-white md:text-5xl">
          {t.home.cta.titleLine1}
          <br />
          {t.home.cta.titleLine2}
        </h2>

        <p className="mx-auto mt-6 max-w-md text-sm leading-[2] text-neutral-400">
          {t.home.cta.description(legendsCount)}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <LinkButton href="#legends">
            <ArrowIcon direction="left" className="h-3.5 w-3.5" />
            {t.home.cta.exploreCta}
          </LinkButton>
          <LinkButton href="#documentaries" variant="secondary">
            <PlayIcon className="h-3.5 w-3.5" />
            {t.home.cta.documentariesCta}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
