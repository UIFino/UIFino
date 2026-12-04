import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageBanner } from "@/components/patterns/page-banner";
import { LoadingGridSkeleton } from "@/components/patterns/state-views";
import { PageJsonLd } from "@/components/seo/json-ld";
import { ToolWall } from "@/features/tools/tool-wall";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSeoPage } from "@/registry/seo";
import { countToolCardsByCategory, listToolCards, TOOL_CATEGORIES } from "@/registry/tools";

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
  const cards = listToolCards().map((card) => {
    const cover = { ...card.cover };
    delete cover.svg;
    return { ...card, cover };
  });
  const counts = countToolCardsByCategory();
  const categories = TOOL_CATEGORIES.flatMap((category) => {
    const count = counts.get(category.id);
    return count ? [{ ...category, count }] : [];
  });

  return (
    <div>
      <PageJsonLd page={getSeoPage(locale, ["tools"])} />
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: tCommon("navTools") }]}
        title={t("wall.title")}
      />
      <Suspense fallback={<LoadingGridSkeleton count={8} />}>
        <ToolWall cards={cards} categories={categories} />
      </Suspense>
    </div>
  );
}
