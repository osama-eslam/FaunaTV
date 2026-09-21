"use client";

import { useMemo } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useHomeFeed } from "@/lib/useHomeFeed";
import { chromeFromFeed } from "@/lib/chrome";
import { useLanguage } from "@/lib/i18n/language";

/** Shared shell for login/register/forgot-password/reset-password/profile — same Header/Footer every other public screen renders. */
export default function AuthPageShell({ children }: { children: React.ReactNode }) {
  const { legends, feed } = useHomeFeed();
  const { lang } = useLanguage();
  const chrome = useMemo(() => chromeFromFeed(feed, legends, lang), [feed, legends, lang]);

  return (
    <div className="relative flex min-h-screen flex-col">
      <Header chrome={chrome} />
      <main className="flex flex-1 items-center justify-center px-4 py-32">{children}</main>
      <Footer chrome={chrome} />
    </div>
  );
}
