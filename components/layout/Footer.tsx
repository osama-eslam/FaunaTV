"use client";

import NextLink from "next/link";
import Link from "@/components/ui/Link";
import { useReveal } from "@/lib/motionPresets";
import { Button } from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Eyebrow from "@/components/ui/Eyebrow";
import Wordmark from "./Wordmark";
import Logo from "@/components/ui/Logo";
import {
  ArrowIcon,
  ArrowUpIcon,
  InstagramIcon,
  YoutubeIcon,
  FacebookIcon,
  XIcon,
} from "@/components/ui/Icon";
import ConsentPreferencesButton from "@/components/consent/ConsentPreferencesButton";
import AdSlot from "@/components/ads/AdSlot";
import type { ChromeNav } from "@/lib/chrome";
import { useLanguage } from "@/lib/i18n/language";
import { useT } from "@/lib/i18n/useT";

const SOCIAL_LINKS = [
  { id: "instagram", label: "Instagram", Icon: InstagramIcon },
  { id: "youtube", label: "YouTube", Icon: YoutubeIcon },
  { id: "facebook", label: "Facebook", Icon: FacebookIcon },
  { id: "x", label: "X", Icon: XIcon },
];

/**
 * Every knowledge section, in the order the site presents them.
 *
 * Labels are read from the translation bundle at render time rather than
 * stored here, so a renamed section renames its footer link too. The `href`s
 * are unprefixed; `components/ui/Link` adds the `/en` prefix on the English
 * tree (see localizeHref in lib/i18n/href.ts).
 */
const SECTION_LINKS: Array<{
  href: string;
  label: (t: ReturnType<typeof useT>) => string;
}> = [
  { href: "/animals", label: (t) => t.knowledge.animalsTitle },
  { href: "/legends", label: (t) => t.knowledge.legendsTitle },
  { href: "/compare", label: (t) => t.knowledge.compareTitle },
  { href: "/events", label: (t) => t.knowledge.eventsTitle },
  { href: "/endangered", label: (t) => t.knowledge.endangeredTitle },
  { href: "/extinct", label: (t) => t.knowledge.extinctTitle },
  { href: "/blog", label: (t) => t.blog.title },
];

/**
 * Rendered on every page (home, legend, ocean) rather than being homepage-only,
 * so the archive's exploration paths stay one scroll away no matter where a
 * visitor lands. Every link is still derived from the live feed — nothing
 * here points at a section, world or legend that does not actually exist.
 */
export default function Footer({ chrome }: { chrome: ChromeNav }) {
  const revealRef = useReveal<HTMLDivElement>();
  const t = useT();
  const { lang } = useLanguage();

  const { sections, topLegends, worlds } = chrome;

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-black/30 via-black/75 to-black backdrop-blur-sm">
      <div aria-hidden="true" className="luxe-divider absolute inset-x-0 top-0" />
      {/* An oversized, near-invisible wordmark set into the floor of the page. */}
      <div
        aria-hidden="true"
        dir="ltr"
        className="pointer-events-none absolute inset-x-0 -bottom-[0.18em] text-center font-luxe font-black tracking-[0.12em] text-[clamp(4rem,16vw,15rem)] leading-none whitespace-nowrap select-none"
      >
        <span className="bg-gradient-to-b from-accent-gold/[0.12] via-white/[0.04] to-transparent bg-clip-text text-transparent">
          FAUNATV
        </span>
      </div>
      {/* Faint gold aura rising from the bottom edge */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 opacity-[0.07]"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 50% 100%, var(--accent-gold) 0%, transparent 70%)",
        }}
      />

      <div
        ref={revealRef}
        className="reveal relative wide-container py-16 md:py-20"
      >
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1.9fr] lg:gap-20">
          {/* Brand + newsletter + social */}
          <div>
            <div className="flex items-center gap-3">
              <Logo size={64} />
              <Wordmark label={t.brand} className="text-[1.9rem]" />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
              {t.footer.tagline}
            </p>

            <form
              className="mt-8"
              onSubmit={(e) => e.preventDefault()}
              aria-label={t.footer.newsletterAria}
            >
              <p className="text-sm font-bold text-foreground">
                {t.footer.newsletterTitle}
              </p>
              <div className="mt-3 flex items-center gap-2 rounded-full border border-edge-strong bg-white/5 p-1.5 backdrop-blur-xl transition-colors duration-300 focus-within:border-accent-gold/60">
                <input
                  type="email"
                  required
                  placeholder={t.footer.emailPlaceholder}
                  aria-label={t.footer.emailAria}
                  className="w-full min-w-0 bg-transparent px-4 text-sm text-foreground placeholder:text-neutral-500 focus:outline-none"
                />
                <Button type="submit" variant="accent" size="sm" className="shrink-0">
                  {t.footer.subscribe}
                  <ArrowIcon direction="left" className="h-3.5 w-3.5" />
                </Button>
              </div>
            </form>

            <div className="mt-8 flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  title={`${label} — ${t.footer.comingSoon}`}
                  aria-label={`${label} — ${t.footer.comingSoon}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-edge bg-white/[0.03] text-neutral-400 transition-all duration-300 hover:border-accent-gold/50 hover:bg-accent-gold/[0.08] hover:text-accent-gold"
                >
                  <Icon className="h-[17px] w-[17px]" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick links — every entry derived from the live archive */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <Eyebrow label={t.footer.quickLinks} />
              <ul className="mt-4 space-y-3">
                <li>
                  <Link
                    href="/"
                    className="text-sm text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
                  >
                    {t.footer.homeLink}
                  </Link>
                </li>
                {sections.map((section) => (
                  <li key={section.id}>
                    <Link
                      href={`/#${section.id}`}
                      className="text-sm text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
                    >
                      {section.title}
                    </Link>
                  </li>
                ))}
                {/*
                  Every knowledge section, not three of seven.

                  /blog, /legends, /extinct and /endangered previously had no
                  footer link at all, so four of the site's seven corpora were
                  reachable only from their own pages and the sitemap — the
                  textbook shape of a weakly-linked section. These are the
                  site's primary navigation and belong on every page.

                  The /super-admin link that used to sit at the end of this
                  list is gone. It is disallowed in robots.txt and redirects
                  to a login, so publishing it on every page of the site spent
                  crawl budget on a dead end and put a private route in the
                  public link graph. Administrators reach it by URL.
                */}
                {SECTION_LINKS.map((section) => (
                  <li key={section.href}>
                    <Link
                      href={section.href}
                      className="text-sm text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
                    >
                      {section.label(t)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {worlds.length > 0 && (
              <div>
                <Eyebrow label={t.footer.worldsHeading} />
                <ul className="mt-4 space-y-3">
                  {worlds.map((world) => (
                    <li key={world.id}>
                      <Link
                        href={world.href}
                        className="group flex items-baseline gap-2 text-sm text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
                      >
                        <span className="truncate">{world.title}</span>
                        <span className="shrink-0 text-micro text-neutral-500 transition-colors duration-300 group-hover:text-accent-gold/60">
                          {world.count}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {topLegends.length > 0 && (
              <div>
                <Eyebrow label={t.footer.topLegendsHeading} />
                <ul className="mt-4 space-y-3">
                  {topLegends.map((legend) => (
                    <li key={legend.id}>
                      <Link
                        href={legend.href}
                        className="text-sm text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
                      >
                        {legend.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Community — placeholder for a feature not built yet */}
        <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-2xl border border-dashed border-edge bg-white/[0.02] px-6 py-6 sm:flex-row sm:items-center md:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <p className="text-sm font-bold text-foreground">{t.footer.communityTitle}</p>
              <Badge tone="neutral">{t.footer.comingSoon}</Badge>
            </div>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-neutral-500">
              {t.footer.communityDescription}
            </p>
          </div>
          <Button variant="ghost" size="sm" disabled className="shrink-0">
            {t.footer.communityCta}
          </Button>
        </div>

        {/* The four pages that must be one click from anywhere on the site:
            About Us, Contact Us, the Privacy Policy and the Refund &
            Cancellation Policy. Kept as their own row above the wider legal
            list — a payment reviewer opens the footer looking for exactly
            these four, and a twelve-item policy list is where they get lost.
            Larger type than the row below for the same reason. */}
        <nav
          aria-label={t.footer.companyNavAria}
          className="mt-12 border-t border-edge pt-8"
        >
          <Eyebrow label={t.footer.companyHeading} />
          <ul className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-3">
            {t.footer.companyLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-semibold text-neutral-300 transition-colors duration-300 hover:text-accent-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* The rest of the policy set. Present on every page rather than tucked
            into the Trust Center alone — an AdSense review and most regulators
            expect the privacy and cookie policies to be reachable from any page
            in one click, and readers look for them here. */}
        <nav
          aria-label={t.footer.legalNavAria}
          className="mt-8 border-t border-edge pt-8"
        >
          <Eyebrow label={t.footer.legalHeading} />
          <ul className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
            {t.footer.legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-neutral-400 transition-colors duration-300 hover:text-accent-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              {/* The only way to withdraw consent once given — GDPR requires
                  withdrawal to be as easy as granting it, so this sits beside
                  the policies rather than inside one. */}
              <ConsentPreferencesButton />
            </li>
          </ul>
        </nav>

        {/*
          The site's other language, as a plain anchor that is present in the
          server-rendered HTML of every page.

          This is the one link that makes the English tree discoverable. The
          header's language control is a menu that only enters the DOM once it
          is opened, and before this the whole site contained no `<a>` at all
          pointing from the Arabic tree into /en — so a crawler that does not
          execute JavaScript, which is most of them and nearly all AI
          crawlers, saw a monolingual Arabic site with a few hreflang
          annotations. Internal links are how a corpus gets weighted; hreflang
          alone was never going to carry it.

          `hrefLang` is the machine-readable half of the same statement, and
          `lang` keeps a screen reader pronouncing the label in its own
          language. Rendered outside the language provider's control flow so it
          cannot be conditioned away.
        */}
        <nav
          aria-label={t.header.languageAria}
          className="mt-8 border-t border-edge pt-8"
        >
          <Eyebrow label={t.footer.languageHeading} />
          <p className="mt-4 text-sm text-neutral-400">
            {/*
              `next/link` directly, NOT components/ui/Link. That one prefixes
              every href with the ACTIVE language, which is exactly wrong for
              a link whose whole purpose is to leave the active language: on
              the English tree it would rewrite "/" into "/en" and the link
              would point at the page it is already on.
            */}
            <NextLink
              href={lang === "en" ? "/" : "/en"}
              hrefLang={lang === "en" ? "ar" : "en"}
              lang={lang === "en" ? "ar" : "en"}
              className="font-semibold text-neutral-300 transition-colors duration-300 hover:text-accent-gold"
            >
              {lang === "en" ? "العربية" : "English"}
            </NextLink>
            <span className="mx-2 text-neutral-600">·</span>
            <span>{t.footer.languageNote}</span>
          </p>
        </nav>

        {/* Bottom bar */}
        <div className="mt-10 mb-[clamp(3rem,12vw,11rem)] flex flex-col items-center justify-between gap-4 border-t border-edge pt-6 sm:flex-row">
          <p className="text-xs text-neutral-500">
            © {new Date().getFullYear()} {t.brand} — {t.footer.copyright}
          </p>
          <Button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            variant="ghost"
            size="sm"
          >
            {t.footer.backToTop}
            <ArrowUpIcon className="h-3.5 w-3.5" />
          </Button>
        </div>

        {/*
          The site-wide ad unit, on every page of both language trees.

          The footer is the one component every single page renders, which makes
          it the only placement on the site that needs no per-page wiring to
          cover the whole corpus. It sits below the copyright line rather than
          above the columns so it never pushes the legal links — the part of
          this element an AdSense reviewer and a regulator are both looking for
          — down the page.

          `my-0 md:my-8` because the wrapper's own top margin would otherwise
          double up against the border-t above it.
        */}
        <AdSlot slot="footer" className="!mb-0 !mt-8" />
      </div>
    </footer>
  );
}
