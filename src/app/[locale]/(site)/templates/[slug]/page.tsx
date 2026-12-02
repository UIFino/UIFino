import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { PageJsonLd } from "@/components/seo/json-ld";
import { TemplateDetailView } from "@/features/templates/template-detail";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSeoPage } from "@/registry/seo";
import { findTemplateById, TEMPLATE_ITEMS } from "@/registry/templates";

export function generateStaticParams() {
  return TEMPLATE_ITEMS.map((tpl) => ({ slug: tpl.id }));
}

interface DetailPageProps {
  readonly params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: DetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  return buildPageMetadata(getSeoPage(locale, ["templates", slug]));
}

export default async function TemplateDetailPage({ params }: DetailPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const template = findTemplateById(slug);
  if (!template) {
    notFound();
  }

  return (
    <>
      <PageJsonLd page={getSeoPage(locale, ["templates", template.id])} />
      <TemplateDetailView templateId={template.id} />
    </>
  );
}
