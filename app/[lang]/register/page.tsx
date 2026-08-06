import type { Metadata } from "next";
import RegisterScreen from "@/components/auth/RegisterScreen";
import { resolveRouteLang } from "@/lib/seo/site";
import { utilityPageMetadata } from "@/lib/seo/utilityPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  return utilityPageMetadata(resolveRouteLang((await params).lang), "register", "/register");
}

export default function Page() {
  return <RegisterScreen />;
}
