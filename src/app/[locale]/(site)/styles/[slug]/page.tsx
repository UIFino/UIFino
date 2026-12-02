import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { LoadingGridSkeleton } from "@/components/patterns/state-views";
import { PageJsonLd } from "@/components/seo/json-ld";
import { StyleDetailView } from "@/features/styles/style-detail";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSeoPage } from "@/registry/seo";
import { findUiStyleBySlug, STYLE_ITEMS } from "@/registry/styles";

export function generateStaticParams() {
  return STYLE_ITEMS.map((item) => ({ slug: item.slug }));
}

interface DetailPageProps {
  readonly params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: DetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  return buildPageMetadata(getSeoPage(locale, ["styles", slug]));
}

export default async function StyleDetailPage({ params }: DetailPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const item = findUiStyleBySlug(slug);
  if (!item) {
    notFound();
  }

  return (
    <>
      <PageJsonLd page={getSeoPage(locale, ["styles", item.slug])} />
      <Suspense fallback={<LoadingGridSkeleton count={4} />}>
        <StyleDetailView slug={item.slug} />
      </Suspense>
    </>
  );
}
