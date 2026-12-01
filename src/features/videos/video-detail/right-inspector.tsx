"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Package,
  RotateCcw,
  Sparkles,
  Terminal
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { DualSwatch } from "@/components/primitives/dual-swatch";
import { SearchInput } from "@/components/primitives/input";
import { SegmentedControl } from "@/components/primitives/segmented";
import type { ThemeMode } from "@/core/tokens";
import type { ExtendedVideoSkinCandidate, ResolvedVideoSkin } from "@/core/video-delivery";
import { formatDurationSeconds, type VideoExportFormat } from "@/core/video-engine";
import { useClipboard } from "@/hooks/use-clipboard";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { findCatalogBrandById } from "@/registry/catalog";
import { ALL_WORKBENCH_SKINS } from "@/registry/skins";
import {
  type ResolvedVideoDetailBundle,
  VIDEO_CATEGORY_LABELS,
  type VideoTemplateSpec
} from "@/registry/videos";

export interface VideoRightInspectorProps {
  readonly video: VideoTemplateSpec;
  readonly bundle: ResolvedVideoDetailBundle;
  readonly stageMode: ThemeMode;
  readonly format: VideoExportFormat;
  readonly isZh: boolean;
  readonly slotValues: Readonly<Record<string, string>>;
  readonly hasCustomSlots: boolean;
  readonly isolatedHref: string;
  readonly downloadHref: string;
  readonly shadcnCommand: string;
  readonly onChangeFormat: (next: VideoExportFormat) => void;
  readonly onChangeSlot: (key: string, value: string) => void;
  readonly onResetSlots: () => void;
  readonly onSelectSkin: (skinId: string) => void;
  readonly onCopyAiPrompt: () => void;
}

export function VideoRightInspector({
  video,
  bundle,
  stageMode,
  format,
  isZh,
  slotValues,
  hasCustomSlots,
  isolatedHref,
  downloadHref,
  shadcnCommand,
  onChangeFormat,
  onChangeSlot,
  onResetSlots,
  onSelectSkin,
  onCopyAiPrompt
}: VideoRightInspectorProps) {
  const t = useTranslations("videos");
  const { copy } = useClipboard();

  const [paletteMode, setPaletteMode] = useState<ThemeMode>(stageMode);
  const [skinQuery, setSkinQuery] = useState("");

  useEffect(() => {
    setPaletteMode(stageMode);
  }, [video.id, stageMode]);

  const activeSkin: ResolvedVideoSkin = bundle.activeSkin;
  const activePalette = paletteMode === "light" ? activeSkin.light : activeSkin.dark;
  const activeAudit = paletteMode === "light" ? activeSkin.lightAudit : activeSkin.darkAudit;
  const goodFor = isZh ? video.goodForZh : video.goodForEn;
  const notFor = isZh ? video.notForZh : video.notForEn;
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

  const searchedGlobalSkins = useMemo(() => {
    const q = skinQuery.trim().toLowerCase();
    if (!q) return [];
    return (ALL_WORKBENCH_SKINS as readonly ExtendedVideoSkinCandidate[])
      .filter((s) => {
        const hay = `${s.id} ${s.name} ${s.nameZh ?? ""}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 12);
  }, [skinQuery]);

  return (
    <aside className="border-hairline bg-surface/40 min-w-0 overflow-x-hidden border-t xl:sticky xl:top-[calc(var(--header-h)+44px)] xl:h-[calc(100dvh-var(--header-h)-44px)] xl:overflow-y-auto xl:border-t-0 xl:border-l">
      {/* Region 1: Identity, Format Toggle & Primary Delivery Actions */}
      <div className="border-hairline grid min-w-0 gap-3 border-b p-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <DualSwatch swatch={activeSkin.swatch} size="md" />
            <h1 className="text-ink m-0 text-lg font-semibold tracking-tight">
              {isZh ? video.nameZh : video.name}
            </h1>
            <Badge variant="accent">
              {isZh
                ? VIDEO_CATEGORY_LABELS[video.category].zh
                : VIDEO_CATEGORY_LABELS[video.category].en}
            </Badge>
          </div>
          <div className="text-muted mt-1 font-mono text-[11px] tabular-nums">
            {formatDurationSeconds(video.totalFrames, video.fps)} · {video.fps}fps ·{" "}
            {video.scenes.length} {t("scenesUnit")} · {Object.keys(bundle.files).length}{" "}
            {isZh ? "文件" : "files"}
          </div>
        </div>

        {/* Native MIT vs Remotion Format Switcher */}
        <div className="flex items-center justify-between gap-2">
          <span className="eyebrow-mono">{isZh ? "工程格式" : "EXPORT FORMAT"}</span>
          <SegmentedControl
            ariaLabel={isZh ? "工程格式切换" : "Export format"}
            options={[
              { value: "native" as VideoExportFormat, label: t("formatNative") },
              { value: "remotion" as VideoExportFormat, label: t("formatRemotion") }
            ]}
            value={format}
            onChange={onChangeFormat}
            itemClassName="h-[26px] px-2.5 text-[11px]"
          />
        </div>

        <a href={downloadHref} download className="block">
          <Button variant="lime" size="md" className="w-full justify-between">
            <span className="inline-flex items-center gap-1.5">
              <Download className="h-3.5 w-3.5" />
              <span>{t("downloadProjectZip")}</span>
            </span>
            <span className="font-mono text-[11px] opacity-80">
              {format === "native" ? "MIT .zip" : "Remotion .zip"}
            </span>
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
            <Button
              variant="contrast"
              size="xs"
              className="h-8 w-full min-w-0 gap-1 px-1.5 text-[11px]"
            >
              <span className="truncate">{t("openFullscreen")}</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </Button>
          </Link>
        </div>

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

      {/* Region 2: Lightweight Copy Quick-Fill Slots (Live Sync) */}
      <div className="border-hairline grid gap-2.5 border-b p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="eyebrow-mono">{t("quickSlotsTitle")}</span>
          {hasCustomSlots ? (
            <button
              type="button"
              onClick={onResetSlots}
              className="text-accent-text inline-flex cursor-pointer items-center gap-1 font-mono text-[10.5px] hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              <span>{t("resetSlots")}</span>
            </button>
          ) : null}
        </div>

        <div className="grid gap-2">
          {video.textSlots.map((slot) => {
            const val = slotValues[slot.key] ?? "";
            return (
              <label key={slot.key} className="grid gap-1">
                <span className="flex items-center justify-between text-[11px]">
                  <span className="text-muted font-medium">
                    {isZh ? slot.labelZh : slot.labelEn}
                  </span>
                  <span className="text-subtle font-mono text-[10px] tabular-nums">
                    {val.length}/{slot.maxLength}
                  </span>
                </span>
                <input
                  type="text"
                  maxLength={slot.maxLength}
                  value={val}
                  onChange={(e) => onChangeSlot(slot.key, e.target.value)}
                  className="border-hairline bg-code text-ink focus:border-accent-border h-7 w-full border px-2 text-xs outline-none"
                />
              </label>
            );
          })}
        </div>
      </div>

      {/* Region 3: Compatible Skins + Full 94-Skin Search + 7-Swatch Contrast Ribbon */}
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

        {/* Search across all catalog brands & UI styles dynamically */}
        <SearchInput
          value={skinQuery}
          onChange={(e) => setSkinQuery(e.target.value)}
          placeholder={t("searchAllSkinsPlaceholder", { count: ALL_WORKBENCH_SKINS.length })}
          wrapperClassName="h-7 px-2"
          className="text-[11px]"
        />

        {searchedGlobalSkins.length > 0 ? (
          <div className="border-hairline bg-canvas grid max-h-[144px] grid-cols-2 gap-1 overflow-y-auto border p-1.5">
            {searchedGlobalSkins.map((cand) => {
              const active = cand.id === activeSkin.id;
              return (
                <button
                  key={cand.id}
                  type="button"
                  onClick={() => {
                    onSelectSkin(cand.id);
                    setSkinQuery("");
                  }}
                  className={cn(
                    "flex h-6 cursor-pointer items-center gap-1.5 border px-1.5 text-left text-[11px] transition-colors",
                    active
                      ? "border-accent-border bg-accent-soft text-accent-text font-semibold"
                      : "border-transparent text-muted hover:border-hairline hover:bg-surface-hover hover:text-ink"
                  )}
                >
                  <DualSwatch swatch={[cand.dark.canvas, cand.dark.accent]} />
                  <span className="truncate">
                    {isZh ? (cand.nameZh ?? cand.name) : cand.name}
                  </span>
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="inline-flex items-center gap-1.5">
            <span className="eyebrow-mono">--VID-* TOKENS</span>
            <span className="text-emerald-400 inline-flex items-center gap-0.5 font-mono text-[10px] tabular-nums">
              <CheckCircle2 className="h-3 w-3" />
              AA {activeAudit.inkOnCanvas.toFixed(1)}:1
            </span>
          </span>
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

      {/* Region 4: Fit Guidance, Dependencies & References */}
      <div className="grid gap-3 p-4">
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

        <div className="border-hairline grid gap-1.5 border-t pt-2.5">
          <div className="text-muted flex items-center gap-1.5 font-mono text-[10.5px]">
            <Package className="h-3 w-3" />
            <span>{isZh ? "外部依赖与版权说明" : "Dependencies & License"}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {video.dependencies.map((dep) => (
              <Badge key={dep} className="font-mono text-[10.5px]">
                {dep}
              </Badge>
            ))}
            <Badge variant="accent" className="font-mono text-[10.5px]">
              {format === "native" ? "MIT Free Commercial" : "Remotion Compatible"}
            </Badge>
          </div>
        </div>

        {video.references.length > 0 ? (
          <div className="border-hairline grid gap-1.5 border-t pt-2.5">
            <div className="eyebrow-mono">{isZh ? "镜头语言参考" : "VISUAL REFERENCES"}</div>
            <div className="flex flex-wrap gap-1.5">
              {video.references.map((refName) => (
                <Badge key={refName} className="font-mono text-[10.5px]">
                  {refName}
                </Badge>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </aside>
  );
}
