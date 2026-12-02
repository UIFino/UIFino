"use client";

import { ExternalLink, Monitor, Moon, Smartphone, Sun, Tablet } from "lucide-react";
import { useLocale } from "next-intl";
import { parseAsString, useQueryState } from "nuqs";
import type { ViewportSize } from "@/components/patterns/viewport-frame";
import { SegmentedControl } from "@/components/primitives/segmented";
import { resolveWorkbenchTokens } from "@/core/tokens";
import { EXAMPLE_LABELS, type BlockCategory, type BlockMeta } from "@/registry/blocks";
import { ALL_WORKBENCH_SKINS } from "@/registry/skins";
import { WorkbenchParamsPanel } from "@/features/library/workbench/params-panel";
import { blockViewUrl } from "../view-url";
import { BlockCode } from "./block-code";
import { BlockInstall } from "./block-install";
import { BlockStage } from "./block-stage";
import { BlockTree, type BlockTreeGroup } from "./block-tree";
import { useBlockTheme } from "./use-block-theme";

export interface BlockWorkbenchProps {
  readonly meta: BlockMeta;
  readonly category: BlockCategory;
  readonly examples: readonly string[];
  readonly tree: readonly BlockTreeGroup[];
}

const VIEWPORTS: readonly ViewportSize[] = ["desktop", "tablet", "mobile"];
const VIEWPORT_ICON = { desktop: Monitor, tablet: Tablet, mobile: Smartphone } as const;

export function BlockWorkbench({ meta, category, examples, tree }: BlockWorkbenchProps) {
  const isZh = useLocale() === "zh";
  const lang = isZh ? "zh" : "en";
  const theme = useBlockTheme(meta);
  const [tab, setTab] = useQueryState("tab", parseAsString.withDefault("preview"));
  const [exampleQ, setExample] = useQueryState("example", parseAsString.withDefault("default"));
  const [viewportQ, setViewport] = useQueryState("vp", parseAsString.withDefault("desktop"));
  const [file, setFile] = useQueryState("file", parseAsString.withDefault(""));

  const example = examples.includes(exampleQ) ? exampleQ : "default";
  const viewport: ViewportSize = VIEWPORTS.includes(viewportQ as ViewportSize) ? (viewportQ as ViewportSize) : "desktop";
  const tokens = resolveWorkbenchTokens({
    skinId: theme.skin,
    mode: theme.mode,
    radius: theme.radius,
    density: theme.density,
    brands: ALL_WORKBENCH_SKINS
  });
  const text = (value: { en: string; zh: string }) => (isZh ? value.zh : value.en);
  const openHref = blockViewUrl(meta.name, {
    example,
    lang,
    skin: theme.skin,
    mode: theme.mode,
    radius: theme.radius,
    density: theme.density
  });

  return (
    <div className="band-full">
      <div className="workbench-grid shell-wrap">
        <BlockTree groups={tree} current={meta.name} />

        <main className="order-1 grid min-w-0 content-start gap-5 px-6 pt-6 pb-12 lg:order-2">
          <header className="grid gap-1.5">
            <p className="text-muted text-xs">{text(category.title)}</p>
            <h1 className="text-ink text-2xl font-semibold tracking-tight">{text(meta.title)}</h1>
            <p className="text-body max-w-2xl text-sm">{text(meta.description)}</p>
          </header>

          <div className="flex flex-wrap items-center gap-2">
            <SegmentedControl
              ariaLabel={isZh ? "预览或代码" : "Preview or code"}
              value={tab === "code" ? "code" : "preview"}
              onChange={(next) => void setTab(next)}
              options={[
                { value: "preview", label: isZh ? "预览" : "Preview" },
                { value: "code", label: isZh ? "代码" : "Code" }
              ]}
            />
            {examples.length > 1 && (
              <SegmentedControl
                ariaLabel={isZh ? "示例" : "Example"}
                value={example}
                onChange={(next) => void setExample(next)}
                options={examples.map((id) => ({ value: id, label: EXAMPLE_LABELS[id] ? text(EXAMPLE_LABELS[id]) : id }))}
              />
            )}
            <div className="ml-auto flex flex-wrap items-center gap-2">
              <SegmentedControl
                ariaLabel={isZh ? "视口" : "Viewport"}
                value={viewport}
                onChange={(next) => void setViewport(next)}
                options={VIEWPORTS.map((vp) => {
                  const Icon = VIEWPORT_ICON[vp];
                  return { value: vp, label: <Icon className="size-3.5" aria-label={vp} /> };
                })}
              />
              <SegmentedControl
                ariaLabel={isZh ? "明暗" : "Light or dark"}
                value={theme.mode}
                onChange={theme.setMode}
                options={[
                  { value: "light", label: <Sun className="size-3.5" aria-label="light" /> },
                  { value: "dark", label: <Moon className="size-3.5" aria-label="dark" /> }
                ]}
              />
              <a
                href={openHref}
                target="_blank"
                rel="noreferrer"
                className="border-hairline text-muted hover:text-ink inline-flex h-8 items-center gap-1.5 border px-2.5 text-xs"
              >
                <ExternalLink className="size-3.5" />
                {isZh ? "新窗口" : "Open"}
              </a>
            </div>
          </div>

          {tab === "code" ? (
            <BlockCode
              name={meta.name}
              activeFile={file}
              isZh={isZh}
              onSelectFile={(next) => void setFile(next)}
            />
          ) : (
            <BlockStage
              name={meta.name}
              example={example}
              lang={lang}
              skin={theme.skin}
              mode={theme.mode}
              radius={theme.radius}
              density={theme.density}
              viewport={viewport}
            />
          )}

          <BlockInstall
            name={meta.name}
            skin={theme.skin}
            skinName={tokens.skinName}
            radius={theme.radius}
            isZh={isZh}
          />
        </main>

        <WorkbenchParamsPanel
          tokens={tokens}
          radius={theme.radius}
          density={theme.density}
          skin={theme.skin}
          viewport={viewport}
          onRadiusChange={theme.setRadius}
          onDensityChange={theme.setDensity}
          onSkinChange={theme.setSkin}
          onReset={theme.reset}
          showToc={false}
          showDensityPadding={false}
        />
      </div>
    </div>
  );
}
