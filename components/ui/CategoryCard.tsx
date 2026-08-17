"use client";

import Image from "next/image";
import { needsUnoptimized } from "@/lib/imageSource";
import Link from "@/components/ui/Link";

/**
 * A large, cinematic doorway card for the Worlds shelf — deliberately bigger
 * than every other card on the platform and stripped down to a single line
 * of text (the world's name), so it reads as "step into a world" rather than
 * "browse a category".
 */
export default function CategoryCard({
  title,
  image,
  href,
}: {
  title: string;
  image: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      data-card
      className="group relative block w-[300px] shrink-0 overflow-hidden rounded-[20px] border border-white/[0.07] bg-surface shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] outline-none transition-[transform,border-color,box-shadow] duration-700 ease-[var(--ease-cine)] hover:-translate-y-2 hover:border-accent-gold/45 hover:shadow-[0_44px_90px_-26px_rgba(0,0,0,1)] focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:w-[380px] md:w-[460px] lg:w-[560px] xl:w-[620px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 -z-10 rounded-[26px] bg-accent-gold/20 opacity-0 blur-2xl transition-opacity duration-700 ease-[var(--ease-cine)] group-hover:opacity-60"
      />

      <div className="relative w-full" style={{ aspectRatio: "16 / 10" }}>
        <Image
          src={image}
          unoptimized={needsUnoptimized(image)}
          alt=""
          fill
          sizes="(min-width: 1280px) 620px, (min-width: 1024px) 560px, (min-width: 768px) 460px, (min-width: 640px) 380px, 300px"
          className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-cine)] group-hover:scale-[1.07]"
        />

        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 via-55% to-transparent" />
          <div className="absolute inset-0 bg-black/20 transition-opacity duration-700 group-hover:opacity-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-accent-gold/[0.04] to-transparent" />
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 md:p-8">
          <div className="transition-transform duration-700 ease-[var(--ease-cine)] group-hover:-translate-y-1">
            <span
              aria-hidden="true"
              className="mb-3 block h-[3px] w-10 rounded-full bg-accent-gold/85 transition-all duration-700 ease-[var(--ease-cine)] group-hover:w-16"
            />
            <h3 className="font-heading text-2xl leading-tight font-black text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.95)] md:text-[32px]">
              {title}
            </h3>
          </div>
        </div>
      </div>
    </Link>
  );
}
