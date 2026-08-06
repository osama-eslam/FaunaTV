import type { Metadata } from "next";
import ProfileScreen from "@/components/auth/ProfileScreen";
import { resolveRouteLang } from "@/lib/seo/site";
import { utilityPageMetadata } from "@/lib/seo/utilityPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  return utilityPageMetadata(resolveRouteLang((await params).lang), "profile", "/profile");
}

export default function Page() {
  return <ProfileScreen />;
}
