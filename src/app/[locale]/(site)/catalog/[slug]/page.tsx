import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { PageJsonLd } from "@/components/seo/json-ld";
import { CatalogDetailView } from "@/features/catalog/catalog-detail";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CATALOG_ITEMS, findCatalogBrandById } from "@/registry/catalog";
import { getSeoPage } from "@/registry/seo";

export function generateStaticParams() {
  return CATALOG_ITEMS.map((item) => ({ slug: item.id }));
}

interface DetailPageProps {
  readonly params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: DetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  return buildPageMetadata(getSeoPage(locale, ["catalog", slug]));
}

export default async function CatalogDetailPage({ params }: DetailPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const item = findCatalogBrandById(slug);
  if (!item) {
    notFound();
  }

  return (
    <>
      <PageJsonLd page={getSeoPage(locale, ["catalog", item.id])} />
      <CatalogDetailView item={item} />
    </>
  );
}
