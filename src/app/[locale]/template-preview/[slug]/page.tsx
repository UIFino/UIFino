import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { TemplatePurePreview } from "@/features/templates/template-preview";
import { NOINDEX_METADATA } from "@/lib/seo/metadata";
import { findTemplateById, TEMPLATE_ITEMS } from "@/registry/templates";

/** Bare preview canvas embedded by the detail page; never indexed on its own. */
export const metadata: Metadata = NOINDEX_METADATA;

export function generateStaticParams() {
  return TEMPLATE_ITEMS.map((tpl) => ({ slug: tpl.id }));
}

export default async function TemplatePurePreviewPage({
  params
}: {
  readonly params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = findTemplateById(slug);
  if (!template) {
    notFound();
  }

  return (
    <Suspense fallback={null}>
      <TemplatePurePreview slug={template.id} />
    </Suspense>
  );
}
