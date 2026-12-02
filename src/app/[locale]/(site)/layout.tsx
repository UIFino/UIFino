import { setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { AnnounceBar } from "@/components/shell/announce-bar";
import { CmdkPalette } from "@/components/shell/cmdk-palette";
import { SiteFooter } from "@/components/shell/site-footer";
import { SiteHeader } from "@/components/shell/site-header";

export default async function SiteChromeLayout({
  children,
  params
}: {
  readonly children: ReactNode;
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex min-h-dvh flex-col">
      <AnnounceBar />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <CmdkPalette />
    </div>
  );
}
