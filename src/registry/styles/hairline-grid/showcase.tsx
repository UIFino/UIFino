"use client";

import { useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Check, Copy, Crosshair, RefreshCw, Terminal } from "lucide-react";
import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";
import {
  CAVITY_SPECS,
  FIELD_BASELINES,
  PARTNER_INSTITUTES,
  SCHEMATIC_MODULES,
  TOLERANCE_SPECS
} from "./data";
import {
  CadIsometricFigure,
  CrosshairMark,
  HatchDividerBand,
  InterferogramViewportSvg,
  PartnerEmblem
} from "./schematics";

export function HairlineGridShowcase({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";

  const [beamBand, setBeamBand] = useState<"1550nm" | "532nm">("1550nm");
  const [siteCode, setSiteCode] = useState<string>("BSL-01");
  const [modeView, setModeView] = useState<"phase" | "spectral">("phase");
  const [stationIdx, setStationIdx] = useState<number>(5);
  const [pulseSeq, setPulseSeq] = useState<number>(0);
  const [copiedCli, setCopiedCli] = useState<boolean>(false);
  const [trialBooked, setTrialBooked] = useState<boolean>(false);
  const specSectionRef = useRef<HTMLElement | null>(null);

  const activeSite =
    FIELD_BASELINES.find((b) => b.code === siteCode) ?? FIELD_BASELINES[0]!;
  const activeStation =
    activeSite.stations[stationIdx] ?? activeSite.stations[0]!;

  const microDrift =
    pulseSeq === 0 ? 0 : Number((((pulseSeq * 5) % 7) * 0.02 - 0.06).toFixed(2));
  const liveDelta = Number((activeStation.deltaUm + microDrift).toFixed(2));
  const liveSnr = Number((activeStation.snrDb + microDrift * 1.5).toFixed(1));

  const hatchColor = isDark ? "rgba(255, 255, 255, 0.07)" : "rgba(9, 9, 11, 0.065)";
  const blueprintGridLine = isDark ? "rgba(255, 255, 255, 0.042)" : "rgba(9, 9, 11, 0.045)";
  const crosshairColor = isDark ? "#5E6577" : "#9CA3AF";
  const topSpecularShadow = isDark
    ? "inset 0 1px 0 rgba(255, 255, 255, 0.045)"
    : "inset 0 1px 0 rgba(255, 255, 255, 0.85)";

  const primaryCtaStyle: CSSProperties = {
    backgroundColor: p.actionBg,
    color: p.actionFg,
    borderRadius: `${p.ctrlRadiusPx}px`,
    border: `${p.borderWidthPx}px solid ${p.actionBg}`
  };

  const secondaryCtrlStyle: CSSProperties = {
    backgroundColor: palette.surface,
    color: palette.ink,
    borderRadius: `${p.ctrlRadiusPx}px`,
    border: `${p.borderWidthPx}px solid ${palette.border}`,
    boxShadow: topSpecularShadow
  };

  const signalBadgeStyle: CSSProperties = {
    backgroundColor: p.signalBg,
    color: p.signalFg,
    borderRadius: `${p.badgeRadiusPx}px`,
    border: `1px solid ${p.accentBorder}`
  };

  const handleCopyCli = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(activeSite.cliCmd);
    }
    setCopiedCli(true);
    window.setTimeout(() => setCopiedCli(false), 1800);
  };

  const heroImageSrc = isDark
    ? "/styles/hairline-grid/hero-optic-dark.png"
    : "/styles/hairline-grid/hero-optic-light.png";

  return (
    <div
      className="flex min-h-full w-full shrink-0 flex-1 flex-col px-1.5 @3xl:px-4 @5xl:px-8"
      style={{ backgroundColor: palette.canvas, color: palette.ink }}
    >
      {/* Architectural Blueprint Wrapper with Flanking 45° Hatched Gutter Rails */}
      <div className="mx-auto flex w-full max-w-[1260px] flex-1 items-stretch">
        {/* Left 45° Engineering Gutter Rail */}
        <div
          aria-hidden="true"
          className="hidden w-3 shrink-0 border-l @md:block @4xl:w-6"
          style={{
            borderColor: palette.border,
            backgroundImage: `repeating-linear-gradient(-45deg, ${hatchColor} 0px, ${hatchColor} 1px, transparent 1px, transparent 7px)`
          }}
        />

        {/* Center Collapsed 1px Structural Frame */}
        <div
          className="relative flex min-w-0 flex-1 flex-col border-x"
          style={{ borderColor: palette.border, backgroundColor: palette.surface }}
        >
          {/* 01 · Coordinate Top Navigation Bar */}
          <header
            className="flex h-[52px] items-center justify-between gap-4 border-b px-5 @3xl:px-8"
            style={{ borderColor: palette.border, backgroundColor: palette.surface }}
          >
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="relative flex h-4 w-4 items-center justify-center border"
                  style={{
                    borderColor: palette.ink,
                    borderRadius: `${Math.min(4, p.ctrlRadiusPx)}px`
                  }}
                >
                  <span
                    className="h-1.5 w-1.5"
                    style={{
                      backgroundColor: p.signalBg,
                      border: `1px solid ${p.accentBorder}`
                    }}
                  />
                </span>
                <span className="font-mono text-[12px] font-semibold tracking-[0.18em]">
                  VERNIER
                </span>
                <span
                  className="hidden border-l pl-2.5 font-mono text-[10px] tracking-[0.1em] @xl:inline"
                  style={{ borderColor: palette.border, color: palette.muted }}
                >
                  ZÜRICH · M4
                </span>
              </div>

              <nav
                className="hidden items-center gap-5 text-[12px] @2xl:flex"
                style={{ color: palette.muted }}
              >
                <span>{isZh ? "产品系列" : "Products"}</span>
                <span>{isZh ? "工程案例" : "Case Studies"}</span>
                <span>{isZh ? "技术文档" : "Docs"}</span>
                <span>{isZh ? "服务支持" : "Support"}</span>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <span
                className="hidden font-mono text-[10.5px] tabular-nums @xl:inline"
                style={{ color: palette.muted }}
              >
                {beamBand === "1550nm" ? "λ 1550.12nm" : "λ 532.08nm"}
              </span>
              <button
                type="button"
                onClick={() => setTrialBooked((v) => !v)}
                className="inline-flex h-8 cursor-pointer items-center gap-1.5 px-3.5 text-[12px] font-medium transition-opacity hover:opacity-90"
                style={primaryCtaStyle}
              >
                {trialBooked ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>{isZh ? "已预约排期 #ZRH-12" : "Slot #ZRH-12 Reserved"}</span>
                  </>
                ) : (
                  <>
                    <span>{isZh ? "预约样机实测" : "Book Field Trial"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>
          </header>

          {trialBooked ? (
            <div
              className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-2 font-mono text-[11px] @3xl:px-8"
              style={{
                borderColor: palette.border,
                backgroundColor: palette.elevated,
                color: palette.ink
              }}
            >
              <span className="flex items-center gap-2">
                <span
                  className="inline-block h-1.5 w-1.5"
                  style={{ backgroundColor: p.signalBg }}
                />
                <span>
                  {isZh
                    ? `苏黎世光学实验室已预留 VNR-M4 工程样机（适配工点：${activeSite.code}）`
                    : `Zurich Lab reserved VNR-M4 evaluation unit for baseline ${activeSite.code}`}
                </span>
              </span>
              <button
                type="button"
                onClick={() => setTrialBooked(false)}
                className="cursor-pointer underline opacity-75 hover:opacity-100"
              >
                {isZh ? "收起回执" : "Dismiss"}
              </button>
            </div>
          ) : null}

          {/* 02 · Monumental Asymmetric Optical Hardware Hero */}
          <section
            className="relative grid grid-cols-1 gap-px @3xl:grid-cols-[1.08fr_0.92fr]"
            style={{ backgroundColor: palette.border }}
          >
            {/* Left Cell: Blueprint Typography + CLI Calibration Anchor */}
            <div
              className="relative flex flex-col justify-between gap-7 overflow-hidden p-6 @2xl:p-8 @4xl:p-11"
              style={{
                backgroundColor: palette.canvas,
                boxShadow: topSpecularShadow
              }}
            >
              {/* Radial-Masked 28px Blueprint Hairline Sub-Grid + Subtle Top Ambient Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage: `linear-gradient(to right, ${blueprintGridLine} 1px, transparent 1px), linear-gradient(to bottom, ${blueprintGridLine} 1px, transparent 1px)`,
                  backgroundSize: "28px 28px",
                  maskImage:
                    "radial-gradient(ellipse 78% 74% at 24% 28%, black 18%, transparent 96%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 78% 74% at 24% 28%, black 18%, transparent 96%)"
                }}
              />
              {isDark ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-40"
                  style={{
                    background:
                      "radial-gradient(ellipse 65% 90% at 26% 0%, rgba(212, 255, 51, 0.055), transparent 80%)"
                  }}
                />
              ) : null}

              <div className="relative z-10 grid gap-5">
                {/* Coordinate Eyebrow */}
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px]">
                  <span
                    className="inline-flex items-center px-1.5 py-0.5 text-[9.5px] font-bold tracking-[0.08em]"
                    style={signalBadgeStyle}
                  >
                    VNR-M4
                  </span>
                  <span className="tracking-[0.1em] uppercase" style={{ color: palette.muted }}>
                    {isZh
                      ? "双频相干激光干涉测绘系统"
                      : "HETERODYNE COHERENT LIDAR METROLOGY"}
                  </span>
                </div>

                {/* Linear-Inspired Dual-Tone Display Headline */}
                <h1
                  className={`m-0 text-[26px] leading-[1.18] @2xl:text-[31px] @4xl:text-[37px] ${
                    isZh ? "font-medium" : "font-semibold"
                  }`}
                  style={{
                    fontFamily: p.fontDisplayCss,
                    letterSpacing: isZh ? "-0.025em" : "-0.035em"
                  }}
                >
                  {isZh ? (
                    <>
                      <span className="block">以亚微米相干光尺，</span>
                      <span className="block">丈量每一寸空间形变。</span>
                      <span
                        className="mt-2 block text-[19px] leading-[1.38] @2xl:text-[21px] @4xl:text-[24px]"
                        style={{ color: palette.muted }}
                      >
                        面向粒子隧道、跨海钢塔与光刻基座的
                        <span className="inline-block">零漂移激光基准。</span>
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="block">Sub-micron laser optics</span>
                      <span className="block">for structural metrology.</span>
                      <span
                        className="mt-2 block text-[18px] leading-[1.36] font-normal @2xl:text-[20px] @4xl:text-[23px]"
                        style={{ color: palette.muted }}
                      >
                        Zero-drift heterodyne LiDAR built for tunnels, pylons, and EUV slabs.
                      </span>
                    </>
                  )}
                </h1>

                {/* Primary CTA + Copyable Calibration CLI */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      specSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
                    }
                    className="inline-flex h-10 cursor-pointer items-center gap-2 px-4.5 text-[12.5px] font-medium transition-opacity hover:opacity-90"
                    style={primaryCtaStyle}
                  >
                    <span>{isZh ? "查阅光学检定手册" : "Optical Spec Sheet"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyCli}
                    className="inline-flex h-10 max-w-full cursor-pointer items-center gap-2.5 px-3 font-mono text-[11.5px] transition-colors"
                    style={secondaryCtrlStyle}
                  >
                    <Terminal className="h-3.5 w-3.5 shrink-0" style={{ color: palette.muted }} />
                    <span className="truncate">{activeSite.cliCmd}</span>
                    <span
                      className="inline-flex shrink-0 items-center border-l pl-2"
                      style={{
                        borderColor: palette.border,
                        color: copiedCli ? p.accentText : palette.muted
                      }}
                    >
                      {copiedCli ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                </div>
              </div>

              {/* Bottom Hero Micro-Coordinate Seam */}
              <div
                className="relative z-10 grid grid-cols-3 gap-3 border-t pt-4 font-mono text-[10px] tabular-nums"
                style={{ borderColor: palette.border }}
              >
                <div>
                  <div style={{ color: palette.muted }}>WAVELENGTH</div>
                  <div className="mt-0.5 font-semibold">
                    {beamBand === "1550nm" ? "1550.12 nm" : "532.08 nm"}
                  </div>
                </div>
                <div>
                  <div style={{ color: palette.muted }}>CHASSIS</div>
                  <div className="mt-0.5 font-semibold">INVAR-36 / IP67</div>
                </div>
                <div>
                  <div style={{ color: palette.muted }}>CERTIFICATION</div>
                  <div className="mt-0.5 font-semibold">ISO 17123-4</div>
                </div>
              </div>
            </div>

            {/* Right Cell: Bespoke Studio Hardware Optical Stage */}
            <div
              className="relative flex min-h-[304px] flex-col justify-between overflow-hidden p-4 @3xl:min-h-[352px] @4xl:p-6"
              style={{
                backgroundColor: isDark ? palette.canvas : "#FFFFFF",
                boxShadow: topSpecularShadow
              }}
            >
              {/* Continuous Radial Blueprint Grid Behind Optical Head */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage: `linear-gradient(to right, ${blueprintGridLine} 1px, transparent 1px), linear-gradient(to bottom, ${blueprintGridLine} 1px, transparent 1px)`,
                  backgroundSize: "28px 28px",
                  maskImage:
                    "radial-gradient(ellipse 74% 74% at 50% 50%, black 15%, transparent 92%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 74% 74% at 50% 50%, black 15%, transparent 92%)"
                }}
              />
              {isDark ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 50%, rgba(212, 255, 51, 0.05) 0%, transparent 62%)"
                  }}
                />
              ) : null}

              <CrosshairMark color={crosshairColor} className="top-3 left-3" />
              <CrosshairMark color={crosshairColor} className="top-3 right-3" />
              <CrosshairMark color={crosshairColor} className="bottom-3 left-3" />
              <CrosshairMark color={crosshairColor} className="right-3 bottom-3" />

              {/* Top HUD Optical Status */}
              <div className="relative z-20 flex items-center justify-between gap-2 px-2 font-mono text-[9.5px]">
                <span style={{ color: palette.muted }}>Ø 54MM · INVAR</span>
                <span className="flex items-center gap-1.5 tabular-nums">
                  <span
                    className="inline-block h-1.5 w-1.5"
                    style={{
                      backgroundColor: p.signalBg,
                      border: `1px solid ${p.accentBorder}`
                    }}
                  />
                  <span style={{ color: palette.ink }}>
                    {beamBand === "1550nm" ? "Δφ 0.0003 rad" : "±0.02 mm"}
                  </span>
                </span>
              </div>

              {/* Seamless Studio Hardware Photograph + Architectural Azimuth Reticle */}
              <div className="relative my-auto flex items-center justify-center py-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroImageSrc}
                  alt={isZh ? "VERNIER M4 激光干涉测绘头" : "VERNIER M4 Laser Interferometer Head"}
                  className="relative z-10 max-h-[244px] w-auto object-contain select-none @4xl:max-h-[278px]"
                  style={
                    isDark
                      ? {
                          mixBlendMode: "lighten",
                          maskImage:
                            "radial-gradient(ellipse 86% 88% at 50% 50%, black 66%, transparent 98%)",
                          WebkitMaskImage:
                            "radial-gradient(ellipse 86% 88% at 50% 50%, black 66%, transparent 98%)"
                        }
                      : {
                          mixBlendMode: "multiply",
                          filter: "brightness(1.035) contrast(1.03)"
                        }
                  }
                />

                {/* Subtle 1px SVG Vernier Reticle Ring */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 260"
                  className="pointer-events-none absolute inset-0 z-20 m-auto h-[226px] w-[226px] opacity-30 @4xl:h-[256px] @4xl:w-[256px]"
                >
                  <circle
                    cx="130"
                    cy="130"
                    r="112"
                    fill="none"
                    stroke={isDark ? "#F4F5F7" : "#09090B"}
                    strokeWidth="0.75"
                    strokeDasharray="3 4"
                  />
                  <path
                    d="M130 8V22M130 238V252M8 130H22M238 130H252"
                    stroke={isDark ? p.signalBg : palette.ink}
                    strokeWidth="1"
                  />
                </svg>
              </div>

              {/* Interactive Optical Beam Band Switcher */}
              <div className="relative z-20 flex items-center justify-between gap-2 px-2 font-mono text-[9.5px]">
                <span style={{ color: palette.muted }}>APERTURE Ø 54MM</span>
                <div
                  className="inline-flex p-0.5"
                  style={{
                    backgroundColor: palette.elevated,
                    border: `1px solid ${palette.border}`,
                    borderRadius: `${p.ctrlRadiusPx}px`
                  }}
                >
                  {(
                    [
                      { id: "1550nm", zh: "1550nm 主干光", en: "1550nm Main" },
                      { id: "532nm", zh: "532nm 准直光", en: "532nm Pilot" }
                    ] as const
                  ).map((b) => {
                    const active = beamBand === b.id;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBeamBand(b.id)}
                        className="cursor-pointer px-2 py-0.5 text-[9.5px] font-medium transition-colors"
                        style={{
                          backgroundColor: active ? palette.surface : "transparent",
                          color: active ? palette.ink : palette.muted,
                          borderRadius: `${Math.max(0, p.ctrlRadiusPx - 2)}px`,
                          boxShadow: active ? `0 0 0 1px ${palette.border}` : "none"
                        }}
                      >
                        {isZh ? b.zh : b.en}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Architectural Diagonal Hatch Band */}
          <HatchDividerBand
            borderColor={palette.border}
            hatchColor={hatchColor}
            crosshairColor={crosshairColor}
          />

          {/* 03 · PlanetScale / Exa Inspired 6-Cell Monochrome Institution Grid */}
          <section
            className="grid grid-cols-2 gap-px border-b @xl:grid-cols-3 @4xl:grid-cols-6"
            style={{ backgroundColor: palette.border, borderColor: palette.border }}
          >
            {PARTNER_INSTITUTES.map((inst) => (
              <div
                key={inst.id}
                className="flex items-center gap-2.5 px-3.5 py-3"
                style={{ backgroundColor: palette.surface }}
              >
                <PartnerEmblem kind={inst.emblem} color={palette.ink} />
                <div className="min-w-0">
                  <div className="truncate font-mono text-[11px] font-semibold tracking-[0.05em]">
                    {inst.name}
                  </div>
                  <div
                    className="truncate font-mono text-[9px] tracking-[0.03em]"
                    style={{ color: palette.muted }}
                  >
                    {isZh ? inst.deptZh : inst.deptEn}
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* 04 · 4-Column Monumental Optical Tolerance Matrix */}
          <section
            className="grid grid-cols-2 gap-px @2xl:grid-cols-4"
            style={{ backgroundColor: palette.border }}
          >
            {TOLERANCE_SPECS.map((spec, idx) => (
              <div
                key={spec.code}
                className="flex flex-col justify-between gap-2 p-5 @3xl:p-6"
                style={{
                  backgroundColor: palette.surface,
                  boxShadow: topSpecularShadow
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-baseline gap-1 font-mono text-[26px] leading-none font-semibold tabular-nums @3xl:text-[32px]"
                    style={{ fontFamily: p.fontDisplayCss, letterSpacing: "-0.035em" }}
                  >
                    <span>{spec.value}</span>
                    <span className="text-[13px] font-normal" style={{ color: palette.muted }}>
                      {spec.unitNote}
                    </span>
                  </div>
                  {idx === 0 ? (
                    <span
                      className="inline-block h-1.5 w-1.5 shrink-0"
                      style={{
                        backgroundColor: p.signalBg,
                        border: `1px solid ${p.accentBorder}`
                      }}
                    />
                  ) : null}
                </div>

                <div className="grid gap-0.5 pt-1">
                  <div className="text-[12.5px] font-medium">
                    {isZh ? spec.labelZh : spec.labelEn}
                  </div>
                  <div className="font-mono text-[10px]" style={{ color: palette.muted }}>
                    {isZh ? spec.detailZh : spec.detailEn}
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Architectural Diagonal Hatch Band */}
          <HatchDividerBand
            borderColor={palette.border}
            hatchColor={hatchColor}
            crosshairColor={crosshairColor}
          />

          {/* 05 · Multi-Depth Interactive Interferometry Workbench */}
          <section
            className="grid grid-cols-1 gap-px @3xl:grid-cols-[0.82fr_1.18fr]"
            style={{ backgroundColor: palette.border }}
          >
            {/* Left Column: Field Baseline Selector & Atmospheric Compensation */}
            <div
              className="flex flex-col justify-between gap-6 p-5 @3xl:p-7"
              style={{ backgroundColor: palette.surface }}
            >
              <div className="grid gap-4">
                <h2
                  className={`m-0 text-[18px] ${isZh ? "font-medium" : "font-semibold"}`}
                  style={{ fontFamily: p.fontDisplayCss, letterSpacing: "-0.02em" }}
                >
                  {isZh ? "现场长基线激光剖面" : "Field Baseline Interferometry"}
                </h2>

                {/* 3 Interactive Engineering Field Baselines */}
                <div className="grid gap-1.5">
                  {FIELD_BASELINES.map((site) => {
                    const active = site.code === activeSite.code;
                    return (
                      <button
                        key={site.code}
                        type="button"
                        onClick={() => {
                          setSiteCode(site.code);
                          setStationIdx(5);
                        }}
                        className="relative grid cursor-pointer gap-1.5 p-3.5 text-left transition-colors"
                        style={{
                          backgroundColor: active ? palette.elevated : palette.canvas,
                          border: `1px solid ${active ? palette.border : p.subtleBorder}`,
                          borderRadius: `${p.ctrlRadiusPx}px`,
                          boxShadow: active ? topSpecularShadow : "none"
                        }}
                      >
                        {active ? (
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-0 left-0 w-[2px]"
                            style={{ backgroundColor: isDark ? p.signalBg : palette.ink }}
                          />
                        ) : null}

                        <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] tabular-nums">
                          <span className="font-semibold">{site.code}</span>
                          <span
                            className="px-1.5 py-0.5 text-[9.5px] font-semibold"
                            style={
                              active
                                ? signalBadgeStyle
                                : { color: palette.muted, backgroundColor: "transparent" }
                            }
                          >
                            {site.peakDelta}
                          </span>
                        </div>

                        <div className="text-[13px] font-medium">
                          {isZh ? site.nameZh : site.nameEn}
                        </div>

                        <div
                          className="flex items-center justify-between gap-2 font-mono text-[10px]"
                          style={{ color: palette.muted }}
                        >
                          <span className="truncate">{isZh ? site.locZh : site.locEn}</span>
                          <span className="shrink-0 tabular-nums">L={site.spanMeters}m</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Atmospheric Refractive Compensation Strip */}
              <div
                className="grid grid-cols-3 gap-2 border-t pt-3.5 font-mono text-[10px] tabular-nums"
                style={{ borderColor: palette.border }}
              >
                <div>
                  <span style={{ color: palette.muted }}>AIR TEMP</span>
                  <div className="mt-0.5 font-semibold">{activeSite.tempC.toFixed(1)}°C</div>
                </div>
                <div>
                  <span style={{ color: palette.muted }}>BARO</span>
                  <div className="mt-0.5 font-semibold">{activeSite.pressureHpa} hPa</div>
                </div>
                <div>
                  <span style={{ color: palette.muted }}>GROUP n</span>
                  <div className="mt-0.5 font-semibold">{activeSite.refractiveIndex}</div>
                </div>
              </div>
            </div>

            {/* Right Column: Sunken Optical Interferogram & Station Cursor */}
            <div
              className="flex flex-col justify-between gap-4 p-5 @3xl:p-7"
              style={{ backgroundColor: palette.canvas }}
            >
              {/* Top Instrument Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div
                  className="inline-flex p-0.5"
                  style={{
                    backgroundColor: palette.surface,
                    border: `1px solid ${palette.border}`,
                    borderRadius: `${p.ctrlRadiusPx}px`
                  }}
                >
                  {(
                    [
                      { id: "phase", zh: "相位干涉剖面", en: "Phase Profile" },
                      { id: "spectral", zh: "频谱噪声包络", en: "Spectral Floor" }
                    ] as const
                  ).map((tab) => {
                    const active = modeView === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setModeView(tab.id)}
                        className="h-7 cursor-pointer px-2.5 font-mono text-[10.5px] font-medium transition-colors"
                        style={{
                          backgroundColor: active ? palette.elevated : "transparent",
                          color: active ? palette.ink : palette.muted,
                          borderRadius: `${Math.max(0, p.ctrlRadiusPx - 2)}px`
                        }}
                      >
                        {isZh ? tab.zh : tab.en}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setPulseSeq((n) => n + 1)}
                  className="inline-flex h-7 cursor-pointer items-center gap-1.5 px-2.5 font-mono text-[10.5px] font-medium transition-opacity hover:opacity-85"
                  style={secondaryCtrlStyle}
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>{isZh ? "单次激光采样" : "Pulse Sample"}</span>
                </button>
              </div>

              {/* Layered Precision Interferogram Oscilloscope Frame */}
              <div
                className="relative overflow-hidden border p-3"
                style={{
                  backgroundColor: palette.surface,
                  borderColor: palette.border,
                  borderRadius: `${p.cardRadiusPx}px`,
                  boxShadow: topSpecularShadow
                }}
              >
                <div
                  className="mb-1 flex items-center justify-between border-b pb-2 font-mono text-[9.5px]"
                  style={{ borderColor: p.subtleBorder, color: palette.muted }}
                >
                  <span className="flex items-center gap-1.5">
                    <Crosshair className="h-3 w-3" style={{ color: palette.ink }} />
                    <span>
                      {isZh
                        ? "点击 S01–S08 测站切换游标读数"
                        : "CLICK STATION PILLARS S01–S08 TO INSPECT"}
                    </span>
                  </span>
                  <span className="tabular-nums">ISO CORRIDOR ±2.0μm</span>
                </div>

                <InterferogramViewportSvg
                  modeView={modeView}
                  phasePath={activeSite.phasePath}
                  phaseArea={activeSite.phaseArea}
                  spectralPath={activeSite.spectralPath}
                  spectralArea={activeSite.spectralArea}
                  stations={activeSite.stations}
                  activeStationIdx={stationIdx}
                  liveDeltaUm={liveDelta}
                  onSelectStation={setStationIdx}
                  isDark={isDark}
                  inkColor={palette.ink}
                  mutedColor={palette.muted}
                  borderColor={palette.border}
                  signalColor={p.signalBg}
                  surfaceColor={palette.surface}
                />
              </div>

              {/* 4-Cell Digital Micrometer Readout Strip */}
              <div
                className="grid grid-cols-2 gap-px overflow-hidden border @2xl:grid-cols-4"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.border,
                  borderRadius: `${p.cardRadiusPx}px`
                }}
              >
                {[
                  {
                    k: isZh ? "当前测站" : "STATION",
                    v: `${activeSite.code} · ${activeStation.id}`
                  },
                  {
                    k: isZh ? "轴向形变 ΔZ" : "DISPLACEMENT",
                    v: `${liveDelta > 0 ? `+${liveDelta.toFixed(2)}` : liveDelta.toFixed(2)} μm`,
                    highlight: true
                  },
                  {
                    k: isZh ? "外差信噪比" : "HETERODYNE SNR",
                    v: `${liveSnr.toFixed(1)} dB`
                  },
                  {
                    k: isZh ? "相干锁定度" : "COHERENCE",
                    v: activeStation.coherence
                  }
                ].map((cell) => (
                  <div
                    key={cell.k}
                    className="grid gap-0.5 px-3 py-2.5 font-mono"
                    style={{ backgroundColor: palette.surface }}
                  >
                    <span className="text-[9px]" style={{ color: palette.muted }}>
                      {cell.k}
                    </span>
                    <span
                      className="text-[12.5px] font-semibold tabular-nums"
                      style={{
                        color: cell.highlight && isDark ? p.signalBg : palette.ink
                      }}
                    >
                      {cell.v}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Architectural Diagonal Hatch Band */}
          <HatchDividerBand
            borderColor={palette.border}
            hatchColor={hatchColor}
            crosshairColor={crosshairColor}
          />

          {/* 06 · Optical Cavity Macro Cutaway + Linear-Style Dual-Tone Spec Sheet */}
          <section
            ref={specSectionRef}
            className="grid grid-cols-1 gap-px border-b @3xl:grid-cols-[1.04fr_0.96fr]"
            style={{ backgroundColor: palette.border, borderColor: palette.border }}
          >
            {/* Left Cell: Linear-Style Dual-Tone Statement & Collapsed Material Table */}
            <div
              className="flex flex-col justify-between gap-6 p-6 @3xl:p-8"
              style={{ backgroundColor: palette.surface }}
            >
              <h2
                className={`m-0 text-[21px] leading-[1.26] @3xl:text-[25px] ${
                  isZh ? "font-medium" : "font-semibold"
                }`}
                style={{ fontFamily: p.fontDisplayCss, letterSpacing: "-0.025em" }}
              >
                {isZh ? (
                  <>
                    <span>无胶分子键合镜腔，彻底终结机械热漂移。</span>{" "}
                    <span style={{ color: palette.muted }}>
                      整块殷钢五轴同心铣削，正交分光棱镜与压电反射镜共享同一零膨胀基准面。
                    </span>
                  </>
                ) : (
                  <>
                    <span>Optical-contact bonded cavity.</span>{" "}
                    <span style={{ color: palette.muted }}>
                      Milled from a single block of Invar-36 so fused-silica prisms hold sub-micron alignment across field thermal swings.
                    </span>
                  </>
                )}
              </h2>

              {/* 4-Row Collapsed 1px Material Ledger */}
              <div
                className="grid gap-px overflow-hidden border"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.border,
                  borderRadius: `${p.cardRadiusPx}px`
                }}
              >
                {CAVITY_SPECS.map((row) => (
                  <div
                    key={row.code}
                    className="grid grid-cols-1 gap-1 px-3.5 py-2.5 @xl:grid-cols-[136px_minmax(0,1fr)] @xl:items-baseline @xl:gap-3"
                    style={{ backgroundColor: palette.canvas }}
                  >
                    <span
                      className="font-mono text-[10.5px] font-medium"
                      style={{ color: palette.muted }}
                    >
                      {isZh ? row.keyZh : row.keyEn}
                    </span>
                    <span className="text-[12px] font-medium">
                      {isZh ? row.valZh : row.valEn}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Cell: Recessed Dark Gunmetal Optical Cavity Macro Viewport */}
            <div
              className="relative flex flex-col justify-between overflow-hidden p-4 @3xl:p-6"
              style={{ backgroundColor: "#050608", color: "#F4F5F7" }}
            >
              <div className="relative z-20 flex items-center justify-between font-mono text-[9.5px] tracking-[0.06em] text-[#8B92A2]">
                <span>{isZh ? "殷钢密封内腔实拍" : "INVAR CAVITY"}</span>
                <span className="text-[#D4FF33]">90.000° SPLIT</span>
              </div>

              <div className="relative my-3 flex items-center justify-center overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/styles/hairline-grid/detail-prism-chamber.png"
                  alt={isZh ? "正交激光分光镜腔微距剖面" : "Orthogonal Beam-Splitter Optical Cavity"}
                  className="max-h-[250px] w-full object-contain select-none"
                  style={{
                    maskImage:
                      "radial-gradient(ellipse 90% 88% at 50% 50%, black 68%, transparent 100%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse 90% 88% at 50% 50%, black 68%, transparent 100%)"
                  }}
                />
              </div>

              <div className="relative z-20 flex items-center justify-between border-t border-[#232730] pt-2.5 font-mono text-[9.5px] text-[#8B92A2] tabular-nums">
                <span>SiO₂ λ/20</span>
                <span>FLATNESS ≤ 25 nm</span>
              </div>
            </div>
          </section>

          {/* 07 · Linear-Inspired 3-Column 1px Isometric CAD Schematics */}
          <section
            className="grid grid-cols-1 gap-px @2xl:grid-cols-3"
            style={{ backgroundColor: palette.border }}
          >
            {SCHEMATIC_MODULES.map((mod) => (
              <div
                key={mod.fig}
                className="flex flex-col justify-between gap-5 p-6 @3xl:p-7"
                style={{
                  backgroundColor: palette.surface,
                  boxShadow: topSpecularShadow
                }}
              >
                {/* Precision 1px Isometric Vector Schematic */}
                <div
                  className="overflow-hidden border px-2 py-2"
                  style={{
                    borderColor: p.subtleBorder,
                    backgroundColor: palette.canvas,
                    borderRadius: `${p.cardRadiusPx}px`
                  }}
                >
                  <CadIsometricFigure
                    kind={mod.kind}
                    isDark={isDark}
                    inkColor={palette.ink}
                    mutedColor={palette.muted}
                    borderColor={palette.border}
                    signalColor={p.signalBg}
                  />
                </div>

                <div className="grid gap-1.5">
                  <h3
                    className={`m-0 text-[15px] ${isZh ? "font-medium" : "font-semibold"}`}
                    style={{ fontFamily: p.fontDisplayCss, letterSpacing: "-0.015em" }}
                  >
                    {isZh ? mod.titleZh : mod.titleEn}
                  </h3>
                  <p className="m-0 text-[12.5px] leading-[1.65]" style={{ color: palette.muted }}>
                    {isZh ? mod.descZh : mod.descEn}
                  </p>
                </div>
              </div>
            ))}
          </section>

          {/* 08 · Architectural CAD Title-Block Footer */}
          <footer
            className="mt-auto grid grid-cols-1 gap-px border-t font-mono text-[10px] @2xl:grid-cols-[1.2fr_0.8fr_0.8fr]"
            style={{ borderColor: palette.border, backgroundColor: palette.border }}
          >
            <div
              className="flex items-center justify-between gap-3 px-5 py-3.5 @3xl:px-8"
              style={{ backgroundColor: palette.canvas }}
            >
              <span className="font-semibold tracking-[0.14em]">VERNIER OPTICS AG</span>
              <span style={{ color: palette.muted }}>DWG NO. VNR-2026-M4</span>
            </div>
            <div
              className="flex items-center justify-between gap-3 px-5 py-3.5"
              style={{ backgroundColor: palette.canvas, color: palette.muted }}
            >
              <span>SCALE 1:1</span>
              <span>ISO 17123-4:2026</span>
            </div>
            <div
              className="flex items-center justify-between gap-3 px-5 py-3.5"
              style={{ backgroundColor: palette.canvas, color: palette.muted }}
            >
              <span>SDK</span>
              <span>CAD STEP</span>
              <span>ZÜRICH</span>
            </div>
          </footer>
        </div>

        {/* Right 45° Engineering Gutter Rail */}
        <div
          aria-hidden="true"
          className="hidden w-3 shrink-0 border-r @md:block @4xl:w-6"
          style={{
            borderColor: palette.border,
            backgroundImage: `repeating-linear-gradient(-45deg, ${hatchColor} 0px, ${hatchColor} 1px, transparent 1px, transparent 7px)`
          }}
        />
      </div>
    </div>
  );
}
