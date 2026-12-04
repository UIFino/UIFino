import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingGridSkeleton } from "@/components/patterns/state-views";
import { PageJsonLd } from "@/components/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSeoPage } from "@/registry/seo";
import { resolvePresetValues } from "@/registry/tools/catalog";
import type { GeneratorToolSpec, ToolPresetSpec } from "@/registry/tools/types";
import { GeneratorStudio } from "./index";

interface GeneratorPageProps {
  readonly locale: string;
  readonly tool: GeneratorToolSpec;
  readonly preset: ToolPresetSpec;
}

function generatorSegments(tool: GeneratorToolSpec, preset: ToolPresetSpec): readonly string[] {
  return preset.id === tool.presets[0]?.id ? ["tools", tool.id] : ["tools", tool.id, preset.id];
}

export function generatorMetadata(locale: string, tool: GeneratorToolSpec, preset: ToolPresetSpec): Metadata {
  return buildPageMetadata(getSeoPage(locale, generatorSegments(tool, preset)));
}

export function GeneratorPage({ locale, tool, preset }: GeneratorPageProps) {
  return (
    <>
      <PageJsonLd page={getSeoPage(locale, generatorSegments(tool, preset))} />
      <Suspense fallback={<div className="shell-wrap"><LoadingGridSkeleton /></div>}>
        <GeneratorStudio tool={tool} presetId={preset.id} initialValues={resolvePresetValues(tool, preset)} />
      </Suspense>
    </>
  );
}
