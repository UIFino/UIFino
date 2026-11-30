"use client";

import { useState } from "react";
import { ArrowUpRight, Download, Loader2, Search, Settings, Trash2 } from "lucide-react";
import {
  hexToRelativeLuminance,
  type ResolvedStylePlaygroundPhysics,
  type StyleSpecimenUniverse,
  type UiStyleSpec
} from "@/core/styles";
import { tLoc, type KitchenSinkChrome } from "./style-chrome";

export interface KitchenSinkSectionProps {
  readonly style: UiStyleSpec;
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly universe: StyleSpecimenUniverse;
  readonly chrome: KitchenSinkChrome;
  readonly isZh: boolean;
}

export function SectionBandHeader({
  title,
  meta,
  physics: p,
  chrome: c
}: {
  readonly title: string;
  readonly meta?: string;
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly chrome: KitchenSinkChrome;
}) {
  const { palette } = p;
  return (
    <div
      className="flex flex-wrap items-baseline justify-between gap-2 pb-3"
      style={{
        borderBottom: c.isBrutal
          ? `2px solid ${palette.border}`
          : p.hasTopHeavyRule
            ? `2px solid ${palette.ink}`
            : `1px solid ${palette.border}`
      }}
    >
      <h3
        className="m-0 text-[15px] font-semibold tracking-tight"
        style={{ fontFamily: p.fontDisplayCss }}
      >
        {title}
      </h3>
      {meta ? (
        <span className="font-mono text-[11px]" style={{ color: palette.muted }}>
          {meta}
        </span>
      ) : null}
    </div>
  );
}

export function KitchenSinkFoundationSection({
  style,
  physics: p,
  universe: u,
  chrome: c,
  isZh
}: KitchenSinkSectionProps) {
  const { palette } = p;
  const [simulatingLoad, setSimulatingLoad] = useState(false);

  const handleToggleLoad = () => {
    setSimulatingLoad(true);
    window.setTimeout(() => setSimulatingLoad(false), 1200);
  };

  const swatches = [
    { label: isZh ? "画布底" : "Canvas", hex: palette.canvas, bg: palette.canvas, fg: palette.ink },
    { label: isZh ? "表面层" : "Surface", hex: palette.surface, bg: palette.surface, fg: palette.ink },
    { label: isZh ? "抬升层" : "Elevated", hex: palette.elevated, bg: palette.elevated, fg: palette.ink },
    {
      label: isZh ? "边框线" : "Border",
      hex: palette.border,
      bg: palette.border,
      fg: hexToRelativeLuminance(palette.border) > 0.45 ? "#111111" : "#FFFFFF"
    },
    { label: isZh ? "主操作" : "Action", hex: p.actionBg, bg: p.actionBg, fg: p.actionFg },
    { label: isZh ? "信号色" : "Signal", hex: p.signalBg, bg: p.signalBg, fg: p.signalFg }
  ];

  return (
    <>
      {/* Band 1 · Colors, Surfaces & Typography Scale */}
      <section id="ks-typography" className="grid gap-6">
        <SectionBandHeader
          title={isZh ? "色彩阶梯与字阶排印" : "Color Tokens & Typography Scale"}
          meta={`${style.fonts.display} / ${style.fonts.mono} · ${style.fonts.tracking}`}
          physics={p}
          chrome={c}
        />

        {/* 6-Swatch Open Row */}
        <div className="grid grid-cols-3 gap-3 @2xl:grid-cols-6">
          {swatches.map((sw) => (
            <div key={sw.label} className="grid gap-1.5">
              <div
                className="flex h-12 items-end justify-between px-2.5 pb-1.5 font-mono text-[10px] font-semibold"
                style={{
                  backgroundColor: sw.bg,
                  color: sw.fg,
                  border: `${p.borderWidthPx}px solid ${palette.border}`,
                  borderRadius: `${p.ctrlRadiusPx}px`,
                  boxShadow: c.isBrutal ? p.buttonShadow : "none"
                }}
              >
                <span className="truncate">{sw.hex}</span>
              </div>
              <span className="text-[11.5px] font-medium" style={{ color: palette.muted }}>
                {sw.label}
              </span>
            </div>
          ))}
        </div>

        {/* Unboxed Horizontal Typography Ladder */}
        <div
          className="grid divide-y"
          style={{
            borderTop: `1px solid ${palette.border}`,
            borderBottom: `1px solid ${palette.border}`,
            borderColor: palette.border
          }}
        >
          <div
            className="flex flex-col justify-between gap-2 py-4 @2xl:flex-row @2xl:items-baseline"
            style={{ borderColor: palette.border }}
          >
            <div
              className="text-[26px] leading-[1.15] font-semibold @2xl:text-[32px]"
              style={{ fontFamily: p.fontDisplayCss, letterSpacing: p.letterSpacing }}
            >
              {tLoc(u.displayHeadline, isZh)}
            </div>
            <span className="shrink-0 font-mono text-[11px]" style={{ color: palette.muted }}>
              Display · 32px / 600
            </span>
          </div>

          <div
            className="flex flex-col justify-between gap-3 py-4 @2xl:flex-row @2xl:items-baseline"
            style={{ borderColor: palette.border }}
          >
            <p
              className="m-0 max-w-[64ch] text-[14px] leading-[1.7]"
              style={{ color: palette.muted }}
            >
              {tLoc(u.bodySample, isZh)}
            </p>
            <span className="shrink-0 font-mono text-[11px]" style={{ color: palette.muted }}>
              Body · 14px / 1.7
            </span>
          </div>

          <div
            className="flex flex-col justify-between gap-3 py-4 @2xl:flex-row @2xl:items-center"
            style={{ borderColor: palette.border }}
          >
            <blockquote
              className="m-0 border-l-2 py-1.5 pl-4 text-[13px] leading-[1.6]"
              style={{
                borderColor: c.isBrutal ? palette.border : p.signalBg,
                backgroundColor: c.isBrutal ? c.posterTints[0] : "transparent",
                color: c.isBrutal ? "#111111" : palette.ink,
                paddingRight: c.isBrutal ? "14px" : undefined
              }}
            >
              “{tLoc(u.quoteSample, isZh)}”
            </blockquote>
            <span className="shrink-0 font-mono text-[11px]" style={{ color: palette.muted }}>
              Quote · 13px
            </span>
          </div>

          {/* Inline Tabular KPI Strip */}
          <div
            className="grid grid-cols-3 gap-6 py-4"
            style={{ borderColor: palette.border }}
          >
            {u.kpis.map((kpi) => (
              <div key={kpi.label.en} className="grid gap-0.5">
                <span className="text-[11.5px]" style={{ color: palette.muted }}>
                  {tLoc(kpi.label, isZh)}
                </span>
                <span
                  className="font-mono text-[22px] leading-tight font-semibold tabular-nums @2xl:text-[26px]"
                  style={{ fontFamily: p.fontDisplayCss }}
                >
                  {tLoc(kpi.value, isZh)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2 · Buttons, Sizes & States */}
      <section id="ks-buttons" className="grid gap-6">
        <SectionBandHeader
          title={isZh ? "按钮家族、尺寸与交互态" : "Buttons, Sizes & Interactive States"}
          meta={`${p.ctrlRadiusPx}px · ${p.borderWidthPx}px`}
          physics={p}
          chrome={c}
        />

        <div className="grid gap-5">
          {/* Row 1: Semantic Variants */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 px-4 text-xs font-semibold transition-transform active:translate-y-px"
              style={c.btnPrimary}
            >
              <span>{tLoc(u.primaryCta, isZh)}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              className="inline-flex h-9 cursor-pointer items-center px-4 text-xs font-medium transition-opacity hover:opacity-85"
              style={c.btnSecondary}
            >
              {tLoc(u.secondaryCta, isZh)}
            </button>
            <button
              type="button"
              className="inline-flex h-9 cursor-pointer items-center px-4 text-xs font-medium transition-opacity hover:opacity-80"
              style={c.btnOutline}
            >
              {isZh ? "线框按钮" : "Outline"}
            </button>
            <button
              type="button"
              className="inline-flex h-9 cursor-pointer items-center px-3 text-xs font-medium underline-offset-4 hover:underline"
              style={c.btnGhost}
            >
              {isZh ? "文字按钮" : "Ghost"}
            </button>
            <button
              type="button"
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 px-4 text-xs font-semibold transition-opacity hover:opacity-90"
              style={c.btnDanger}
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>{tLoc(u.dangerCta, isZh)}</span>
            </button>
          </div>

          {/* Row 2: Sizes & Icon Buttons */}
          <div className="flex flex-wrap items-end gap-3">
            <button
              type="button"
              className="inline-flex h-7 cursor-pointer items-center px-3 text-[11px] font-semibold"
              style={c.btnOutline}
            >
              {isZh ? "紧凑 SM" : "Small"}
            </button>
            <button
              type="button"
              className="inline-flex h-9 cursor-pointer items-center px-4 text-xs font-semibold"
              style={c.btnSecondary}
            >
              {isZh ? "常规 MD" : "Medium"}
            </button>
            <button
              type="button"
              className="inline-flex h-11 cursor-pointer items-center px-5 text-[13.5px] font-semibold"
              style={c.btnPrimary}
            >
              {isZh ? "主转化 LG" : "Large"}
            </button>

            <div className="flex items-center gap-2 pl-2">
              {[
                { icon: Search, label: "Search" },
                { icon: Download, label: "Download" },
                { icon: Settings, label: "Settings" }
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center transition-opacity hover:opacity-80"
                  style={c.btnOutline}
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Row 3: Interactive States */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleToggleLoad}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 px-4 text-xs font-semibold"
              style={c.btnPrimary}
            >
              <Loader2 className={`h-3.5 w-3.5 ${simulatingLoad ? "animate-spin" : ""}`} />
              <span>
                {simulatingLoad
                  ? isZh
                    ? "提交处理中…"
                    : "Processing…"
                  : isZh
                    ? "点击测试加载态"
                    : "Click to Test Loading"}
              </span>
            </button>

            <button
              type="button"
              disabled
              className="inline-flex h-9 cursor-not-allowed items-center px-4 text-xs font-medium opacity-45"
              style={c.btnOutline}
            >
              {isZh ? "禁用状态" : "Disabled"}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
