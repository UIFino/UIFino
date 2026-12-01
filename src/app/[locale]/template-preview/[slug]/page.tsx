import { Suspense } from "react";
import { notFound } from "next/navigation";
import { TemplatePurePreview } from "@/features/templates/template-preview";
import { findTemplateById, TEMPLATE_ITEMS } from "@/registry/templates";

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
