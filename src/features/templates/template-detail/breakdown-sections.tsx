"use client";

import { ArrowUpRight, Blocks, FileText, Layers } from "lucide-react";
import { CodeViewer } from "@/components/patterns/code-viewer";
import { Badge } from "@/components/primitives/badge";
import type { ThemeMode } from "@/core/tokens";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { getAllComponentsFlat } from "@/registry/components";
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
  const publishedComponentIds = new Set(getAllComponentsFlat().map((item) => item.id));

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

      {/* 2. Included Blocks Linking Directly to Component Library */}
      <section className="border-hairline bg-surface border p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Blocks className="text-accent-text h-4 w-4" />
            <h2 className="eyebrow-mono text-ink m-0">
              {isZh
                ? "组成积木拆解（点击单独提取组件）"
                : "INCLUDED BLOCKS (EXTRACT INDIVIDUAL COMPONENTS)"}
            </h2>
          </div>
          <Link
            href="/components"
            className="font-mono-ui text-muted hover:text-accent-text text-xs"
          >
            {isZh ? "全部组件库 →" : "All Components →"}
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {bundle.includedBlocks.map((block) => {
            const isPublished = publishedComponentIds.has(block.id);
            if (!isPublished) {
              return (
                <div
                  key={block.id}
                  className="border-hairline bg-canvas/70 flex items-start justify-between gap-3 border p-3.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Badge>{isZh ? block.roleZh : block.roleEn}</Badge>
                    </div>
                    <div className="text-ink mt-2 truncate text-xs font-semibold">
                      {isZh ? block.nameZh : block.nameEn}
                    </div>
                    <div className="text-subtle mt-0.5 truncate font-mono text-[11px]">
                      {block.id}
                    </div>
                  </div>
                  <Badge className="text-subtle shrink-0">
                    {isZh ? "模板内置" : "Built-in"}
                  </Badge>
                </div>
              );
            }

            return (
              <Link
                key={block.id}
                href={`${block.href}?skin=${encodeURIComponent(bundle.activeSkin.id)}`}
                className="group border-hairline bg-canvas hover:border-accent-border flex items-center justify-between gap-3 border p-3.5 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Badge>{isZh ? block.roleZh : block.roleEn}</Badge>
                  </div>
                  <div className="text-ink group-hover:text-accent-text mt-2 truncate text-xs font-semibold">
                    {isZh ? block.nameZh : block.nameEn}
                  </div>
                  <div className="text-subtle mt-0.5 truncate font-mono text-[11px]">
                    {block.id}
                  </div>
                </div>
                <ArrowUpRight className="text-subtle group-hover:text-accent-text h-4 w-4 shrink-0 transition-colors" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Root DESIGN.md Guardrails & Project Directory Tree */}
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
