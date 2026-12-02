"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { parseAsString, useQueryState } from "nuqs";
import type { CanvasPattern, ViewportSize } from "@/components/patterns/viewport-frame";
import {
  compileComponentAiPrompt,
  type ComponentAssetMeta,
  type ComponentCategoryMeta,
  generateComponentSource,
  getComponentDependencies,
  getComponentVirtualFiles,
  toPascalCase
} from "@/core/codegen";
import {
  type DensityMode,
  type RadiusStop,
  RADIUS_STOP_VALUES,
  resolveWorkbenchTokens,
  type ThemeMode
} from "@/core/tokens";
import { useClipboard } from "@/hooks/use-clipboard";
import { getAllComponentsFlat } from "@/registry/components";
import { ALL_WORKBENCH_SKINS } from "@/registry/skins";
import { useWorkbenchPresetStore } from "@/stores/workbench-preset.store";
import { WorkbenchParamsPanel } from "./params-panel";
import { WorkbenchStagePanel } from "./stage-panel";
import { WorkbenchToolbar, type WorkbenchStageTab, type WorkbenchStageVariant } from "./toolbar";
import { WorkbenchTreeSidebar } from "./tree-sidebar";

export interface ComponentWorkbenchViewProps {
  readonly category: ComponentCategoryMeta;
  readonly item: ComponentAssetMeta;
}

function parseRadiusParam(raw: string): RadiusStop | null {
  if (!raw.trim()) return null;
  const n = Number(raw);
  return RADIUS_STOP_VALUES.includes(n as RadiusStop) ? (n as RadiusStop) : null;
}

function parseDensityParam(raw: string): DensityMode | null {
  if (raw === "compact" || raw === "default" || raw === "spacious") return raw;
  return null;
}

function parseModeParam(raw: string): ThemeMode | null {
  if (raw === "dark" || raw === "light") return raw;
  return null;
}

export function ComponentWorkbenchView({ category, item }: ComponentWorkbenchViewProps) {
  const locale = useLocale();
  const isZh = locale === "zh";
  const { copy } = useClipboard();

  const storedRadius = useWorkbenchPresetStore((s) => s.radius);
  const storedDensity = useWorkbenchPresetStore((s) => s.density);
  const storedSkin = useWorkbenchPresetStore((s) => s.skin);
  const storedStageMode = useWorkbenchPresetStore((s) => s.stageMode);
  const setRadius = useWorkbenchPresetStore((s) => s.setRadius);
  const setDensity = useWorkbenchPresetStore((s) => s.setDensity);
  const setSkin = useWorkbenchPresetStore((s) => s.setSkin);
  const setStageMode = useWorkbenchPresetStore((s) => s.setStageMode);
  const resetPreset = useWorkbenchPresetStore((s) => s.resetPreset);

  const [tabRaw, setTabQuery] = useQueryState("tab", parseAsString.withDefault("preview"));
  const [vpRaw, setVpQuery] = useQueryState("vp", parseAsString.withDefault("desktop"));
  const [fileQuery, setFileQuery] = useQueryState("file", parseAsString.withDefault(""));
  const [skinQuery, setSkinQuery] = useQueryState("skin", parseAsString.withDefault(""));
  const [modeQuery, setModeQuery] = useQueryState("mode", parseAsString.withDefault(""));
  const [radiusQuery, setRadiusQuery] = useQueryState("radius", parseAsString.withDefault(""));
  const [densityQuery, setDensityQuery] = useQueryState("density", parseAsString.withDefault(""));
  const [variantQuery, setVariantQuery] = useQueryState(
    "variant",
    parseAsString.withDefault("default")
  );

  const [bgPattern, setBgPattern] = useState<CanvasPattern>("solid");
  const [wideStage, setWideStage] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [syncedItemId, setSyncedItemId] = useState<string>(item.id);
  const [manualMode, setManualMode] = useState<ThemeMode | null>(null);
  const [manualSkin, setManualSkin] = useState<string | null>(null);

  if (syncedItemId !== item.id) {
    setSyncedItemId(item.id);
    setManualMode(null);
    setManualSkin(null);
  }

  const parsedRadius = parseRadiusParam(radiusQuery);
  const parsedDensity = parseDensityParam(densityQuery);
  const parsedMode = parseModeParam(modeQuery);
  const trimmedSkinQuery = skinQuery.trim();

  // Sync explicit URL query overrides into store when query strings change
  useEffect(() => {
    if (trimmedSkinQuery) setSkin(trimmedSkinQuery);
  }, [trimmedSkinQuery, setSkin]);

  useEffect(() => {
    if (parsedMode) setStageMode(parsedMode);
  }, [parsedMode, setStageMode]);

  useEffect(() => {
    if (parsedRadius !== null) setRadius(parsedRadius);
  }, [parsedRadius, setRadius]);

  useEffect(() => {
    if (parsedDensity) setDensity(parsedDensity);
  }, [parsedDensity, setDensity]);

  const skin = trimmedSkinQuery || manualSkin || item.defaultSkin || storedSkin;
  const stageMode: ThemeMode = parsedMode ?? manualMode ?? item.defaultStageMode ?? storedStageMode;
  const radius: RadiusStop = parsedRadius ?? storedRadius;
  const density: DensityMode = parsedDensity ?? storedDensity;

  const rawVariant: WorkbenchStageVariant =
    variantQuery === "compact" || variantQuery === "state" ? variantQuery : "default";
  const stageVariant: WorkbenchStageVariant =
    category.assetType !== "block" && rawVariant === "state" ? "default" : rawVariant;

  const stageTab: WorkbenchStageTab = tabRaw === "code" ? "code" : "preview";
  const viewport: ViewportSize = vpRaw === "mobile" || vpRaw === "tablet" ? vpRaw : "desktop";

  const tokens = resolveWorkbenchTokens({
    radius,
    density,
    skinId: skin,
    mode: stageMode,
    brands: ALL_WORKBENCH_SKINS
  });

  const allComponents = getAllComponentsFlat();
  const currentIdx = Math.max(
    0,
    allComponents.findIndex((c) => c.id === item.id && c.categoryId === category.id)
  );
  const prevComp = allComponents[(currentIdx - 1 + allComponents.length) % allComponents.length];
  const nextComp = allComponents[(currentIdx + 1) % allComponents.length];

  const explicitSkinOverride = trimmedSkinQuery || manualSkin;
  const skinSuffix = explicitSkinOverride ? `?skin=${encodeURIComponent(explicitSkinOverride)}` : "";
  const prevComponentHref = prevComp
    ? `/components/${prevComp.categoryId}/${prevComp.id}${skinSuffix}`
    : `/components/${category.id}/${item.id}`;
  const nextComponentHref = nextComp
    ? `/components/${nextComp.categoryId}/${nextComp.id}${skinSuffix}`
    : `/components/${category.id}/${item.id}`;
  const prevComponentTitle = prevComp
    ? isZh
      ? `上一个：${prevComp.nameZh ?? prevComp.name}`
      : `Previous: ${prevComp.name}`
    : item.name;
  const nextComponentTitle = nextComp
    ? isZh
      ? `下一个：${nextComp.nameZh ?? nextComp.name}`
      : `Next: ${nextComp.name}`
    : item.name;

  const files = getComponentVirtualFiles(item);
  const pascalName = toPascalCase(item.id);
  const activeFile = files.includes(fileQuery) ? fileQuery : (files[0] ?? `${pascalName}.tsx`);
  const codeOutput = generateComponentSource(item, category, tokens, activeFile);

  const handleCopyAiPrompt = () => {
    const mainFile =
      files.find((f) => (f.endsWith(".tsx") || f.endsWith(".ts")) && !f.endsWith("Demo.tsx")) ??
      `${pascalName}.tsx`;
    const demoFile = files.find((f) => f.endsWith("Demo.tsx")) ?? `${pascalName}Demo.tsx`;
    const componentCode = generateComponentSource(item, category, tokens, mainFile);
    const demoCode = generateComponentSource(item, category, tokens, demoFile);
    const cssTokens = generateComponentSource(item, category, tokens, "tokens.css");
    const dependencies = getComponentDependencies(item);
    const promptText = compileComponentAiPrompt({
      item,
      category,
      tokens,
      pascalName,
      componentCode,
      demoCode,
      cssTokens,
      dependencies,
      isZh
    });
    void copy(promptText, isZh ? "已复制 6 合 1 AI 施工指令" : "Copied 6-in-1 AI Prompt");
  };

  const canvasPreviewHref = `/preview/components/${category.id}/${item.id}?skin=${encodeURIComponent(skin)}&radius=${radius}&density=${density}&mode=${stageMode}&vp=${viewport}`;

  const handleSelectFile = (nextFile: string) => {
    void setFileQuery(nextFile);
    void setTabQuery("code");
  };

  return (
    <div className="band-full">
      <div className={wideStage ? "workbench-grid-wide shell-wrap" : "workbench-grid shell-wrap"}>
        {!wideStage ? <WorkbenchTreeSidebar category={category} item={item} /> : null}

        <main
          className={
            wideStage
              ? "mx-auto w-full max-w-[1360px] min-w-0 px-6 pt-6 pb-12"
              : "order-1 min-w-0 px-6 pt-6 pb-12 lg:order-2"
          }
        >
          <div className="grid w-full content-start gap-6">
            <WorkbenchToolbar
              category={category}
              item={item}
              stageTab={stageTab}
              stageVariant={stageVariant}
              bgPattern={bgPattern}
              viewport={viewport}
              stageMode={stageMode}
              wideStage={wideStage}
              canvasPreviewHref={canvasPreviewHref}
              prevComponentHref={prevComponentHref}
              nextComponentHref={nextComponentHref}
              prevComponentTitle={prevComponentTitle}
              nextComponentTitle={nextComponentTitle}
              onStageTabChange={(next) => void setTabQuery(next)}
              onStageVariantChange={(next) => void setVariantQuery(next)}
              onBgPatternChange={setBgPattern}
              onViewportChange={(next) => void setVpQuery(next)}
              onStageModeChange={(nextMode) => {
                setManualMode(nextMode);
                setStageMode(nextMode);
                void setModeQuery(nextMode);
              }}
              onToggleWideStage={() => setWideStage((v) => !v)}
              onReplay={() => setReplayKey((k) => k + 1)}
              onCopyAiPrompt={handleCopyAiPrompt}
              onCopySource={() => void copy(codeOutput, `Copied ${activeFile}`)}
            />

            <WorkbenchStagePanel
              item={item}
              category={category}
              tokens={tokens}
              stageTab={stageTab}
              stageVariant={stageVariant}
              bgPattern={bgPattern}
              viewport={viewport}
              files={files}
              activeFile={activeFile}
              codeOutput={codeOutput}
              replayKey={replayKey}
              isZh={isZh}
              onSelectFile={handleSelectFile}
            />
          </div>
        </main>

        {!wideStage ? (
          <WorkbenchParamsPanel
            componentId={item.id}
            tokens={tokens}
            radius={radius}
            density={density}
            skin={skin}
            viewport={viewport}
            onRadiusChange={(nextRadius) => {
              setRadius(nextRadius);
              void setRadiusQuery(String(nextRadius));
            }}
            onDensityChange={(nextDensity) => {
              setDensity(nextDensity);
              void setDensityQuery(nextDensity);
            }}
            onSkinChange={(nextSkin) => {
              setManualSkin(nextSkin);
              setSkin(nextSkin);
              void setSkinQuery(nextSkin);
            }}
            onReset={() => {
              resetPreset();
              setManualMode(null);
              setManualSkin(null);
              void setSkinQuery("");
              void setModeQuery("");
              void setRadiusQuery("");
              void setDensityQuery("");
              void setVariantQuery("default");
            }}
          />
        ) : null}
      </div>
    </div>
  );
}
