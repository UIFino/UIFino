"use client";

import { useRef, useState, type CSSProperties } from "react";
import { Aperture, Check, Plus } from "lucide-react";
import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";
import {
  COLOR_PROFILES,
  FOCAL_SPECS,
  SNAP_MODULES,
  type ColorProfileId,
  type FocalLengthId
} from "./data";

export function BentoModularShowcase({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";

  const [bodyFinish, setBodyFinish] = useState<"obsidian" | "titanium">("obsidian");
  const [activeFocal, setActiveFocal] = useState<FocalLengthId>("35mm");
  const [activeProfile, setActiveProfile] = useState<ColorProfileId>("neutral");
  const [selectedModules, setSelectedModules] = useState<readonly string[]>([
    "evf-tilt"
  ]);
  const [reserved, setReserved] = useState<boolean>(false);

  const bodyRef = useRef<HTMLElement | null>(null);
  const colorRef = useRef<HTMLDivElement | null>(null);
  const orderRef = useRef<HTMLElement | null>(null);

  const focalSpec =
    FOCAL_SPECS.find((item) => item.id === activeFocal) ?? FOCAL_SPECS[1]!;
  const profileSpec =
    COLOR_PROFILES.find((item) => item.id === activeProfile) ??
    COLOR_PROFILES[0]!;

  const toggleModule = (modId: string) => {
    setReserved(false);
    setSelectedModules((prev) =>
      prev.includes(modId) ? prev.filter((id) => id !== modId) : [...prev, modId]
    );
  };

  const extraGrams = SNAP_MODULES.filter((m) =>
    selectedModules.includes(m.id)
  ).reduce((sum, m) => sum + m.grams, 0);

  const totalGrams = 405 + extraGrams;
  const totalCny =
    24800 +
    SNAP_MODULES.filter((m) => selectedModules.includes(m.id)).reduce(
      (sum, m) => sum + m.priceCny,
      0
    );
  const totalUsd =
    3490 +
    SNAP_MODULES.filter((m) => selectedModules.includes(m.id)).reduce(
      (sum, m) => sum + m.priceUsd,
      0
    );

  // Strict Concentric Geometry: Outer (16px) -> Inner (10px)
  const outerRadiusPx = p.cardRadiusPx;
  const innerRadiusPx =
    outerRadiusPx === 0 ? 0 : Math.max(4, outerRadiusPx - 6);

  const violetAccentText = isDark ? "#C4B5FD" : "#6D28D9";

  const bentoCellStyle: CSSProperties = {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: `${outerRadiusPx}px`,
    boxShadow:
      p.cardShadow !== "none"
        ? p.cardShadow
        : isDark
          ? "inset 0 1px 0 rgba(255, 255, 255, 0.06)"
          : "0 2px 10px -2px rgba(17, 19, 26, 0.05)"
  };

  const innerControlStyle: CSSProperties = {
    backgroundColor: palette.elevated,
    borderColor: palette.border,
    borderRadius: `${innerRadiusPx}px`
  };

  const primaryActionStyle: CSSProperties = {
    backgroundColor: p.actionBg,
    color: p.actionFg,
    borderRadius: `${innerRadiusPx}px`,
    boxShadow: p.buttonShadow
  };

  return (
    <div
      className="relative flex min-h-full w-full shrink-0 flex-1 flex-col transition-colors duration-200"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        fontFamily: p.fontBodyCss
      }}
    >
      {/* Top Hardware Keynote Bar — Strictly Pure Top-Level Sections */}
      <header
        className="sticky top-0 z-20 border-b backdrop-blur-xs"
        style={{
          borderColor: palette.border,
          backgroundColor: isDark
            ? "rgba(13, 15, 20, 0.92)"
            : "rgba(242, 244, 248, 0.92)"
        }}
      >
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3 @3xl:px-7">
          {/* Concentric Aperture Brand Mark */}
          <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center"
              style={{
                backgroundColor: p.signalBg,
                color: p.signalFg,
                borderRadius: `${Math.min(7, innerRadiusPx)}px`
              }}
            >
              <Aperture className="h-3.5 w-3.5" />
            </span>
            <span
              className="text-sm font-bold tracking-tight"
              style={{ fontFamily: p.fontDisplayCss }}
            >
              LUMINA M1
            </span>
            <span
              className="hidden text-xs @5xl:inline"
              style={{ color: palette.muted }}
            >
              {isZh ? "全画幅模块化旁轴" : "Full-Frame Modular Rangefinder"}
            </span>
          </div>

          {/* Pure Site-Level Navigation */}
          <nav
            aria-label={isZh ? "产品主导航" : "Product sections"}
            className="hidden items-center gap-6 text-xs font-medium whitespace-nowrap @2xl:flex @4xl:gap-8"
          >
            <button
              type="button"
              onClick={() =>
                bodyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="cursor-pointer transition-opacity hover:opacity-75"
            >
              {isZh ? "机身" : "Body"}
            </button>
            <button
              type="button"
              onClick={() =>
                bodyRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
              }
              className="cursor-pointer transition-opacity hover:opacity-75"
            >
              {isZh ? "光学" : "Optics"}
            </button>
            <button
              type="button"
              onClick={() =>
                colorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
              }
              className="cursor-pointer transition-opacity hover:opacity-75"
            >
              {isZh ? "色彩" : "Color"}
            </button>
            <button
              type="button"
              onClick={() =>
                orderRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="cursor-pointer transition-opacity hover:opacity-75"
            >
              {isZh ? "选购" : "Order"}
            </button>
          </nav>

          {/* Right Live Total + Pre-Order Action */}
          <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
            <span
              className="hidden font-mono text-xs font-semibold tabular-nums @3xl:inline"
              style={{ color: palette.muted }}
            >
              {isZh
                ? `¥${totalCny.toLocaleString("en-US")}`
                : `$${totalUsd.toLocaleString("en-US")}`}
            </span>
            <button
              type="button"
              onClick={() =>
                orderRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="cursor-pointer px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
              style={primaryActionStyle}
            >
              {isZh ? "预订机身" : "Pre-Order"}
            </button>
          </div>
        </div>
      </header>

      {/* Main Keynote Bento Wall */}
      <main className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-6 px-4 py-6 @3xl:px-7 @3xl:py-8">
        {/* Compact Keynote Headline Strip */}
        <div className="flex flex-col justify-between gap-3 @2xl:flex-row @2xl:items-end">
          <div>
            <span
              className="text-xs font-semibold"
              style={{ color: violetAccentText }}
            >
              {isZh
                ? "五轴钛铝整块铣削 · 七层电光紫减反镀膜"
                : "5-Axis CNC Billet Titanium · Violet Nano-Coated Optics"}
            </span>
            <h1
              className="mt-1 text-2xl leading-tight font-bold tracking-tight @2xl:text-3xl"
              style={{
                fontFamily: p.fontDisplayCss,
                letterSpacing: p.letterSpacing
              }}
            >
              {isZh
                ? "把全画幅暗房装进掌心方寸。"
                : "Full-frame optical craft, compartmentalized."}
            </h1>
          </div>

          {/* Finish Toggle Concentric Segmented Pill */}
          <div
            className="inline-flex self-start border p-1 text-xs @2xl:self-auto"
            style={{
              backgroundColor: palette.surface,
              borderColor: palette.border,
              borderRadius: `${outerRadiusPx}px`
            }}
          >
            {(
              [
                { id: "obsidian", zh: "曜石钛黑", en: "Obsidian Ti" },
                { id: "titanium", zh: "原色喷砂钛", en: "Raw Titanium" }
              ] as const
            ).map((fin) => {
              const active = bodyFinish === fin.id;
              return (
                <button
                  key={fin.id}
                  type="button"
                  onClick={() => setBodyFinish(fin.id)}
                  className="cursor-pointer px-3 py-1 font-medium whitespace-nowrap transition-colors"
                  style={{
                    borderRadius: `${innerRadiusPx}px`,
                    backgroundColor: active ? palette.elevated : "transparent",
                    color: active ? palette.ink : palette.muted
                  }}
                >
                  {isZh ? fin.zh : fin.en}
                </button>
              );
            })}
          </div>
        </div>

        {/* BENTO BLOCK 1: SEAMLESS 4x3 INTERLOCKING SPEC MATRIX (2x2 + 2x1 + 1x1 + 1x2 + 3x1 = 12 CELLS) */}
        <section ref={bodyRef} className="scroll-mt-16">
          <div className="grid grid-cols-1 gap-3.5 @sm:grid-cols-2 @2xl:grid-cols-4">
            {/* CELL 1 (2x2 HERO ANCHOR): Flagship Camera Body */}
            <article
              className="flex flex-col justify-between overflow-hidden border p-4 @sm:col-span-2 @2xl:col-span-2 @2xl:row-span-2"
              style={bentoCellStyle}
            >
              <div
                className="relative aspect-[16/10] w-full overflow-hidden @2xl:flex-1 @2xl:aspect-auto"
                style={{
                  borderRadius: `${innerRadiusPx}px`,
                  backgroundColor: "#111318"
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/styles/bento-modular/hero-lumina-body.png"
                  alt={
                    isZh
                      ? "LUMINA M1 全画幅模块化旁轴机身暗棚产品摄影"
                      : "LUMINA M1 unibody full-frame rangefinder camera studio shot"
                  }
                  className="h-full min-h-[220px] w-full object-cover transition-all duration-300"
                  style={{
                    filter:
                      bodyFinish === "titanium"
                        ? "brightness(1.18) contrast(0.95) saturate(0.85)"
                        : "none"
                  }}
                />
              </div>

              <div className="mt-3.5 flex items-end justify-between gap-3">
                <div>
                  <div className="text-sm font-bold">
                    {bodyFinish === "obsidian"
                      ? isZh
                        ? "LUMINA M1 · 曜石微弧氧化钛"
                        : "LUMINA M1 · Obsidian Anodized Ti"
                      : isZh
                        ? "LUMINA M1 · 原色玻璃珠喷砂钛"
                        : "LUMINA M1 · Bead-Blasted Raw Ti"}
                  </div>
                  <p className="mt-0.5 text-xs" style={{ color: palette.muted }}>
                    {isZh
                      ? "取消传统胶水蒙皮，整块航空钛铝经 14 道精铣一体成型"
                      : "Zero glued leatherette—milled from solid billet"}
                  </p>
                </div>
                <span
                  className="shrink-0 px-2.5 py-1 font-mono text-[11px] font-semibold"
                  style={{
                    ...innerControlStyle,
                    color: violetAccentText
                  }}
                >
                  IP54
                </span>
              </div>
            </article>

            {/* CELL 2 (2x1 VIOLET CALLOUT): 61.4 MP Triple-ISO Sensor */}
            <article
              className="flex flex-col justify-between overflow-hidden p-5 @sm:col-span-2 @2xl:col-span-2"
              style={{
                backgroundColor: p.signalBg,
                color: p.signalFg,
                borderRadius: `${outerRadiusPx}px`,
                boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.24)"
              }}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-medium opacity-90">
                <span>
                  {isZh ? "全画幅背照式感光芯片" : "Full-Frame BSI CMOS"}
                </span>
                <span className="font-mono text-[11px]">ISO 64 / 200 / 800</span>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-3">
                <div
                  className="font-mono text-4xl leading-none font-bold tracking-tight tabular-nums @3xl:text-5xl"
                  style={{ fontFamily: p.fontDisplayCss }}
                >
                  61.4 MP
                </div>
                <div className="text-right text-xs font-medium opacity-95">
                  {isZh ? "15.4 档原生动态范围" : "15.4-Stop Dynamic Range"}
                </div>
              </div>
            </article>

            {/* CELL 3 (1x1 COMPACT METRIC): 405g Billet Chassis */}
            <article
              className="flex flex-col justify-between overflow-hidden border p-5 @sm:col-span-1 @2xl:col-span-1"
              style={bentoCellStyle}
            >
              <span className="text-xs font-medium" style={{ color: palette.muted }}>
                {isZh ? "裸机随行净重" : "Unibody Mass"}
              </span>
              <div className="mt-4">
                <div
                  className="font-mono text-3xl leading-none font-bold tracking-tight tabular-nums"
                  style={{ fontFamily: p.fontDisplayCss }}
                >
                  405 g
                </div>
                <p className="mt-1.5 text-[11px]" style={{ color: palette.muted }}>
                  {isZh ? "比传统铜顶旁轴减重 28%" : "28% lighter than brass bodies"}
                </p>
              </div>
            </article>

            {/* CELL 4 (1x2 VERTICAL OPTICS TILE): APO Prime Lens & Bright-Line Selector */}
            <article
              className="flex flex-col justify-between overflow-hidden border p-4 @sm:col-span-1 @2xl:col-span-1 @2xl:row-span-2"
              style={bentoCellStyle}
            >
              <div
                className="relative aspect-square w-full overflow-hidden"
                style={{
                  borderRadius: `${innerRadiusPx}px`,
                  backgroundColor: "#090A0E"
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/styles/bento-modular/lens-apo-macro.png"
                  alt={
                    isZh
                      ? "七层电光紫减反镀膜与11片圆形光圈叶片微距特写"
                      : "Violet nano-coated APO prime lens glass and 11-blade iris macro"
                  }
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold">{focalSpec.aperture}</span>
                  <span
                    className="font-mono text-[11px] tabular-nums"
                    style={{ color: violetAccentText }}
                  >
                    FOV {focalSpec.fov}
                  </span>
                </div>
                <p className="mt-1 text-[11px]" style={{ color: palette.muted }}>
                  {isZh ? focalSpec.labelZh : focalSpec.labelEn}
                </p>

                {/* Concentric Inner Focal Buttons */}
                <div className="mt-3 grid grid-cols-3 gap-1">
                  {FOCAL_SPECS.map((item) => {
                    const active = item.id === activeFocal;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveFocal(item.id)}
                        className="cursor-pointer py-1 font-mono text-[11px] font-semibold transition-colors"
                        style={{
                          borderRadius: `${Math.max(3, innerRadiusPx - 2)}px`,
                          backgroundColor: active ? p.actionBg : palette.elevated,
                          color: active ? p.actionFg : palette.muted
                        }}
                      >
                        {item.id.replace("mm", "")}
                      </button>
                    );
                  })}
                </div>
              </div>
            </article>

            {/* CELL 5 (3x1 COLOR SCIENCE STRIP): Built-In Film Matrices */}
            <div
              ref={colorRef}
              className="flex flex-col justify-between gap-4 overflow-hidden border p-5 @sm:col-span-2 @2xl:col-span-3 @2xl:flex-row @2xl:items-center"
              style={bentoCellStyle}
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold">
                    {isZh ? "内置胶片色彩矩阵" : "In-Camera Film Matrices"}
                  </span>
                  <div className="flex items-center gap-1">
                    {COLOR_PROFILES.map((prof) => {
                      const active = prof.id === activeProfile;
                      return (
                        <button
                          key={prof.id}
                          type="button"
                          onClick={() => setActiveProfile(prof.id)}
                          className="cursor-pointer border px-2.5 py-0.5 text-[11px] font-medium transition-colors"
                          style={{
                            borderRadius: `${innerRadiusPx}px`,
                            borderColor: active ? palette.accent : palette.border,
                            backgroundColor: active ? p.accentSoft : "transparent",
                            color: active ? violetAccentText : palette.muted
                          }}
                        >
                          {isZh ? prof.nameZh : prof.nameEn}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <p
                  className="mt-1.5 text-xs leading-relaxed"
                  style={{ color: palette.muted }}
                >
                  {isZh ? profileSpec.descZh : profileSpec.descEn}
                </p>
              </div>

              {/* 5-Swatch Concentric Calibration Strip */}
              <div className="flex shrink-0 items-center gap-1.5">
                {profileSpec.swatches.map((hex) => (
                  <span
                    key={hex}
                    title={hex}
                    className="h-10 w-8 border"
                    style={{
                      backgroundColor: hex,
                      borderColor: palette.border,
                      borderRadius: `${Math.max(4, innerRadiusPx - 2)}px`
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BENTO BLOCK 2: SEAMLESS 4x2 RIG CONFIGURATOR & SILICON MATRIX (2x2 + 2x1 + 1x1 + 1x1 = 8 CELLS) */}
        <section ref={orderRef} className="scroll-mt-16">
          <div className="grid grid-cols-1 gap-3.5 @sm:grid-cols-2 @2xl:grid-cols-4">
            {/* CELL 6 (2x2 INTERACTIVE MODULAR KIT BUILDER) */}
            <article
              className="flex flex-col justify-between overflow-hidden border p-5 @sm:col-span-2 @2xl:col-span-2 @2xl:row-span-2"
              style={bentoCellStyle}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h2
                    className="text-base font-bold tracking-tight"
                    style={{ fontFamily: p.fontDisplayCss }}
                  >
                    {isZh ? "模块化触点选配工坊" : "Modular Bayonet Configurator"}
                  </h2>
                  <span
                    className="font-mono text-xs font-semibold tabular-nums"
                    style={{ color: violetAccentText }}
                  >
                    {totalGrams} g
                  </span>
                </div>
                <p className="mt-1 text-xs" style={{ color: palette.muted }}>
                  {isZh
                    ? "勾选随行光学附件，实时测算整机手持配重与首批预订总价。"
                    : "Toggle snap-on accessories to compute live handheld mass and bundle total."}
                </p>

                <div className="mt-4 flex flex-col gap-2">
                  {SNAP_MODULES.map((mod) => {
                    const checked = selectedModules.includes(mod.id);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => toggleModule(mod.id)}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 border p-3 text-left transition-colors"
                        style={{
                          borderRadius: `${innerRadiusPx}px`,
                          borderColor: checked ? palette.accent : palette.border,
                          backgroundColor: checked ? p.accentSoft : palette.elevated
                        }}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold">
                            {isZh ? mod.nameZh : mod.nameEn}
                          </div>
                          <div
                            className="mt-0.5 truncate text-[11px]"
                            style={{ color: palette.muted }}
                          >
                            {isZh ? mod.specZh : mod.specEn} · +{mod.grams}g
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span className="font-mono text-xs font-semibold tabular-nums">
                            {isZh ? `+¥${mod.priceCny}` : `+$${mod.priceUsd}`}
                          </span>
                          <span
                            className="inline-flex h-5 w-5 items-center justify-center border"
                            style={{
                              borderRadius: `${Math.max(3, innerRadiusPx - 4)}px`,
                              borderColor: checked ? palette.accent : palette.border,
                              backgroundColor: checked ? p.actionBg : "transparent",
                              color: checked ? p.actionFg : palette.muted
                            }}
                          >
                            {checked ? (
                              <Check className="h-3 w-3" />
                            ) : (
                              <Plus className="h-3 w-3" />
                            )}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                style={{ borderColor: palette.border }}
              >
                <div>
                  <div className="text-[11px]" style={{ color: palette.muted }}>
                    {isZh ? "含单机身与已选模块" : "Body + selected modules"}
                  </div>
                  <div
                    className="font-mono text-xl font-bold tabular-nums"
                    style={{ fontFamily: p.fontDisplayCss }}
                  >
                    {isZh
                      ? `¥${totalCny.toLocaleString("en-US")}`
                      : `$${totalUsd.toLocaleString("en-US")}`}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setReserved(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
                  style={primaryActionStyle}
                >
                  {reserved && <Check className="h-3.5 w-3.5" />}
                  <span>
                    {reserved
                      ? isZh
                        ? "已锁定工坊配额 · #LM-209"
                        : "Allocation Held · #LM-209"
                      : isZh
                        ? "锁定首批预订"
                        : "Reserve Kit"}
                  </span>
                </button>
              </div>
            </article>

            {/* CELL 7 (2x1 SENSOR WAFER & 256GB NVME TILE) */}
            <article
              className="grid grid-cols-12 items-center gap-4 overflow-hidden border p-4 @sm:col-span-2 @2xl:col-span-2"
              style={bentoCellStyle}
            >
              <div
                className="col-span-5 aspect-[4/3] overflow-hidden"
                style={{
                  borderRadius: `${innerRadiusPx}px`,
                  backgroundColor: "#12141B"
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/styles/bento-modular/sensor-prism-wafer.png"
                  alt={
                    isZh
                      ? "35mm全画幅背照式CMOS感光芯片紫青分光微距图"
                      : "Full-frame CMOS imaging sensor wafer with violet-cyan dichroic reflection"
                  }
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="col-span-7 flex flex-col justify-between">
                <span
                  className="font-mono text-[11px] font-semibold"
                  style={{ color: violetAccentText }}
                >
                  14-BIT LOSSLESS DNG
                </span>
                <div
                  className="mt-1 font-mono text-2xl font-bold tracking-tight tabular-nums"
                  style={{ fontFamily: p.fontDisplayCss }}
                >
                  256 GB NVMe
                </div>
                <p className="mt-1 text-xs" style={{ color: palette.muted }}>
                  {isZh
                    ? "机身内置高速闪存，无卡直存 3,400 张原始底片"
                    : "Built-in solid-state vault stores 3,400 raw frames"}
                </p>
              </div>
            </article>

            {/* CELL 8 (1x1 LEAF-SHUTTER SYNC TILE) */}
            <article
              className="flex flex-col justify-between overflow-hidden border p-5 @sm:col-span-1 @2xl:col-span-1"
              style={bentoCellStyle}
            >
              <span className="text-xs font-medium" style={{ color: palette.muted }}>
                {isZh ? "镜间叶片快门" : "Leaf-Shutter Sync"}
              </span>
              <div className="mt-4">
                <div
                  className="font-mono text-2xl leading-none font-bold tracking-tight tabular-nums"
                  style={{ fontFamily: p.fontDisplayCss }}
                >
                  1/4000s
                </div>
                <p className="mt-1.5 text-[11px]" style={{ color: palette.muted }}>
                  {isZh ? "正午烈日全速闪光同步" : "Daylight strobe sync wide open"}
                </p>
              </div>
            </article>

            {/* CELL 9 (1x1 SI-C BATTERY ENDURANCE TILE) */}
            <article
              className="flex flex-col justify-between overflow-hidden border p-5 @sm:col-span-1 @2xl:col-span-1"
              style={bentoCellStyle}
            >
              <span className="text-xs font-medium" style={{ color: palette.muted }}>
                {isZh ? "硅碳电芯续航" : "Si-C Endurance"}
              </span>
              <div className="mt-4">
                <div
                  className="font-mono text-2xl leading-none font-bold tracking-tight tabular-nums"
                  style={{ fontFamily: p.fontDisplayCss }}
                >
                  {isZh ? "780 张" : "780 shots"}
                </div>
                <p className="mt-1.5 text-[11px]" style={{ color: palette.muted }}>
                  {isZh ? "支持 USB-C 一线直充导片" : "USB-C PD charge & 10Gbps tether"}
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* COMPACT BENTO FOOTER TILE */}
        <footer
          className="flex flex-col justify-between gap-2 overflow-hidden border px-5 py-3.5 text-xs @2xl:flex-row @2xl:items-center"
          style={bentoCellStyle}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold">Lumina Optik Wetzlar</span>
            <span style={{ color: palette.muted }}>·</span>
            <span style={{ color: palette.muted }}>
              {isZh
                ? "原生兼容 M 卡口 6-bit 光学联动测距镜头群"
                : "Native 6-bit brass cam coupling for M-mount lenses"}
            </span>
          </div>
          <div className="font-mono text-[11px]" style={{ color: palette.muted }}>
            atelier@lumina-optik.de
          </div>
        </footer>
      </main>
    </div>
  );
}
