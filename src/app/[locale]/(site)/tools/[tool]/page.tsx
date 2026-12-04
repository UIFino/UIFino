import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/patterns/page-banner";
import { LoadingGridSkeleton } from "@/components/patterns/state-views";
import { PageJsonLd } from "@/components/seo/json-ld";
import { BackgroundStudioView } from "@/features/tools/background-studio";
import { ColorsStudioView } from "@/features/tools/colors-studio";
import { GeneratorPage, generatorMetadata } from "@/features/tools/generator-studio/generator-page";
import { MotionStudioView } from "@/features/tools/motion-studio";
import { ShadowStudioView } from "@/features/tools/shadow-studio";
import { TypographyStudioView } from "@/features/tools/typography-studio";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSeoPage } from "@/registry/seo";
import { defaultToolPreset, findGeneratorTool, GENERATOR_TOOLS, isToolStudioId, TOOL_STUDIO_IDS } from "@/registry/tools";

export function generateStaticParams() {
  return [
    ...TOOL_STUDIO_IDS.map((tool) => ({ tool })),
    ...GENERATOR_TOOLS.map(({ id: tool }) => ({ tool }))
  ];
}

interface ToolPageProps {
  readonly params: Promise<{ locale: string; tool: string }>;
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { locale, tool: id } = await params;
  if (isToolStudioId(id)) return buildPageMetadata(getSeoPage(locale, ["tools", id]));

  const tool = findGeneratorTool(id);
  if (!tool) notFound();
  return generatorMetadata(locale, tool, defaultToolPreset(tool));
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { locale, tool: studio } = await params;
  setRequestLocale(locale);
  if (!isToolStudioId(studio)) {
    const tool = findGeneratorTool(studio);
    if (!tool) notFound();
    return <GeneratorPage locale={locale} tool={tool} preset={defaultToolPreset(tool)} />;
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
