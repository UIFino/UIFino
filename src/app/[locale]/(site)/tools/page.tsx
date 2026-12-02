import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageBanner } from "@/components/patterns/page-banner";
import { PageJsonLd } from "@/components/seo/json-ld";
import { ToolsOverviewView } from "@/features/tools/tools-overview";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSeoPage } from "@/registry/seo";

interface ChannelPageProps {
  readonly params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: ChannelPageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(getSeoPage(locale, ["tools"]));
}

export default async function ToolsIndexPage({ params }: ChannelPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("tools");
  const tCommon = await getTranslations("common");

  return (
    <div>
      <PageJsonLd page={getSeoPage(locale, ["tools"])} />
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: tCommon("navTools") }]}
        title={t("bannerTitle")}
        description={t("bannerDesc")}
      />
      <ToolsOverviewView />
    </div>
  );
}
