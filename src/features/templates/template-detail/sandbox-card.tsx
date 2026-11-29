"use client";

import { Code2, Download, ExternalLink, Eye, Monitor, Smartphone, Tablet } from "lucide-react";
import type { ViewportSize } from "@/components/patterns/viewport-frame";
import { ViewportFrame } from "@/components/patterns/viewport-frame";
import { SegmentedControl } from "@/components/primitives/segmented";
import type { ThemeMode } from "@/core/tokens";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import {
  type StarterTemplateSpec,
  TemplateLiveSandbox,
  type TemplateRoutePageSpec
} from "@/registry/templates";
import { TemplateSourceCodeView } from "./source-code-view";

export type TemplateStageView = "preview" | "source";

export interface TemplateSandboxCardProps {
  readonly template: StarterTemplateSpec;
  readonly routes: readonly TemplateRoutePageSpec[];
  readonly files: Readonly<Record<string, string>>;
  readonly activePath: string;
  readonly isolatedHref: string;
  readonly stageView: TemplateStageView;
  readonly viewport: ViewportSize;
  readonly mode: ThemeMode;
  readonly isZh: boolean;
  readonly onStageViewChange: (view: TemplateStageView) => void;
  readonly onSelectRoute: (path: string) => void;
  readonly onViewportChange: (vp: ViewportSize) => void;
  readonly onModeChange: (m: ThemeMode) => void;
}

export function TemplateSandboxCard({
  template,
  routes,
  files,
  activePath,
  isolatedHref,
  stageView,
  viewport,
  mode,
  isZh,
  onStageViewChange,
  onSelectRoute,
  onViewportChange,
  onModeChange
}: TemplateSandboxCardProps) {
  const fileCount = Object.keys(files).length;

  return (
    <section id="tpl-sandbox" className="grid gap-3">
      {/* Persistent Sandbox & Source Stage Control Bar */}
      <div className="border-hairline bg-surface flex flex-wrap items-center justify-between gap-3 border px-3.5 py-2.5">
        {/* Left: Dual View Switcher + Route Selector */}
        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl
            ariaLabel={isZh ? "展示视图" : "Template Stage View"}
            options={[
              {
                value: "preview" as TemplateStageView,
                label: (
                  <>
                    <Eye className="h-3.5 w-3.5 shrink-0" />
                    <span>{isZh ? "交互预览" : "Live Preview"}</span>
                  </>
                )
              },
              {
                value: "source" as TemplateStageView,
                label: (
                  <>
                    <Code2 className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      {isZh ? `项目源码 (${fileCount})` : `Project Source (${fileCount})`}
                    </span>
                  </>
                )
              }
            ]}
            value={stageView}
            onChange={onStageViewChange}
          />

          {stageView === "preview" ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {routes.map((rp) => {
                const active = rp.path === activePath;
                return (
                  <button
                    key={rp.path}
                    type="button"
                    onClick={() => onSelectRoute(rp.path)}
                    className={cn(
                      "inline-flex h-8 cursor-pointer items-center gap-1.5 border px-2.5 text-xs font-medium transition-colors",
                      active
                        ? "border-accent-border bg-accent-soft text-accent-text"
                        : "border-hairline bg-canvas text-muted hover:text-ink"
                    )}
                  >
                    <span>{isZh ? rp.labelZh : rp.labelEn}</span>
                    <span className="font-mono text-[10.5px] opacity-75">{rp.path}</span>
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {/* Right: Preview Viewport/Theme OR Source ZIP Shortcut */}
        {stageView === "preview" ? (
          <div className="flex flex-wrap items-center gap-2">
            <SegmentedControl
              ariaLabel={isZh ? "设备视口" : "Template Sandbox Viewport"}
              options={[
                {
                  value: "desktop" as ViewportSize,
                  label: (
                    <>
                      <Monitor className="h-3.5 w-3.5 shrink-0" />
                      <span>{isZh ? "电脑" : "Desktop"}</span>
                    </>
                  )
                },
                {
                  value: "tablet" as ViewportSize,
                  label: (
                    <>
                      <Tablet className="h-3.5 w-3.5 shrink-0" />
                      <span>{isZh ? "平板" : "Tablet"}</span>
                    </>
                  )
                },
                {
                  value: "mobile" as ViewportSize,
                  label: (
                    <>
                      <Smartphone className="h-3.5 w-3.5 shrink-0" />
                      <span>{isZh ? "手机" : "Mobile"}</span>
                    </>
                  )
                }
              ]}
              value={viewport}
              onChange={onViewportChange}
            />
            <SegmentedControl
              ariaLabel={isZh ? "明暗主题" : "Theme Mode"}
              options={[
                { value: "dark" as ThemeMode, label: isZh ? "深色" : "Dark" },
                { value: "light" as ThemeMode, label: isZh ? "浅色" : "Light" }
              ]}
              value={mode}
              onChange={onModeChange}
            />
            <Link
              href={isolatedHref}
              target="_blank"
              rel="noreferrer"
              title={isZh ? "全屏窗口打开试玩" : "Open isolated preview"}
              aria-label={isZh ? "全屏窗口打开试玩" : "Open isolated preview"}
              className="border-hairline bg-canvas text-muted hover:border-accent-border hover:text-ink inline-flex h-8 w-8 items-center justify-center border transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <a
            href={`/api/templates/${template.id}/download`}
            className="border-hairline bg-canvas text-ink hover:border-accent-border inline-flex h-8 items-center gap-1.5 border px-3 font-mono text-xs transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{isZh ? "下载完整工程 (.zip)" : "Download .zip"}</span>
          </a>
        )}
      </div>

      {/* Main Stage Content */}
      {stageView === "preview" ? (
        <ViewportFrame viewport={viewport}>
          <TemplateLiveSandbox
            template={template}
            routes={routes}
            activePath={activePath}
            mode={mode}
            viewport={viewport}
            isZh={isZh}
            onSelectRoute={onSelectRoute}
          />
        </ViewportFrame>
      ) : (
        <TemplateSourceCodeView template={template} files={files} isZh={isZh} />
      )}
    </section>
  );
}
