import { notFound } from "next/navigation";
import type { ThemeMode } from "@/core/tokens";
import { findTemplateById } from "@/registry/templates";
import { IsolatedTemplateCanvas } from "./canvas";

export default async function IsolatedTemplatePreviewPage({
  params,
  searchParams
}: {
  readonly params: Promise<{ locale: string; slug: string }>;
  readonly searchParams: Promise<{ route?: string; mode?: string; skin?: string }>;
}) {
  const { locale, slug } = await params;
  const sp = await searchParams;
  const template = findTemplateById(slug);
  if (!template) {
    notFound();
  }

  const mode: ThemeMode =
    sp.mode === "light" || sp.mode === "dark" ? sp.mode : (template.defaultMode ?? "dark");

  return (
    <IsolatedTemplateCanvas
      templateId={template.id}
      initialRoute={sp.route}
      initialMode={mode}
      initialSkin={sp.skin}
      isZh={locale === "zh"}
    />
  );
}
