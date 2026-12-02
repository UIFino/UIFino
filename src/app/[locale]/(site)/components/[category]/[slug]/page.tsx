import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { LoadingGridSkeleton } from "@/components/patterns/state-views";
import { PageJsonLd } from "@/components/seo/json-ld";
import { ComponentWorkbenchView } from "@/features/library/workbench";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { COMPONENT_CATEGORIES, findComponentAsset } from "@/registry/components";
import { getSeoPage } from "@/registry/seo";

export function generateStaticParams() {
  return COMPONENT_CATEGORIES.flatMap((cat) =>
    cat.items.map((item) => ({ category: cat.id, slug: item.id }))
  );
}

interface WorkbenchPageProps {
  readonly params: Promise<{ locale: string; category: string; slug: string }>;
}

export async function generateMetadata({ params }: WorkbenchPageProps): Promise<Metadata> {
  const { locale, category, slug } = await params;
  return buildPageMetadata(getSeoPage(locale, ["components", category, slug]));
}

export default async function ComponentWorkbenchPage({ params }: WorkbenchPageProps) {
  const { locale, category: categoryId, slug } = await params;
  setRequestLocale(locale);
  const found = findComponentAsset(categoryId, slug);
  if (!found) {
    notFound();
  }

  return (
    <>
      <PageJsonLd page={getSeoPage(locale, ["components", found.category.id, found.item.id])} />
      <Suspense fallback={<LoadingGridSkeleton count={4} />}>
        <ComponentWorkbenchView category={found.category} item={found.item} />
      </Suspense>
    </>
  );
}
