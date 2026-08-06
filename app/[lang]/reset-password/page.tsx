import type { Metadata } from "next";
import ResetPasswordScreen from "@/components/auth/ResetPasswordScreen";
import { resolveRouteLang } from "@/lib/seo/site";
import { utilityPageMetadata } from "@/lib/seo/utilityPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  return utilityPageMetadata(resolveRouteLang((await params).lang), "resetPassword", "/reset-password");
}

export default function Page() {
  return <ResetPasswordScreen />;
}
