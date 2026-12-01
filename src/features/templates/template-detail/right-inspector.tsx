"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Copy,
  Download,
  ExternalLink,
  Package,
  Sparkles,
  Terminal
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { DualSwatch } from "@/components/primitives/dual-swatch";
import { SegmentedControl } from "@/components/primitives/segmented";
import type { ResolvedTemplateSkin } from "@/core/template-delivery";
import type { ThemeMode } from "@/core/tokens";
import { useClipboard } from "@/hooks/use-clipboard";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { findCatalogBrandById } from "@/registry/catalog";
import type { ResolvedTemplateDetailBundle, StarterTemplateSpec } from "@/registry/templates";

export interface TemplateRightInspectorProps {
  readonly template: StarterTemplateSpec;
  readonly bundle: ResolvedTemplateDetailBundle;
  readonly stageMode: ThemeMode;
  readonly isZh: boolean;
  readonly isolatedHref: string;
  readonly downloadHref: string;
  readonly shadcnCommand: string;
  readonly onSelectSkin: (skinId: string) => void;
  readonly onCopyAiPrompt: () => void;
}

export function TemplateRightInspector({
  template,
  bundle,
  stageMode,
  isZh,
  isolatedHref,
  downloadHref,
  shadcnCommand,
  onSelectSkin,
  onCopyAiPrompt
}: TemplateRightInspectorProps) {
  const t = useTranslations("templates");
  const { copy } = useClipboard();

  const [paletteMode, setPaletteMode] = useState<ThemeMode>(stageMode);

  useEffect(() => {
    setPaletteMode(stageMode);
  }, [template.id, stageMode]);

  const activeSkin: ResolvedTemplateSkin = bundle.activeSkin;
  const activePalette = paletteMode === "light" ? activeSkin.light : activeSkin.dark;
  const goodFor = isZh ? bundle.goodForZh : bundle.goodForEn;
  const notFor = isZh ? bundle.notForZh : bundle.notForEn;
  const activeSkinHref = findCatalogBrandById(activeSkin.id)
    ? `/catalog/${activeSkin.id}`
    : `/styles/${activeSkin.id}`;

  const swatches = [
    [isZh ? "画布" : "Bg", activePalette.canvas],
    [isZh ? "卡片" : "Card", activePalette.surface],
    [isZh ? "浮层" : "Elev", activePalette.elevated],
    [isZh ? "描边" : "Line", activePalette.border],
    [isZh ? "主字" : "Ink", activePalette.ink],
    [isZh ? "次字" : "Muted", activePalette.muted],
    [isZh ? "焦点" : "Accent", activePalette.accent]
  ] as const;

  const dependencies =
    template.dependencies && template.dependencies.length > 0
      ? template.dependencies
      : ["lucide-react"];

  return (
    <aside className="border-hairline bg-surface/40 min-w-0 overflow-x-hidden border-t xl:sticky xl:top-[calc(var(--header-h)+44px)] xl:h-[calc(100dvh-var(--header-h)-44px)] xl:overflow-y-auto xl:border-t-0 xl:border-l">
      {/* Region 1: Identity & Primary Delivery Actions */}
      <div className="border-hairline grid min-w-0 gap-3 border-b p-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <DualSwatch swatch={activeSkin.swatch} size="md" />
            <h1 className="text-ink m-0 text-lg font-semibold tracking-tight">
              {isZh ? template.nameZh : template.name}
            </h1>
            <Badge variant="accent">
              {template.kind === "starter"
                ? isZh
                  ? `整站 ${template.pagesCount} 页`
                  : `Starter · ${template.pagesCount}P`
                : isZh
                  ? "单页模板"
                  : "Page Kit"}
            </Badge>
          </div>
          <div className="text-muted mt-1 font-mono text-[11px]">
            {template.stack} · {Object.keys(bundle.files).length} {isZh ? "个文件" : "files"}
          </div>
        </div>

        <a href={downloadHref} download className="block">
          <Button variant="lime" size="md" className="w-full justify-between">
            <span className="inline-flex items-center gap-1.5">
              <Download className="h-3.5 w-3.5" />
              <span>{t("downloadProjectZip")}</span>
            </span>
            <span className="font-mono text-[11px] opacity-80">.zip</span>
          </Button>
        </a>

        <div className="grid min-w-0 grid-cols-3 gap-1.5">
          <Button
            variant="hairline"
            size="xs"
            className="h-8 min-w-0 gap-1 px-1.5 text-[11px]"
            onClick={() =>
              void copy(
                shadcnCommand,
                isZh ? "已复制 shadcn 注册表安装命令" : "Copied shadcn install command"
              )
            }
          >
            <Terminal className="h-3 w-3 shrink-0" />
            <span className="truncate">{t("copyRegistryCmd")}</span>
          </Button>
          <Button
            variant="hairline"
            size="xs"
            className="h-8 min-w-0 gap-1 px-1.5 text-[11px]"
            onClick={onCopyAiPrompt}
          >
            <Sparkles className="h-3 w-3 shrink-0" />
            <span className="truncate">{t("copyAiPromptShort")}</span>
          </Button>
          <Link href={isolatedHref} target="_blank" rel="noreferrer" className="block min-w-0">
            <Button variant="contrast" size="xs" className="h-8 w-full min-w-0 gap-1 px-1.5 text-[11px]">
              <span className="truncate">{t("openLiveSandbox")}</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </Button>
          </Link>
        </div>

        {/* Copyable shadcn Registry Install Command Strip */}
        <button
          type="button"
          onClick={() =>
            void copy(
              shadcnCommand,
              isZh ? "已复制 shadcn 安装命令" : "Copied shadcn install command"
            )
          }
          title={shadcnCommand}
          className="border-hairline bg-code hover:border-accent-border group flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 overflow-hidden border px-2.5 py-2 text-left transition-colors"
        >
          <span className="text-muted group-hover:text-ink min-w-0 flex-1 truncate font-mono text-[10.5px]">
            $ {shadcnCommand}
          </span>
          <Copy className="text-subtle group-hover:text-accent-text h-3 w-3 shrink-0" />
        </button>
      </div>

      {/* Region 2: Summary & Fit Lines */}
      <div className="border-hairline grid gap-2.5 border-b p-4">
        <p className="text-body m-0 text-[12.5px] leading-[1.55]">
          {isZh ? template.descZh : template.descEn}
        </p>

        <div className="grid gap-1.5 text-[11.5px]">
          <div className="flex items-baseline gap-2">
            <span className="text-accent-text shrink-0 font-mono font-semibold">
              ✓ {t("fitGood")}
            </span>
            <span className="text-ink">{goodFor.join(" · ")}</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="shrink-0 font-mono font-semibold text-[#FF5C5C]">
              ✕ {t("fitAvoid")}
            </span>
            <span className="text-muted">{notFor.join(" · ")}</span>
          </div>
        </div>
      </div>

      {/* Region 3: Compatible Skin Switcher & 7-Swatch Token Ribbon */}
      <div className="border-hairline grid gap-3 border-b p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="eyebrow-mono">{t("compatibleSkinsTitle")}</span>
          <Link
            href={activeSkinHref}
            className="text-accent-text inline-flex items-center gap-0.5 font-mono text-[10.5px] hover:underline"
          >
            <span>{isZh ? activeSkin.nameZh : activeSkin.name}</span>
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {bundle.compatibleSkins.map((sk) => {
            const active = sk.id === activeSkin.id;
            return (
              <button
                key={sk.id}
                type="button"
                onClick={() => onSelectSkin(sk.id)}
                className={cn(
                  "flex h-7 cursor-pointer items-center justify-between gap-1.5 border px-2 text-[11.5px] transition-colors",
                  active
                    ? "border-accent-border bg-accent-soft text-accent-text font-semibold"
                    : "border-hairline bg-canvas text-ink hover:bg-surface-hover"
                )}
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  <DualSwatch swatch={sk.swatch} />
                  <span className="truncate">{isZh ? sk.nameZh : sk.name}</span>
                </span>
                {sk.isDefault ? (
                  <span className="text-subtle shrink-0 font-mono text-[9px]">
                    {isZh ? "原生" : "DEF"}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="eyebrow-mono">DESIGN TOKENS</span>
          <SegmentedControl
            options={[
              { value: "dark" as ThemeMode, label: isZh ? "深" : "Dark" },
              { value: "light" as ThemeMode, label: isZh ? "浅" : "Light" }
            ]}
            value={paletteMode}
            onChange={setPaletteMode}
            itemClassName="h-[24px] px-2 text-[11px]"
          />
        </div>

        <div className="border-hairline bg-canvas grid grid-cols-7 border">
          {swatches.map(([label, hex]) => (
            <button
              key={label}
              type="button"
              title={`${label}: ${hex}`}
              onClick={() => void copy(hex, `Copied ${label}: ${hex}`)}
              className="group flex cursor-pointer flex-col items-center pb-1.5 transition-opacity hover:opacity-90"
            >
              <span
                className={
                  paletteMode === "dark"
                    ? "block h-7 w-full shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]"
                    : "block h-7 w-full shadow-[inset_0_0_0_1px_rgba(15,23,42,0.10)]"
                }
                style={{ backgroundColor: hex }}
              />
              <span className="text-ink mt-1 text-[10px] font-medium">{label}</span>
              <span className="text-muted group-hover:text-accent-text w-full truncate text-center font-mono text-[8.5px]">
                {hex.replace("#", "")}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Region 4: Typography, Dependencies & References */}
      <div className="grid gap-3 p-4">
        <div className="eyebrow-mono">{isZh ? "技术与规范透明清单" : "STACK & SPECS"}</div>

        <div className="grid gap-1.5 font-mono text-[11px]">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-muted shrink-0">{isZh ? "字体栈" : "Fonts"}</span>
            <span className="text-ink truncate text-right">
              {bundle.fontDisplay} / {bundle.fontMono}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-muted shrink-0">{isZh ? "圆角基准" : "Radius"}</span>
            <span className="text-ink text-right">{activeSkin.radiusPx}px</span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-muted shrink-0">{isZh ? "后端绑定" : "Backend"}</span>
            <span className="text-emerald-400 text-right">
              {isZh ? "零数据库 · 零黑盒鉴权" : "Zero DB / Auth Lock-in"}
            </span>
          </div>
        </div>

        <div className="border-hairline grid gap-1.5 border-t pt-2.5">
          <div className="text-muted flex items-center gap-1.5 font-mono text-[10.5px]">
            <Package className="h-3 w-3" />
            <span>{isZh ? "外部依赖包" : "Dependencies"}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {dependencies.map((dep) => (
              <Badge key={dep} className="font-mono text-[10.5px]">
                {dep}
              </Badge>
            ))}
          </div>
        </div>

        {template.references && template.references.length > 0 ? (
          <div className="border-hairline grid gap-1.5 border-t pt-2.5">
            <div className="eyebrow-mono">{isZh ? "参考标杆" : "REFERENCES"}</div>
            <div className="flex flex-wrap gap-1.5">
              {template.references.map((refName) => (
                <Badge key={refName} className="font-mono text-[10.5px]">
                  {refName}
                </Badge>
              ))}
            </div>
          </div>
        ) : null}

        <div className="text-subtle text-[11px] leading-[1.45]">
          {isZh ? bundle.licenseNoteZh : bundle.licenseNoteEn}
        </div>
      </div>
    </aside>
  );
}
