import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageBanner } from "@/components/patterns/page-banner";
import { LoadingGridSkeleton } from "@/components/patterns/state-views";
import { PageJsonLd } from "@/components/seo/json-ld";
import { CatalogListView } from "@/features/catalog/catalog-list";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSeoPage } from "@/registry/seo";

interface ChannelPageProps {
  readonly params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: ChannelPageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(getSeoPage(locale, ["catalog"]));
}

export default async function CatalogIndexPage({ params }: ChannelPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("catalog");
  const tCommon = await getTranslations("common");

  return (
    <div>
      <PageJsonLd page={getSeoPage(locale, ["catalog"])} />
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: tCommon("navCatalog") }]}
        title={t("bannerTitle")}
        description={t("bannerDesc")}
      />
      <Suspense fallback={<LoadingGridSkeleton count={8} />}>
        <CatalogListView />
      </Suspense>
    </div>
  );
}
