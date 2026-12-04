"use client";

import { Copy, Dices, RotateCcw } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, type ReactNode } from "react";
import { EmptyState } from "@/components/patterns/state-views";
import { Button } from "@/components/primitives/button";
import { buildToolExports, findToolEngine, type ToolEngine, type ToolParamValues } from "@/core/tools";
import { useClipboard } from "@/hooks/use-clipboard";
import { Link } from "@/i18n/navigation";
import { exportClassName, findToolPreset } from "@/registry/tools/catalog";
import { TOOL_CATEGORIES } from "@/registry/tools/categories";
import type { GeneratorToolSpec, ToolPresetSpec } from "@/registry/tools/types";
import { CodePanel } from "./code-panel";
import { ParamPanel } from "./param-panel";
import { PresetGrid } from "./preset-grid";
import { PreviewStage } from "./preview-stage";
import { useToolValues } from "./use-tool-values";

interface GeneratorStudioProps {
  readonly tool: GeneratorToolSpec;
  readonly presetId: string;
  readonly initialValues: ToolParamValues;
}

interface GeneratorHeaderProps {
  readonly tool: GeneratorToolSpec;
  readonly preset: ToolPresetSpec;
  readonly canShuffle: boolean;
  readonly onShuffle: () => void;
  readonly onReset: () => void;
  readonly onCopy: () => void;
}

function GeneratorHeader({ tool, preset, canShuffle, onShuffle, onReset, onCopy }: GeneratorHeaderProps) {
  const t = useTranslations("tools");
  const lang = useLocale() === "zh" ? "zh" : "en";
  const category = TOOL_CATEGORIES.find(({ id }) => id === tool.category);

  return (
    <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-hairline px-4 py-5 sm:px-6">
      <div className="grid min-w-0 gap-1.5">
        <nav className="flex min-w-0 items-center gap-2 text-xs text-subtle" aria-label={t("wall.title")}>
          <Link href="/tools" className="shrink-0 hover:text-ink">{t("wall.title")}</Link>
          {category && (
            <>
              <span aria-hidden="true">/</span>
              <Link href={`/tools?c=${category.id}`} className="truncate hover:text-ink" title={category.name[lang]}>
                {category.name[lang]}
              </Link>
            </>
          )}
        </nav>
        <div className="flex min-w-0 items-baseline gap-3">
          <h1 className="heading-page min-w-0 truncate text-2xl tracking-normal sm:text-[28px] lg:text-[32px]" title={preset.name[lang]}>
            {preset.name[lang]}
          </h1>
          <span className="max-w-1/2 min-w-0 truncate text-sm text-muted" title={tool.name[lang]}>{tool.name[lang]}</span>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 max-sm:w-full">
        <Button variant="hairline" size="sm" onClick={onShuffle} disabled={!canShuffle}>
          <Dices className="size-3.5" aria-hidden="true" />
          {t("generator.shuffle")}
        </Button>
        <Button variant="hairline" size="sm" onClick={onReset}>
          <RotateCcw className="size-3.5" aria-hidden="true" />
          {t("generator.reset")}
        </Button>
        <Button variant="contrast" size="sm" onClick={onCopy}>
          <Copy className="size-3.5" aria-hidden="true" />
          {t("generator.copy")} CSS
        </Button>
      </div>
    </header>
  );
}

interface LayoutProps {
  readonly stage: ReactNode;
  readonly params: ReactNode;
  readonly code: ReactNode;
  readonly presets: ReactNode;
}

function StackedLayout({ stage, params, code, presets }: LayoutProps) {
  return (
    <>
      {stage}
      <div className="grid border-y border-hairline lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="min-w-0 border-b border-hairline lg:border-r lg:border-b-0">{params}</div>
        {code}
      </div>
      {presets}
    </>
  );
}

function SplitLayout({ stage, params, code, presets }: LayoutProps) {
  return (
    <div className="grid min-[1240px]:grid-cols-[minmax(0,1fr)_320px] min-[1240px]:grid-rows-[auto_1fr]">
      <div className="min-w-0 min-[1240px]:col-start-1 min-[1240px]:row-start-1">{stage}</div>
      <aside className="min-w-0 border-t border-hairline min-[1240px]:sticky min-[1240px]:top-[var(--header-h)] min-[1240px]:col-start-2 min-[1240px]:row-span-2 min-[1240px]:row-start-1 min-[1240px]:max-h-[calc(100dvh-var(--header-h))] min-[1240px]:self-start min-[1240px]:overflow-y-auto min-[1240px]:border-t-0 min-[1240px]:border-l">
        <div className="border-b border-hairline">{presets}</div>
        {params}
      </aside>
      <div className="min-w-0 border-t border-hairline min-[1240px]:col-start-1 min-[1240px]:row-start-2">{code}</div>
    </div>
  );
}

interface StudioContentProps {
  readonly tool: GeneratorToolSpec;
  readonly preset: ToolPresetSpec;
  readonly engine: ToolEngine;
  readonly initialValues: ToolParamValues;
}

function StudioContent({ tool, preset, engine, initialValues }: StudioContentProps) {
  const t = useTranslations("tools");
  const { copy } = useClipboard();
  const { layout, values, setValue, reset, shuffle } = useToolValues(engine.params, initialValues);
  const render = useMemo(() => engine.render(values), [engine, values]);
  const exports = useMemo(() => buildToolExports(exportClassName(tool, preset), render), [tool, preset, render]);
  const css = exports.find(({ id }) => id === "css");
  const split = layout === "split";
  const Layout = split ? SplitLayout : StackedLayout;

  return (
    <>
      <GeneratorHeader
        tool={tool}
        preset={preset}
        canShuffle={engine.params.some(({ kind }) => kind === "number" || kind === "seed" || kind === "select")}
        onShuffle={shuffle}
        onReset={reset}
        onCopy={() => {
          if (css) void copy(css.code, t("generator.copiedFormat", { format: css.label }));
        }}
      />
      <Layout
        stage={<PreviewStage render={render} split={split} />}
        params={<ParamPanel defs={engine.params} values={values} onChange={setValue} />}
        code={<CodePanel exports={exports} />}
        presets={<PresetGrid tool={tool} engine={engine} presetId={preset.id} render={render} layout={layout} />}
      />
    </>
  );
}

export function GeneratorStudio({ tool, presetId, initialValues }: GeneratorStudioProps) {
  const t = useTranslations("tools");
  const engine = findToolEngine(tool.engine);
  const preset = findToolPreset(tool, presetId);

  return (
    <div className="band-full">
      <div className="shell-wrap">
        {engine && preset ? (
          <StudioContent tool={tool} engine={engine} preset={preset} initialValues={initialValues} />
        ) : (
          <EmptyState title={t("wall.empty")} />
        )}
      </div>
    </div>
  );
}
