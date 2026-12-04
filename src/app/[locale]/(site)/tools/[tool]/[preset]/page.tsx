import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { GeneratorPage, generatorMetadata } from "@/features/tools/generator-studio/generator-page";
import { findGeneratorTool, findToolPreset, GENERATOR_TOOLS } from "@/registry/tools";

interface PresetPageProps {
  readonly params: Promise<{ locale: string; tool: string; preset: string }>;
}

export function generateStaticParams() {
  return GENERATOR_TOOLS.flatMap(({ id: tool, presets }) =>
    presets.slice(1).map(({ id: preset }) => ({ tool, preset }))
  );
}

function getPreset(toolId: string, presetId: string) {
  const tool = findGeneratorTool(toolId);
  const preset = tool && findToolPreset(tool, presetId);
  if (!tool || !preset) notFound();
  return { tool, preset };
}

export async function generateMetadata({ params }: PresetPageProps): Promise<Metadata> {
  const { locale, tool: toolId, preset: presetId } = await params;
  const { tool, preset } = getPreset(toolId, presetId);
  return generatorMetadata(locale, tool, preset);
}

export default async function ToolPresetPage({ params }: PresetPageProps) {
  const { locale, tool: toolId, preset: presetId } = await params;
  setRequestLocale(locale);
  const { tool, preset } = getPreset(toolId, presetId);
  return <GeneratorPage locale={locale} tool={tool} preset={preset} />;
}
