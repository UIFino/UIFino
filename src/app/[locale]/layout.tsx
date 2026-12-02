import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "@/styles/globals.css";
import { routing } from "@/i18n/routing";
import { fontVariablesClass } from "@/lib/fonts";
import { buildRootMetadata } from "@/lib/seo/metadata";
import { getSeoPage } from "@/registry/seo";
import { AppClientProviders } from "./providers";

export async function generateMetadata({
  params
}: {
  readonly params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const home = getSeoPage(locale, []);
  return home ? buildRootMetadata(home) : {};
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  readonly children: ReactNode;
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html
      lang={locale === "zh" ? "zh-CN" : "en"}
      className={fontVariablesClass}
      suppressHydrationWarning
    >
      <body>
        <NextIntlClientProvider messages={messages}>
          <AppClientProviders>{children}</AppClientProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
