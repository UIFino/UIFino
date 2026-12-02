import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { LoadingGridSkeleton } from "@/components/patterns/state-views";
import { PageJsonLd } from "@/components/seo/json-ld";
import { BlockWorkbench } from "@/features/blocks";
import { ComponentWorkbenchView } from "@/features/library/workbench";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BLOCK_CATEGORIES, BLOCK_ENTRIES, findBlock } from "@/registry/blocks";
import { COMPONENT_CATEGORIES, findComponentAsset } from "@/registry/components";
import { getSeoPage } from "@/registry/seo";

export function generateStaticParams() {
  return [
    ...BLOCK_ENTRIES.map((entry) => ({ category: entry.meta.category, slug: entry.meta.name })),
    ...COMPONENT_CATEGORIES.flatMap((cat) =>
      cat.items.map((item) => ({ category: cat.id, slug: item.id }))
    )
  ];
}

function blockTree() {
  return BLOCK_CATEGORIES.map((category) => ({
    category,
    blocks: BLOCK_ENTRIES.filter((entry) => entry.meta.category === category.id).map((entry) => entry.meta)
  })).filter((group) => group.blocks.length > 0);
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
  const blockCategory = BLOCK_CATEGORIES.find((cat) => cat.id === categoryId);
  if (block && blockCategory && block.meta.category === categoryId) {
    return (
      <Suspense fallback={<LoadingGridSkeleton count={4} />}>
        <BlockWorkbench
          meta={block.meta}
          category={blockCategory}
          examples={Object.keys(block.examples)}
          tree={blockTree()}
        />
      </Suspense>
    );
  }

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
