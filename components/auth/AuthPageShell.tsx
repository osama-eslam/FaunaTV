"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useHomeFeed } from "@/lib/useHomeFeed";

/** Shared shell for login/register/forgot-password/reset-password/profile — same Header/Footer every other public screen renders. */
export default function AuthPageShell({ children }: { children: React.ReactNode }) {
  const { legends, feed } = useHomeFeed();

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <Header legends={legends} feed={feed} />
      <main className="flex flex-1 items-center justify-center px-4 py-32">{children}</main>
      <Footer legends={legends} feed={feed} />
    </div>
  );
}
