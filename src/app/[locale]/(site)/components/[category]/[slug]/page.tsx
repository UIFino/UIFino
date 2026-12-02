import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { notFound, permanentRedirect } from "next/navigation";
import { LoadingGridSkeleton } from "@/components/patterns/state-views";
import { PageJsonLd } from "@/components/seo/json-ld";
import { BlockWorkbench } from "@/features/blocks";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  BLOCK_ENTRIES,
  findBlock,
  findBlockCategory,
  listBlockCategoryGroups,
  resolveBlockName
} from "@/registry/blocks";
import { getSeoPage } from "@/registry/seo";

export function generateStaticParams() {
  return BLOCK_ENTRIES.map((entry) => ({ category: entry.meta.category, slug: entry.meta.name }));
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
  const block = findBlock(slug);
  const category = block ? findBlockCategory(block.meta.category) : undefined;

  if (!block || !category || block.meta.category !== categoryId) {
    const name = resolveBlockName(slug);
    const target = name ? findBlock(name) : undefined;
    if (target) {
      permanentRedirect(`/${locale}/components/${target.meta.category}/${target.meta.name}`);
    }
    notFound();
  }

  return (
    <>
      <PageJsonLd page={getSeoPage(locale, ["components", category.id, block.meta.name])} />
      <Suspense fallback={<LoadingGridSkeleton count={4} />}>
        <BlockWorkbench
          meta={block.meta}
          category={category}
          examples={Object.keys(block.examples)}
          tree={listBlockCategoryGroups()}
        />
      </Suspense>
    </>
  );
}
