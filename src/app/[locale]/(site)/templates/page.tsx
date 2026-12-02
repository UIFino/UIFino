import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageBanner } from "@/components/patterns/page-banner";
import { LoadingGridSkeleton } from "@/components/patterns/state-views";
import { PageJsonLd } from "@/components/seo/json-ld";
import { TemplatesListView } from "@/features/templates/template-list";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSeoPage } from "@/registry/seo";

interface ChannelPageProps {
  readonly params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: ChannelPageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(getSeoPage(locale, ["templates"]));
}

export default async function TemplatesIndexPage({ params }: ChannelPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("templates");
  const tCommon = await getTranslations("common");

  return (
    <div>
      <PageJsonLd page={getSeoPage(locale, ["templates"])} />
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: tCommon("navTemplates") }]}
        title={t("bannerTitle")}
        description={t("bannerDesc")}
      />
      <Suspense fallback={<LoadingGridSkeleton count={4} />}>
        <TemplatesListView />
      </Suspense>
    </div>
  );
}
