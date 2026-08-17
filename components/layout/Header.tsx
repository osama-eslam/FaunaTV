"use client";

import { useEffect, useState } from "react";
import Link from "@/components/ui/Link";
import { usePathname } from "next/navigation";
import SearchOverlay from "./SearchOverlay";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "@/components/ui/Logo";
import { SearchIcon, MenuIcon, CloseIcon, UserIcon, CrownIcon } from "@/components/ui/Icon";
import { getSiteSections, type HomeFeed, type LegendCardRow } from "@/lib/useHomeFeed";
import { useLanguage } from "@/lib/i18n/language";
import { useT } from "@/lib/i18n/useT";
import { useAuth } from "@/lib/auth/useAuth";

type NavItem = { id: string; title: string };

/**
 * Persistent, site-wide chrome — mounted on every page (home, legend, ocean)
 * rather than being homepage-only. Transparent over a hero, then settles into
 * a tinted glass bar once the page scrolls, with the same easing curve used
 * everywhere else on the platform.
 */
export default function Header({
  legends,
  feed,
}: {
  legends: LegendCardRow[];
  feed: HomeFeed;
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const t = useT();
  const { lang } = useLanguage();
  const { user } = useAuth();

  const sections: NavItem[] = getSiteSections(feed, lang);

  // Close the mobile panel on navigation. Adjusted during render (the
  // React-recommended way to reset state on a prop change) rather than in an
  // effect, so it never causes an extra post-commit render.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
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
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-[var(--ease-cine)] ${
          isScrolled
            ? "border-b border-white/[0.08] bg-background/80 shadow-[0_16px_40px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl backdrop-saturate-150"
            : "border-b border-transparent bg-gradient-to-b from-black/45 via-black/10 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1500px] items-center justify-between gap-10 px-6 md:px-10">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3 outline-none"
            aria-label={t.header.homeAria}
          >
            <Logo
              size={48}
              className="shadow-[0_0_10px_rgba(201,169,106,0.35)] transition-[transform,box-shadow] duration-500 ease-[var(--ease-cine)] group-hover:scale-110 group-hover:shadow-[0_0_16px_rgba(201,169,106,0.6)]"
            />
            <span className="font-heading text-[17px] font-black tracking-[-0.01em] text-white transition-colors duration-300 group-hover:text-accent-gold">
              {t.brand}
            </span>
          </Link>

          <nav className="hidden min-w-0 items-center gap-0.5 md:flex" aria-label={t.header.mainNavAria}>
            {sections.map((section) => (
              <Link
                key={section.id}
                href={`/#${section.id}`}
                className="group/link relative truncate rounded-full px-4.5 py-2.5 text-[13px] font-semibold tracking-[0.01em] text-neutral-400 transition-colors duration-300 hover:text-white"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 scale-95 rounded-full bg-white/[0.05] opacity-0 transition-[opacity,transform] duration-300 ease-[var(--ease-cine)] group-hover/link:scale-100 group-hover/link:opacity-100"
                />
                <span className="relative">{section.title}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4.5 bottom-1.5 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-accent-gold to-transparent transition-transform duration-500 ease-[var(--ease-cine)] group-hover/link:scale-x-100"
                />
              </Link>
            ))}

            {/* Premium Service. Deliberately styled apart from the section
                links rather than blending in: it leads somewhere categorically
                different from a shelf anchor, and the crown is the same mark
                used on premium cards, so the two read as one idea. */}
            <Link
              href="/premium/collection"
              className="ms-1.5 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent-gold/30 bg-accent-gold/[0.06] px-3.5 py-2 text-[12.5px] font-bold text-accent-gold transition-colors duration-300 hover:border-accent-gold/60 hover:bg-accent-gold/[0.12]"
            >
              <CrownIcon className="h-3.5 w-3.5 shrink-0" />
              {t.premium.navLabel}
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <LanguageSwitcher className="hidden sm:inline-flex" />

            <Link
              href={user ? "/profile" : "/login"}
              aria-label={user ? t.header.profileAria : t.header.loginAria}
              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full text-neutral-400 transition-all duration-300 ease-[var(--ease-cine)] hover:bg-white/[0.08] hover:text-accent-gold active:scale-90 sm:flex"
            >
              <UserIcon className="h-[19px] w-[19px]" />
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t.header.searchAria}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-neutral-400 transition-all duration-300 ease-[var(--ease-cine)] hover:bg-white/[0.08] hover:text-accent-gold active:scale-90"
            >
              <SearchIcon className="h-[19px] w-[19px]" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.header.openMenuAria}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-neutral-400 transition-all duration-300 ease-[var(--ease-cine)] hover:bg-white/[0.08] hover:text-accent-gold active:scale-90 md:hidden"
            >
              <MenuIcon className="h-5 w-5" />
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
        <SearchOverlay legends={legends} feed={feed} onClose={() => setSearchOpen(false)} />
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
        className="absolute inset-y-0 end-0 flex w-[84%] max-w-sm flex-col border-s border-white/10 bg-background px-7 pt-7 pb-8 shadow-[-50px_0_100px_-40px_rgba(0,0,0,0.95)]"
        style={{ animation: "panel-in 0.45s var(--ease-cine) both" }}
      >
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2.5">
            <Logo size={36} />
            <span className="font-heading text-[15px] font-black text-accent-gold">{t.brand}</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.header.closeMenuAria}
            className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-400 transition-colors duration-300 hover:bg-white/10 hover:text-white"
          >
            <CloseIcon className="h-5 w-5" />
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

          <Link
            href="/premium/collection"
            onClick={onClose}
            style={{ animationDelay: `${80 + sections.length * 55}ms` }}
            className="animate-suggestion-in flex items-center gap-2.5 border-b border-white/[0.06] py-4 font-heading text-xl font-bold text-accent-gold transition-colors duration-300 hover:text-accent-gold-bright"
          >
            <CrownIcon className="h-4 w-4 shrink-0" />
            {t.premium.navLabel}
          </Link>
        </nav>

        <LanguageSwitcher className="mt-8 self-start" />

        <Link
          href={user ? "/profile" : "/login"}
          onClick={onClose}
          className="mt-4 flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-neutral-300 transition-colors duration-300 hover:border-accent-gold/50 hover:text-accent-gold"
        >
          <UserIcon className="h-4 w-4 shrink-0" />
          {user ? t.header.profileAria : t.header.loginAria}
        </Link>

        <button
          type="button"
          onClick={onSearch}
          className="mt-4 flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-neutral-300 transition-colors duration-300 hover:border-accent-gold/50 hover:text-accent-gold"
        >
          <SearchIcon className="h-4 w-4 shrink-0" />
          {t.header.searchAria}
        </button>
      </div>
    </div>
  );
}
