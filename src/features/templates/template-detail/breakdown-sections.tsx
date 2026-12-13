"use client";

import { FileText, Layers } from "lucide-react";
import { CodeViewer } from "@/components/patterns/code-viewer";
import type { ThemeMode } from "@/core/tokens";
import { cn } from "@/lib/cn";
import {
  type ResolvedTemplateDetailBundle,
  type StarterTemplateSpec,
  TemplateRouteMiniThumb
} from "@/registry/templates";

export interface TemplateBreakdownSectionsProps {
  readonly template: StarterTemplateSpec;
  readonly bundle: ResolvedTemplateDetailBundle;
  readonly activePath: string;
  readonly mode: ThemeMode;
  readonly isZh: boolean;
  readonly onPickRouteCard: (path: string) => void;
}

export function TemplateBreakdownSections({
  template,
  bundle,
  activePath,
  mode,
  isZh,
  onPickRouteCard
}: TemplateBreakdownSectionsProps) {

  return (
    <div className="grid gap-5">
      {/* 1. All Pages Included Real Screenshot Matrix */}
      <section className="border-hairline bg-surface border p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="text-accent-text h-4 w-4" />
            <h2 className="eyebrow-mono text-ink m-0">
              {isZh
                ? `包含页面与路由矩阵 (${bundle.routePages.length})`
                : `ALL PAGES INCLUDED (${bundle.routePages.length})`}
            </h2>
          </div>
          <span className="font-mono-ui text-subtle text-[11px]">
            {isZh ? "点击任意子页直接切入真机预览" : "Click any route to launch live preview"}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {bundle.routePages.map((rp) => {
            const active = rp.path === activePath;
            return (
              <button
                key={rp.path}
                type="button"
                onClick={() => onPickRouteCard(rp.path)}
                className={cn(
                  "group flex cursor-pointer flex-col gap-2.5 border p-2.5 text-left transition-colors",
                  active
                    ? "border-accent-border bg-accent-soft/40"
                    : "border-hairline bg-canvas hover:border-accent-border"
                )}
              >
                <TemplateRouteMiniThumb
                  template={template}
                  route={rp}
                  mode={mode}
                  isZh={isZh}
                />
                <div className="min-w-0 px-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-ink truncate text-xs font-semibold">
                      {isZh ? rp.labelZh : rp.labelEn}
                    </span>
                    <span className="text-accent-text shrink-0 font-mono text-[11px]">
                      {rp.path}
                    </span>
                  </div>
                  <p className="text-muted mt-1 line-clamp-2 text-[11.5px] leading-[1.45]">
                    {isZh ? rp.summaryZh : rp.summaryEn}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Root DESIGN.md Guardrails & Project Directory Tree */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-1.5">
            <FileText className="text-accent-text h-3.5 w-3.5" />
            <span className="eyebrow-mono">
              {isZh ? "根目录 DESIGN.md（AI 扩写护栏）" : "ROOT DESIGN.MD (AI GUARDRAILS)"}
            </span>
          </div>
          <CodeViewer
            code={bundle.designMd || bundle.aiPrompt}
            lang="markdown"
            title="DESIGN.md"
            copyLabel={isZh ? "复制 DESIGN.md" : "Copy DESIGN.md"}
            maxHeightClassName="max-h-[420px]"
          />
        </div>

        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-1.5">
            <Layers className="text-accent-text h-3.5 w-3.5" />
            <span className="eyebrow-mono">
              {isZh ? "真实多文件目录树" : "MULTI-FILE PROJECT TREE"}
            </span>
          </div>
          <CodeViewer
            code={bundle.directoryTree}
            lang="bash"
            title={`${template.id}/ (${Object.keys(bundle.files).length} files)`}
            copyLabel={isZh ? "复制目录" : "Copy Tree"}
            maxHeightClassName="max-h-[420px]"
          />
        </div>
      </section>
    </div>
  );
}
