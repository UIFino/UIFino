"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Check, Command, Search } from "lucide-react";
import type { ResolvedStylePlaygroundPhysics, UiStyleSpec } from "@/core/styles";

export interface StyleSpecimenSheetProps {
  readonly style: UiStyleSpec;
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}

function HairlineCrosshair({
  color,
  className
}: {
  readonly color: string;
  readonly className: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 flex h-3 w-3 items-center justify-center select-none ${className}`}
      style={{ color }}
    >
      <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
        <path d="M4.5 0V9M0 4.5H9" stroke="currentColor" strokeWidth="1" />
      </svg>
    </span>
  );
}

export function StyleSpecimenSheet({ style, physics: p, isZh }: StyleSpecimenSheetProps) {
  const { palette } = p;
  const [windowRange, setWindowRange] = useState<"1h" | "24h" | "7d" | "30d">("24h");
  const [autoDeploy, setAutoDeploy] = useState(true);
  const [strictRouting, setStrictRouting] = useState(false);
  const [domainValue, setDomainValue] = useState("edge.kestrel.dev");
  const [selectedTier, setSelectedTier] = useState<"edge" | "dedicated">("edge");

  const isDomainValid = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(domainValue.trim());
  const collapsed = p.isHairlineGrid && p.cardRadiusPx === 0;

  const panelStyle: CSSProperties = collapsed
    ? {
        backgroundColor: p.surfaceAlphaBg
      }
    : {
        backgroundColor: p.surfaceAlphaBg,
        borderColor: palette.border,
        borderStyle: "solid",
        borderWidth: `${p.borderWidthPx}px`,
        borderRadius: `${p.cardRadiusPx}px`,
        boxShadow: p.cardShadow,
        backdropFilter: p.backdropFilter,
        WebkitBackdropFilter: p.backdropFilter
      };

  const primaryBtnStyle: CSSProperties = {
    backgroundColor: p.actionBg,
    color: p.actionFg,
    borderColor: p.borderWidthPx === 2 ? palette.border : p.actionBg,
    borderStyle: "solid",
    borderWidth: `${p.borderWidthPx}px`,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow: p.buttonShadow
  };

  const secondaryBtnStyle: CSSProperties = {
    backgroundColor: p.surfaceAlphaBg,
    color: palette.ink,
    borderColor: palette.border,
    borderStyle: "solid",
    borderWidth: `${p.borderWidthPx}px`,
    borderRadius: `${p.ctrlRadiusPx}px`
  };

  const signalPillStyle: CSSProperties = {
    backgroundColor: p.signalBg,
    color: p.signalFg,
    borderRadius: `${p.badgeRadiusPx}px`,
    border: `1px solid ${p.accentBorder}`
  };

  const neutralPillStyle: CSSProperties = {
    backgroundColor: p.elevatedAlphaBg,
    color: palette.muted,
    border: `1px solid ${palette.border}`,
    borderRadius: `${p.badgeRadiusPx}px`
  };

  const inputStyle: CSSProperties = {
    backgroundColor: p.elevatedAlphaBg,
    color: palette.ink,
    borderColor: palette.border,
    borderStyle: "solid",
    borderWidth: `${p.borderWidthPx}px`,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow: p.inputInsetShadow
  };

  const pops = [
    { code: "hnd1", city: isZh ? "东京 · 边缘计算" : "Tokyo · Edge Core", ms: "11.4ms", share: 88 },
    { code: "fra1", city: isZh ? "法兰克福 · 欧洲网关" : "Frankfurt · EU Hub", ms: "14.2ms", share: 72 },
    { code: "iad1", city: isZh ? "弗吉尼亚 · 北美主干" : "Ashburn · US East", ms: "16.8ms", share: 61 },
    { code: "sin1", city: isZh ? "新加坡 · 亚太中继" : "Singapore · APAC", ms: "19.1ms", share: 48 }
  ];

  const errorColor = p.mode === "dark" ? "#F87171" : "#DC2626";

  return (
    <div className="relative flex min-h-full flex-1 flex-col">
      {/* Frosted Glass Ambient Backdrop */}
      {p.hasAmbientOrbs ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -top-24 -left-16 h-80 w-80 rounded-full opacity-30 blur-3xl"
            style={{ backgroundColor: palette.accent }}
          />
          <div
            className="absolute right-0 bottom-10 h-72 w-72 rounded-full opacity-20 blur-3xl"
            style={{ backgroundColor: p.mode === "dark" ? "#6366F1" : "#38BDF8" }}
          />
        </div>
      ) : null}

      {/* Retro Terminal Subtle Scanlines */}
      {p.hasScanlines ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(34,197,94,0.14) 0px, rgba(34,197,94,0.14) 1px, transparent 1px, transparent 3px)"
          }}
        />
      ) : null}

      <div
        className={
          collapsed
            ? "relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col"
            : "relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-5 p-6 @3xl:p-10"
        }
      >
        {/* Top Swiss Structural Rule */}
        {p.hasTopHeavyRule ? (
          <div className="h-[2px] w-full" style={{ backgroundColor: palette.ink }} />
        ) : null}

        {/* Specimen Header */}
        <header
          className={
            collapsed
              ? "relative flex flex-wrap items-end justify-between gap-4 border-x border-b px-7 py-6 @3xl:px-10"
              : "flex flex-wrap items-end justify-between gap-4 pb-2"
          }
          style={{ borderColor: palette.border }}
        >
          {collapsed ? (
            <>
              <HairlineCrosshair color={palette.muted} className="-bottom-1.5 -left-1.5" />
              <HairlineCrosshair color={palette.muted} className="-right-1.5 -bottom-1.5" />
            </>
          ) : null}

          <div className="grid gap-1.5">
            <div className="flex items-center gap-2 font-mono text-[10.5px] tracking-[0.12em] uppercase">
              <span
                className="inline-block h-1.5 w-1.5"
                style={{
                  backgroundColor: p.signalBg,
                  borderRadius: p.badgeRadiusPx === 999 ? "999px" : "0px"
                }}
              />
              <span style={{ color: palette.muted }}>
                {isZh ? "材质与零件标本墙" : "COMPONENT SPECIMEN SHEET"} · {style.slug}
              </span>
            </div>
            <h2
              className="m-0 text-[24px] leading-[1.15] font-semibold @3xl:text-[28px]"
              style={{ fontFamily: p.fontDisplayCss, letterSpacing: p.letterSpacing }}
            >
              {isZh ? style.nameZh : style.name}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <span className="px-2 py-1" style={neutralPillStyle}>
              {p.mode.toUpperCase()} · {p.cardRadiusPx}px
            </span>
            <span className="px-2 py-1 font-semibold" style={signalPillStyle}>
              {style.fonts.display}
            </span>
          </div>
        </header>

        {/* Main 4-Band Specimen Matrix */}
        <div
          className={
            collapsed
              ? "relative grid flex-1 grid-cols-1 gap-px border-x border-b @3xl:grid-cols-2"
              : "grid flex-1 grid-cols-1 gap-5 @3xl:grid-cols-2"
          }
          style={
            collapsed
              ? { backgroundColor: palette.border, borderColor: palette.border }
              : undefined
          }
        >
          {/* 01 · Typography & Tabular Numerals */}
          <section className="flex flex-col justify-between gap-6 p-6 @3xl:p-8" style={panelStyle}>
            <div className="grid gap-4">
              <div
                className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.1em] uppercase"
                style={{ color: palette.muted }}
              >
                <span>{isZh ? "01 · 字阶排印与节奏" : "01 · TYPOGRAPHY & SCALE"}</span>
                <span>{style.fonts.tracking}</span>
              </div>

              <div className="grid gap-2.5">
                <div
                  className="text-[26px] leading-[1.12] font-semibold @3xl:text-[32px]"
                  style={{ fontFamily: p.fontDisplayCss, letterSpacing: p.letterSpacing }}
                >
                  {isZh ? "克制而精准的界面秩序" : "Calibrated interface architecture."}
                </div>
                <p
                  className="m-0 max-w-[46ch] text-[13.5px] leading-[1.68]"
                  style={{ color: palette.muted }}
                >
                  {isZh
                    ? "字重跨度、行高节奏与等宽数字共同撑起视觉秩序，让高密度数据与留白在同一张画布里自然呼吸。"
                    : "Weight contrast, measured line height, and tabular figures create effortless hierarchy without decorative noise."}
                </p>
              </div>
            </div>

            <div
              className="grid grid-cols-3 gap-4 border-t pt-5"
              style={{ borderColor: palette.border }}
            >
              {[
                { k: "P99 LATENCY", v: "3.8ms" },
                { k: "UPTIME SLA", v: "99.99%" },
                { k: "MONTHLY CAP", v: "$4,820" }
              ].map((stat) => (
                <div key={stat.k} className="grid gap-1">
                  <span
                    className="font-mono text-[9.5px] tracking-[0.08em]"
                    style={{ color: palette.muted }}
                  >
                    {stat.k}
                  </span>
                  <span
                    className="font-mono text-[20px] leading-none font-semibold tabular-nums"
                    style={{ fontFamily: p.fontDisplayCss }}
                  >
                    {stat.v}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* 02 · Interactive Actions, Pills & Refined Controls */}
          <section className="flex flex-col justify-between gap-6 p-6 @3xl:p-8" style={panelStyle}>
            <div className="grid gap-5">
              <div
                className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.1em] uppercase"
                style={{ color: palette.muted }}
              >
                <span>{isZh ? "02 · 按钮层级与微控件" : "02 · ACTIONS & CONTROLS"}</span>
                <span>{p.borderWidthPx}px BORDER</span>
              </div>

              {/* Action Hierarchy */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 px-4 text-xs font-semibold transition-opacity hover:opacity-90"
                  style={primaryBtnStyle}
                >
                  <span>{isZh ? "创建部署" : "Deploy Now"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  className="inline-flex h-9 cursor-pointer items-center px-3.5 text-xs font-medium transition-opacity hover:opacity-80"
                  style={secondaryBtnStyle}
                >
                  {isZh ? "查看日志" : "Inspect Logs"}
                </button>
                <button
                  type="button"
                  disabled
                  className="inline-flex h-9 cursor-not-allowed items-center px-3.5 text-xs font-medium opacity-45"
                  style={secondaryBtnStyle}
                >
                  {isZh ? "已锁定" : "Locked"}
                </button>
              </div>

              {/* Signal vs Neutral Badges */}
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px]">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 font-semibold" style={signalPillStyle}>
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  <span>LIVE · 38 REGIONS</span>
                </span>
                <span className="px-2.5 py-1" style={neutralPillStyle}>
                  TLS 1.3
                </span>
                <span className="px-2.5 py-1" style={neutralPillStyle}>
                  EDGE v4.2
                </span>
              </div>

              {/* Segmented Time Window */}
              <div
                className="inline-flex w-fit p-0.5"
                style={{
                  backgroundColor: p.elevatedAlphaBg,
                  border: `1px solid ${palette.border}`,
                  borderRadius: `${p.ctrlRadiusPx}px`
                }}
              >
                {(["1h", "24h", "7d", "30d"] as const).map((step) => {
                  const active = windowRange === step;
                  return (
                    <button
                      key={step}
                      type="button"
                      onClick={() => setWindowRange(step)}
                      className="h-7 cursor-pointer px-3 font-mono text-[11px] font-medium transition-colors"
                      style={{
                        backgroundColor: active ? p.surfaceAlphaBg : "transparent",
                        color: active ? palette.ink : palette.muted,
                        borderRadius: `${Math.max(0, p.ctrlRadiusPx - 2)}px`,
                        boxShadow: active ? `0 0 0 1px ${palette.border}` : "none"
                      }}
                    >
                      {step}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Refined Architectural Toggle Switches */}
            <div
              className="grid gap-3 border-t pt-4"
              style={{ borderColor: palette.border }}
            >
              {[
                {
                  label: isZh ? "推送后自动生成预览链接" : "Automatic preview URLs on push",
                  on: autoDeploy,
                  toggle: () => setAutoDeploy((v) => !v)
                },
                {
                  label: isZh ? "启用区域就近严格路由" : "Enforce strict regional pinning",
                  on: strictRouting,
                  toggle: () => setStrictRouting((v) => !v)
                }
              ].map((sw) => (
                <button
                  key={sw.label}
                  type="button"
                  role="switch"
                  aria-checked={sw.on}
                  onClick={sw.toggle}
                  className="flex cursor-pointer items-center justify-between gap-3 text-left text-xs"
                >
                  <span style={{ color: sw.on ? palette.ink : palette.muted }}>{sw.label}</span>
                  <span
                    className="relative inline-flex h-5 w-9 shrink-0 items-center px-0.5 transition-colors"
                    style={{
                      backgroundColor: sw.on ? p.actionBg : p.elevatedAlphaBg,
                      border: `1px solid ${sw.on ? p.actionBg : palette.border}`,
                      borderRadius: p.ctrlRadiusPx === 0 ? "0px" : "999px"
                    }}
                  >
                    <span
                      className="block h-3.5 w-3.5 transition-transform"
                      style={{
                        backgroundColor: sw.on ? p.actionFg : palette.muted,
                        borderRadius: p.ctrlRadiusPx === 0 ? "0px" : "999px",
                        transform: sw.on ? "translateX(15px)" : "translateX(0px)"
                      }}
                    />
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* 03 · Inputs, Command Bar & Validation */}
          <section className="flex flex-col justify-between gap-5 p-6 @3xl:p-8" style={panelStyle}>
            <div className="grid gap-4">
              <div
                className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.1em] uppercase"
                style={{ color: palette.muted }}
              >
                <span>{isZh ? "03 · 输入框与校验反馈" : "03 · INPUTS & VALIDATION"}</span>
                <span>INTERACTIVE</span>
              </div>

              {/* Command Search Field */}
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2"
                  style={{ color: palette.muted }}
                />
                <input
                  type="text"
                  readOnly
                  value={isZh ? "搜索节点、环境变量或回滚记录…" : "Jump to region, secret, or release…"}
                  className="h-9 w-full pr-14 pl-9 text-xs outline-none"
                  style={{ ...inputStyle, color: palette.muted }}
                />
                <span
                  className="pointer-events-none absolute top-1/2 right-2 inline-flex -translate-y-1/2 items-center gap-0.5 px-1.5 py-0.5 font-mono text-[10px]"
                  style={neutralPillStyle}
                >
                  <Command className="h-2.5 w-2.5" />K
                </span>
              </div>

              {/* Live Validated Input */}
              <div className="grid gap-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="specimen-domain-input" className="font-medium">
                    {isZh ? "自定义生产域名" : "Production Domain"}
                  </label>
                  <span
                    className="inline-flex items-center gap-1 font-mono text-[10.5px]"
                    style={{ color: isDomainValid ? p.accentText : errorColor }}
                  >
                    {isDomainValid ? <Check className="h-3 w-3" /> : null}
                    {isDomainValid
                      ? isZh
                        ? "DNS 校验通过"
                        : "DNS Verified"
                      : isZh
                        ? "请输入有效域名"
                        : "Invalid hostname"}
                  </span>
                </div>
                <input
                  id="specimen-domain-input"
                  type="text"
                  value={domainValue}
                  onChange={(e) => setDomainValue(e.target.value)}
                  className="h-9 w-full px-3 font-mono text-xs outline-none"
                  style={{
                    ...inputStyle,
                    borderColor: isDomainValid ? palette.border : errorColor
                  }}
                />
              </div>
            </div>

            {/* Selectable Option Cards */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              {[
                {
                  id: "edge" as const,
                  title: isZh ? "边缘无服务" : "Edge Serverless",
                  meta: isZh ? "按毫秒计费" : "Per-ms billing"
                },
                {
                  id: "dedicated" as const,
                  title: isZh ? "独享隔离簇" : "Dedicated Cluster",
                  meta: isZh ? "固定物理节点" : "Isolated nodes"
                }
              ].map((opt) => {
                const active = selectedTier === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedTier(opt.id)}
                    className="grid cursor-pointer gap-1 p-3 text-left transition-colors"
                    style={{
                      backgroundColor: active ? p.elevatedAlphaBg : "transparent",
                      border: `${p.borderWidthPx}px solid ${active ? palette.ink : palette.border}`,
                      borderRadius: `${p.ctrlRadiusPx}px`
                    }}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span>{opt.title}</span>
                      <span
                        className="h-2 w-2"
                        style={{
                          backgroundColor: active ? p.signalBg : "transparent",
                          border: `1px solid ${active ? p.accentBorder : palette.border}`,
                          borderRadius: p.ctrlRadiusPx === 0 ? "0px" : "999px"
                        }}
                      />
                    </div>
                    <span className="font-mono text-[10.5px]" style={{ color: palette.muted }}>
                      {opt.meta}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 04 · Surface Elevation Ladder & Precision Data List */}
          <section className="flex flex-col justify-between gap-5 p-6 @3xl:p-8" style={panelStyle}>
            <div className="grid gap-4">
              <div
                className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.1em] uppercase"
                style={{ color: palette.muted }}
              >
                <span>{isZh ? "04 · 表面层级与数据密度" : "04 · SURFACES & DATA RHYTHM"}</span>
                <span>TABULAR-NUMS</span>
              </div>

              {/* 3-Layer Surface Contrast Strip */}
              <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
                {[
                  { label: "CANVAS", bg: palette.canvas, hex: palette.canvas },
                  { label: "SURFACE", bg: palette.surface, hex: palette.surface },
                  { label: "ELEVATED", bg: palette.elevated, hex: palette.elevated }
                ].map((tier) => (
                  <div
                    key={tier.label}
                    className="grid gap-1 p-2.5"
                    style={{
                      backgroundColor: tier.bg,
                      border: `1px solid ${palette.border}`,
                      borderRadius: `${p.ctrlRadiusPx}px`
                    }}
                  >
                    <span style={{ color: palette.muted }}>{tier.label}</span>
                    <span className="font-semibold" style={{ color: palette.ink }}>
                      {tier.hex}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean Precision Horizontal Meter List */}
            <div className="grid gap-3 border-t pt-4" style={{ borderColor: palette.border }}>
              {pops.map((row, idx) => (
                <div key={row.code} className="grid gap-1.5">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="font-mono text-[10.5px] font-semibold uppercase"
                        style={{ color: palette.muted }}
                      >
                        {row.code}
                      </span>
                      <span className="truncate font-medium">{row.city}</span>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] font-semibold tabular-nums">
                      {row.ms}
                    </span>
                  </div>
                  <div
                    className="h-[3px] w-full overflow-hidden"
                    style={{ backgroundColor: p.elevatedAlphaBg }}
                  >
                    <div
                      className="h-full"
                      style={{
                        width: `${row.share}%`,
                        backgroundColor: idx === 0 ? p.signalBg : palette.ink,
                        opacity: idx === 0 ? 1 : 0.35
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
