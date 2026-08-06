import type { Metadata } from "next";
import ForgotPasswordScreen from "@/components/auth/ForgotPasswordScreen";
import { resolveRouteLang } from "@/lib/seo/site";
import { utilityPageMetadata } from "@/lib/seo/utilityPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  return utilityPageMetadata(resolveRouteLang((await params).lang), "forgotPassword", "/forgot-password");
}

export default function Page() {
  return <ForgotPasswordScreen />;
}
