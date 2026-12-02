import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/patterns/page-banner";
import { LoadingGridSkeleton } from "@/components/patterns/state-views";
import { PageJsonLd } from "@/components/seo/json-ld";
import { BackgroundStudioView } from "@/features/tools/background-studio";
import { ColorsStudioView } from "@/features/tools/colors-studio";
import { MotionStudioView } from "@/features/tools/motion-studio";
import { ShadowStudioView } from "@/features/tools/shadow-studio";
import { TypographyStudioView } from "@/features/tools/typography-studio";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSeoPage } from "@/registry/seo";
import { isToolStudioId, TOOL_STUDIO_IDS } from "@/registry/tools";

export function generateStaticParams() {
  return TOOL_STUDIO_IDS.map((studio) => ({ studio }));
}

interface StudioPageProps {
  readonly params: Promise<{ locale: string; studio: string }>;
}

export async function generateMetadata({ params }: StudioPageProps): Promise<Metadata> {
  const { locale, studio } = await params;
  return buildPageMetadata(getSeoPage(locale, ["tools", studio]));
}

export default async function ToolsStudioPage({ params }: StudioPageProps) {
  const { locale, studio } = await params;
  setRequestLocale(locale);
  if (!isToolStudioId(studio)) {
    notFound();
  }

  const t = await getTranslations("tools");
  const tCommon = await getTranslations("common");

  return (
    <div>
      <PageJsonLd page={getSeoPage(locale, ["tools", studio])} />
      <PageBanner
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: tCommon("navTools"), href: "/tools" }
        ]}
        title={t("bannerTitle")}
        description={t("bannerDesc")}
      />
      <Suspense fallback={<LoadingGridSkeleton count={4} />}>
        {studio === "shadow" ? (
          <ShadowStudioView />
        ) : studio === "colors" ? (
          <ColorsStudioView />
        ) : studio === "typography" ? (
          <TypographyStudioView />
        ) : studio === "motion" ? (
          <MotionStudioView />
        ) : (
          <BackgroundStudioView />
        )}
      </Suspense>
    </div>
  );
}
