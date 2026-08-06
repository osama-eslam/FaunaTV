import type { Metadata } from "next";
import LoginScreen from "@/components/auth/LoginScreen";
import { resolveRouteLang } from "@/lib/seo/site";
import { utilityPageMetadata } from "@/lib/seo/utilityPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  return utilityPageMetadata(resolveRouteLang((await params).lang), "login", "/login");
}

export default function Page() {
  return <LoginScreen />;
}
