"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "@/components/ui/Link";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import Wordmark from "./Wordmark";
import Logo from "@/components/ui/Logo";
import { LuxeCloseIcon, LuxeMenuIcon, LuxeSearchIcon, LuxeUserIcon } from "@/components/ui/LuxeIcons";
import type { ChromeNav } from "@/lib/chrome";
import { useT } from "@/lib/i18n/useT";
import { useAuth } from "@/lib/auth/useAuth";

/**
 * The search overlay pulls Supabase, the fuzzy matching engine and its own
 * result UI into the chunk of whatever route happens to be open — even though
 * it renders only after the search button is pressed. Split out and wired in
 * on demand: the Header (which every page mounts) no longer ships it, and the
 * first search open is a local chunk fetch, not a network round trip.
 */
const SearchOverlay = dynamic(() => import("./SearchOverlay"), {
  ssr: false,
  loading: () => null,
});

type NavItem = { id: string; title: string };

/**
 * Persistent, site-wide chrome — mounted on every page (home, legend, ocean)
 * rather than being homepage-only. Transparent over a hero, then settles into
 * a tinted glass bar once the page scrolls, with the same easing curve used
 * everywhere else on the platform.
 */
export default function Header({ chrome }: { chrome: ChromeNav }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const t = useT();
  const { user } = useAuth();

  const sections: NavItem[] = chrome.sections;

  // Close the mobile panel on navigation. Adjusted during render (the
  // React-recommended way to reset state on a prop change) rather than in an
  // effect, so it never causes an extra post-commit render.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    // rAF-throttled: the raw scroll event fires up to hundreds of times a
    // second, and this state flip only matters once per frame at most.
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        setIsScrolled(window.scrollY > 40);
      });
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={`mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-8 rounded-full px-4 transition-[background-color,border-color,box-shadow,padding] duration-700 ease-[var(--ease-cine)] sm:px-6 ${
            isScrolled
              ? "glass-luxe glass-luxe-dark"
              : "border border-transparent bg-transparent"
          }`}
        >
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3.5 outline-none"
            aria-label={t.header.homeAria}
          >
            <Logo
              size={isScrolled ? 40 : 46}
              // `eager`, not `preload`. On the home page the hero emblem — not
              // this mark — is the measured LCP element, and only one image on
              // a page should carry `fetchpriority="high"`; two of them just
              // split the connection and neither arrives sooner.
              //
              // `eager` does not remove this mark's preload: React's server
              // renderer emits a `<link rel="preload" as="image">` for any
              // `<img>` that is not `loading="lazy"`, so it is preloaded either
              // way. What changes is the priority attached — this one preloads
              // at the browser's default image priority while the emblem
              // preloads high, which is the ordering the fold actually wants.
              eager
              className="transition-[width,height,transform] duration-700 ease-[var(--ease-cine)] group-hover:scale-105"
            />
            <span className="flex flex-col items-start gap-1">
              <Wordmark label={t.brand} className="text-[1.15rem] sm:text-[1.3rem]" />
              <span
                aria-hidden="true"
                dir="ltr"
                className="hidden items-center gap-1.5 font-luxe text-[0.5rem] font-medium tracking-[0.42em] text-accent-gold/75 sm:flex"
              >
                <span className="h-px w-3 bg-accent-gold/50" />
                ARCHIVE OF LEGENDS
              </span>
            </span>
          </Link>

          <nav className="hidden min-w-0 items-center gap-0.5 md:flex" aria-label={t.header.mainNavAria}>
            {sections.map((section) => (
              <Link
                key={section.id}
                href={`/#${section.id}`}
                className="group/link relative truncate rounded-full px-4 py-2.5 text-caption font-semibold tracking-[0.02em] text-neutral-300/80 transition-colors duration-300 hover:text-accent-gold-bright"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 scale-90 rounded-full border border-accent-gold/20 bg-accent-gold/[0.06] opacity-0 transition-[opacity,transform] duration-300 ease-[var(--ease-cine)] group-hover/link:scale-100 group-hover/link:opacity-100"
                />
                <span className="relative">{section.title}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4.5 bottom-1.5 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-accent-gold to-transparent transition-transform duration-500 ease-[var(--ease-cine)] group-hover/link:scale-x-100"
                />
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <LanguageSwitcher className="hidden sm:inline-flex" />

            <Link
              href={user ? "/profile" : "/login"}
              aria-label={user ? t.header.profileAria : t.header.loginAria}
              className="icon-orb hidden! sm:inline-flex!"
            >
              <LuxeUserIcon className="h-5 w-5" />
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t.header.searchAria}
              className="icon-orb"
            >
              <LuxeSearchIcon className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.header.openMenuAria}
              aria-expanded={menuOpen}
              className="icon-orb md:hidden!"
            >
              <LuxeMenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        sections={sections}
        t={t}
        user={user}
        onSearch={() => {
          setMenuOpen(false);
          setSearchOpen(true);
        }}
      />

      {searchOpen && (
        <SearchOverlay onClose={() => setSearchOpen(false)} />
      )}
    </>
  );
}

function MobileNav({
  open,
  onClose,
  sections,
  onSearch,
  t,
  user,
}: {
  open: boolean;
  onClose: () => void;
  sections: NavItem[];
  onSearch: () => void;
  t: ReturnType<typeof useT>;
  user: ReturnType<typeof useAuth>["user"];
}) {
  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.header.mobileNavAria}
      className="fixed inset-0 z-[55] md:hidden"
      onKeyDown={handleKeyDown}
    >
      <div
        className="absolute inset-0 bg-background/90 backdrop-blur-md"
        style={{ animation: "fade-up 0.35s var(--ease-cine) both" }}
        onClick={onClose}
      />
      <div
        className="absolute inset-y-0 end-0 flex w-[84%] max-w-sm flex-col border-s border-edge bg-[#0b0b0e]/85 backdrop-blur-2xl px-7 pt-7 pb-8 shadow-[-50px_0_100px_-40px_rgba(0,0,0,0.95)]"
        style={{ animation: "panel-in 0.45s var(--ease-cine) both" }}
      >
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2.5">
            <Logo size={38} />
            <Wordmark label={t.brand} className="text-lg" />
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.header.closeMenuAria}
            className="icon-orb"
          >
            <LuxeCloseIcon className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-10 flex flex-col" aria-label={t.header.mobileNavLabelAria}>
          {sections.map((section, i) => (
            <Link
              key={section.id}
              href={`/#${section.id}`}
              onClick={onClose}
              style={{ animationDelay: `${80 + i * 55}ms` }}
              className="animate-suggestion-in border-b border-white/[0.06] py-4 font-heading text-xl font-bold text-white/90 transition-colors duration-300 hover:text-accent-gold"
            >
              {section.title}
            </Link>
          ))}
        </nav>

        <LanguageSwitcher variant="list" className="mt-8" />

        <Link
          href={user ? "/profile" : "/login"}
          onClick={onClose}
          className="btn-ghost-luxe mt-4 flex items-center gap-3 rounded-full px-5 py-3.5 text-sm font-semibold transition-colors duration-300"
        >
          <LuxeUserIcon className="h-5 w-5 shrink-0" />
          {user ? t.header.profileAria : t.header.loginAria}
        </Link>

        <button
          type="button"
          onClick={onSearch}
          className="btn-ghost-luxe mt-4 flex items-center gap-3 rounded-full px-5 py-3.5 text-sm font-semibold transition-colors duration-300"
        >
          <LuxeSearchIcon className="h-5 w-5 shrink-0" />
          {t.header.searchAria}
        </button>
      </div>
    </div>
  );
}
