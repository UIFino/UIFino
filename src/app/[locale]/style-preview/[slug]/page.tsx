import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { StylePurePreview } from "@/features/styles/style-preview";
import { NOINDEX_METADATA } from "@/lib/seo/metadata";
import { findUiStyleBySlug, STYLE_ITEMS } from "@/registry/styles";

/** Bare preview canvas embedded by the detail page; never indexed on its own. */
export const metadata: Metadata = NOINDEX_METADATA;

export function generateStaticParams() {
  return STYLE_ITEMS.map((item) => ({ slug: item.slug }));
}

export default async function StylePurePreviewPage({
  params
}: {
  readonly params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = findUiStyleBySlug(slug);
  if (!item) {
    notFound();
  }

  return (
    <Suspense fallback={null}>
      <StylePurePreview slug={item.slug} />
    </Suspense>
  );
}
