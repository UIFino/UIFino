"use client";

import { useRef, useState, type CSSProperties } from "react";
import {
  Check,
  Compass,
  Download,
  Headphones,
  Layers,
  Pause,
  Play,
  Sparkles,
  Volume2
} from "lucide-react";
import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";
import { LISTENING_STATIONS, type StationId } from "./data";

type FrostDepth = "thin" | "regular" | "deep";

export function FrostedGlassShowcase({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";

  const [activeStationId, setActiveStationId] = useState<StationId>("tromso-aurora");
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [frostDepth, setFrostDepth] = useState<FrostDepth>("regular");
  const [focusMinutes, setFocusMinutes] = useState<25 | 45 | 90>(45);
  const [stemLevels, setStemLevels] = useState<Record<string, number>>({
    "ice-drift": 72,
    "polar-breeze": 48,
    "crystal-pad": 64,
    "melt-drops": 82,
    "sub-glacier": 56,
    "vault-halo": 70,
    "deep-swell": 78,
    "cobble-wash": 62,
    "mist-horn": 44
  });
  const [selectedPlatform, setSelectedPlatform] = useState<"spatial" | "desktop">(
    "spatial"
  );
  const [downloadStarted, setDownloadStarted] = useState<boolean>(false);

  const stageRef = useRef<HTMLElement | null>(null);
  const mixerRef = useRef<HTMLElement | null>(null);
  const hardwareRef = useRef<HTMLElement | null>(null);

  const activeStation =
    LISTENING_STATIONS.find((s) => s.id === activeStationId) ??
    LISTENING_STATIONS[0]!;

  const blurRadiusPx =
    frostDepth === "thin" ? 12 : frostDepth === "deep" ? 30 : 20;

  const cycleStemLevel = (stemId: string, fallback: number) => {
    const current = stemLevels[stemId] ?? fallback;
    const next = current >= 80 ? 30 : current >= 55 ? 85 : 60;
    setStemLevels((prev) => ({ ...prev, [stemId]: next }));
  };

  // Single-layer optical glass window surface (strictly <= 2 blur layers across the page)
  const glassWindowStyle: CSSProperties = {
    backgroundColor: isDark
      ? "rgba(11, 18, 34, 0.60)"
      : "rgba(255, 255, 255, 0.72)",
    backdropFilter: `blur(${blurRadiusPx}px) saturate(170%)`,
    WebkitBackdropFilter: `blur(${blurRadiusPx}px) saturate(170%)`,
    borderColor: isDark
      ? "rgba(255, 255, 255, 0.17)"
      : "rgba(255, 255, 255, 0.90)",
    boxShadow: isDark
      ? "inset 0 1px 0 rgba(255, 255, 255, 0.26), 0 20px 44px -14px rgba(2, 6, 23, 0.72)"
      : "inset 0 1px 0 rgba(255, 255, 255, 0.98), 0 18px 40px -14px rgba(15, 35, 75, 0.14)",
    borderRadius: `${p.cardRadiusPx}px`
  };

  // Non-blurred inner specular chip (prevents muddy nested GPU blur)
  const glassChipStyle: CSSProperties = {
    backgroundColor: isDark
      ? "rgba(255, 255, 255, 0.075)"
      : "rgba(255, 255, 255, 0.72)",
    borderColor: isDark
      ? "rgba(255, 255, 255, 0.13)"
      : "rgba(15, 23, 42, 0.09)",
    boxShadow: isDark
      ? "inset 0 1px 0 rgba(255, 255, 255, 0.12)"
      : "inset 0 1px 0 rgba(255, 255, 255, 0.9)",
    borderRadius: `${p.ctrlRadiusPx}px`
  };

  const primaryActionStyle: CSSProperties = {
    backgroundColor: p.actionBg,
    color: p.actionFg,
    borderRadius: `${p.ctrlRadiusPx > 0 ? Math.max(999, p.ctrlRadiusPx) : 0}px`,
    boxShadow: isDark
      ? "inset 0 1px 0 rgba(255, 255, 255, 0.45), 0 6px 18px rgba(56, 189, 248, 0.28)"
      : "inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 6px 16px rgba(3, 105, 161, 0.22)"
  };

  const backdropSceneSrc = isDark
    ? "/styles/frosted-glass/bg-aurora-fjord-dark.png"
    : "/styles/frosted-glass/bg-glacier-prism-light.png";

  const glowPrimary = isDark
    ? activeStation.glowPrimaryDark
    : activeStation.glowPrimaryLight;
  const glowSecondary = isDark
    ? activeStation.glowSecondaryDark
    : activeStation.glowSecondaryLight;

  return (
    <div
      className="relative flex min-h-full w-full shrink-0 flex-1 flex-col overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        fontFamily: p.fontBodyCss
      }}
    >
      {/* Continuous Atmospheric Arctic Scene + Dynamic Refracted Light Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {/* Top Real Photographic Sky & Fjord / Glacier Backdrop */}
        <div className="relative h-[680px] w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={backdropSceneSrc}
            alt=""
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background: isDark
                ? "linear-gradient(180deg, rgba(9,14,26,0.16) 0%, rgba(9,14,26,0.42) 68%, #090E1A 100%)"
                : "linear-gradient(180deg, rgba(237,244,255,0.08) 0%, rgba(237,244,255,0.40) 68%, #EDF4FF 100%)"
            }}
          />
        </div>

        {/* Dynamic Ambient Aurora / Prism Light Halos Behind Lower Glass Windows */}
        <div
          className="absolute top-[520px] -left-24 h-[440px] w-[520px] rounded-full blur-3xl transition-colors duration-500"
          style={{ backgroundColor: glowPrimary }}
        />
        <div
          className="absolute top-[740px] -right-20 h-[460px] w-[540px] rounded-full blur-3xl transition-colors duration-500"
          style={{ backgroundColor: glowSecondary }}
        />
        <div
          className="absolute bottom-12 left-1/3 h-[340px] w-[480px] rounded-full blur-3xl transition-colors duration-500"
          style={{ backgroundColor: glowPrimary }}
        />
      </div>

      {/* Floating Spatial Capsule Navigation Bar — Pure Top-Level Sections */}
      <div className="sticky top-3 z-20 mx-auto w-full max-w-[1160px] px-4 @3xl:px-8">
        <header
          className="flex items-center justify-between gap-4 overflow-hidden border px-4 py-2.5 @3xl:px-5"
          style={{
            ...glassWindowStyle,
            borderRadius:
              p.cardRadiusPx > 0 ? "999px" : "0px"
          }}
        >
          {/* Spatial Brand Emblem */}
          <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border"
              style={{
                borderColor: p.accentBorder,
                backgroundColor: p.accentSoft,
                color: p.accentText
              }}
            >
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <span
              className="text-sm font-semibold tracking-tight"
              style={{ fontFamily: p.fontDisplayCss }}
            >
              Borealis
            </span>
            <span
              className="hidden text-xs @5xl:inline"
              style={{ color: palette.muted }}
            >
              {isZh ? "极光声场" : "Spatial Acoustics"}
            </span>
          </div>

          {/* Pure Site-Level Navigation */}
          <nav
            aria-label={isZh ? "主导航" : "Primary navigation"}
            className="hidden items-center gap-6 text-xs font-medium whitespace-nowrap @2xl:flex @4xl:gap-8"
          >
            <button
              type="button"
              onClick={() =>
                stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="cursor-pointer transition-opacity hover:opacity-75"
            >
              {isZh ? "声景" : "Soundscapes"}
            </button>
            <button
              type="button"
              onClick={() =>
                mixerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="cursor-pointer transition-opacity hover:opacity-75"
            >
              {isZh ? "混音" : "Mixer"}
            </button>
            <button
              type="button"
              onClick={() =>
                hardwareRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start"
                })
              }
              className="cursor-pointer transition-opacity hover:opacity-75"
            >
              {isZh ? "声学球" : "Orb"}
            </button>
            <button
              type="button"
              onClick={() =>
                hardwareRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "end"
                })
              }
              className="cursor-pointer transition-opacity hover:opacity-75"
            >
              {isZh ? "下载" : "Download"}
            </button>
          </nav>

          {/* Right Live Coordinates + Primary Capsule Action */}
          <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
            <span
              className="hidden items-center gap-1.5 font-mono text-[11px] @4xl:inline-flex"
              style={{ color: palette.muted }}
            >
              <Compass className="h-3.5 w-3.5" style={{ color: p.accentText }} />
              <span>{activeStation.coords}</span>
            </span>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
              style={primaryActionStyle}
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
              <span>
                {isPlaying
                  ? isZh
                    ? "聆听中"
                    : "Listening"
                  : isZh
                    ? "开启声场"
                    : "Listen Live"}
              </span>
            </button>
          </div>
        </header>
      </div>

      {/* Main Spatial Floating Glass Windows */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-1 flex-col gap-6 px-4 pt-6 pb-10 @3xl:gap-7 @3xl:px-8 @3xl:pt-8">
        {/* SECTION 1: PRIMARY SPATIAL SANCTUARY WINDOW OVER REAL AURORA / GLACIER */}
        <section ref={stageRef} className="scroll-mt-20">
          <div className="grid grid-cols-1 gap-5 @3xl:grid-cols-12 @3xl:gap-6">
            {/* Left 7 Cols: Main Refracted Sanctuary Window */}
            <div
              className="flex flex-col justify-between overflow-hidden border p-6 @3xl:col-span-7 @3xl:p-8"
              style={glassWindowStyle}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] font-medium"
                    style={{
                      ...glassChipStyle,
                      borderRadius: `${p.badgeRadiusPx}px`,
                      color: p.accentText
                    }}
                  >
                    <Headphones className="h-3 w-3" />
                    <span>
                      {isZh ? activeStation.regionZh : activeStation.regionEn}
                    </span>
                  </span>

                  <span
                    className="font-mono text-xs tabular-nums"
                    style={{ color: palette.muted }}
                  >
                    {activeStation.temp} · {activeStation.elevation}
                  </span>
                </div>

                <h1
                  className="mt-5 text-3xl leading-[1.12] font-semibold tracking-tight @2xl:text-4xl"
                  style={{
                    fontFamily: p.fontDisplayCss,
                    letterSpacing: p.letterSpacing
                  }}
                >
                  {isZh ? (
                    <>
                      把北极圈的静谧光影，
                      <br />
                      悬浮在你的专注桌面
                    </>
                  ) : (
                    <>
                      Float Arctic Stillness
                      <br />
                      Over Your Desk
                    </>
                  )}
                </h1>

                <p
                  className="mt-3.5 max-w-[50ch] text-sm leading-relaxed"
                  style={{ color: palette.muted }}
                >
                  {isZh ? activeStation.descZh : activeStation.descEn}
                </p>
              </div>

              {/* Station Switcher Pills + Transport Action */}
              <div className="mt-7 flex flex-col gap-4 pt-2">
                <div className="grid grid-cols-1 gap-2 @2xl:grid-cols-3">
                  {LISTENING_STATIONS.map((station) => {
                    const selected = station.id === activeStation.id;
                    return (
                      <button
                        key={station.id}
                        type="button"
                        onClick={() => setActiveStationId(station.id)}
                        className="flex cursor-pointer flex-col justify-between border p-3 text-left transition-all"
                        style={{
                          ...glassChipStyle,
                          borderColor: selected
                            ? palette.accent
                            : glassChipStyle.borderColor,
                          backgroundColor: selected
                            ? p.accentSoft
                            : glassChipStyle.backgroundColor
                        }}
                      >
                        <span
                          className="font-mono text-[10px] tabular-nums"
                          style={{ color: selected ? p.accentText : palette.muted }}
                        >
                          {station.coords.split("·")[0]?.trim()}
                        </span>
                        <span className="mt-1 truncate text-xs font-semibold">
                          {isZh ? station.shortZh : station.shortEn}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.08)" }}>
                  <div className="flex items-center gap-2 text-xs" style={{ color: palette.muted }}>
                    <Volume2 className="h-4 w-4" style={{ color: p.accentText }} />
                    <span>{isZh ? activeStation.micArrayZh : activeStation.micArrayEn}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    className="inline-flex cursor-pointer items-center gap-1.5 px-4 py-2 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
                    style={primaryActionStyle}
                  >
                    {isPlaying ? (
                      <Pause className="h-3.5 w-3.5" />
                    ) : (
                      <Play className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {isPlaying
                        ? isZh
                          ? "暂停空间母带"
                          : "Pause Master"
                        : isZh
                          ? "播放空间母带"
                          : "Play Master"}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Optical Refraction & Deep Focus Timer Pod */}
            <div
              className="flex flex-col justify-between overflow-hidden border p-6 @3xl:col-span-5"
              style={glassWindowStyle}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                    <Layers className="h-3.5 w-3.5" style={{ color: p.accentText }} />
                    <span>
                      {isZh ? "光学折射与专注计时舱" : "Glass Optics & Focus Pod"}
                    </span>
                  </span>
                  <span
                    className="font-mono text-[11px] tabular-nums"
                    style={{ color: p.accentText }}
                  >
                    blur({blurRadiusPx}px)
                  </span>
                </div>

                {/* Live Focus Countdown Display */}
                <div
                  className="mt-4 flex items-baseline justify-between border p-4"
                  style={glassChipStyle}
                >
                  <div>
                    <div
                      className="text-[11px] font-medium"
                      style={{ color: palette.muted }}
                    >
                      {isZh ? "无打扰声场倒计时" : "Sanctuary Focus Timer"}
                    </div>
                    <div
                      className="mt-1 font-mono text-3xl font-bold tracking-tight tabular-nums"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {focusMinutes}:00
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {([25, 45, 90] as const).map((mins) => {
                      const active = focusMinutes === mins;
                      return (
                        <button
                          key={mins}
                          type="button"
                          onClick={() => setFocusMinutes(mins)}
                          className="cursor-pointer border px-2.5 py-1 font-mono text-xs font-medium transition-colors"
                          style={{
                            borderRadius: `${p.ctrlRadiusPx}px`,
                            borderColor: active
                              ? palette.accent
                              : isDark
                                ? "rgba(255,255,255,0.14)"
                                : "rgba(15,23,42,0.10)",
                            backgroundColor: active ? p.accentSoft : "transparent",
                            color: active ? p.accentText : palette.muted
                          }}
                        >
                          {mins}m
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Real-Time Optical Backdrop Blur Switcher */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span style={{ color: palette.muted }}>
                      {isZh ? "实时磨砂景深档位" : "Live Backdrop Diffusion"}
                    </span>
                    <span className="font-mono text-[11px]" style={{ color: palette.muted }}>
                      1px Specular Rim
                    </span>
                  </div>

                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: "thin", zh: "轻透 12px", en: "Thin 12px" },
                        { id: "regular", zh: "标准 20px", en: "Regular 20px" },
                        { id: "deep", zh: "深潜 30px", en: "Deep 30px" }
                      ] as const
                    ).map((opt) => {
                      const active = frostDepth === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setFrostDepth(opt.id)}
                          className="cursor-pointer border py-2 text-center text-xs font-medium transition-all"
                          style={{
                            ...glassChipStyle,
                            borderColor: active
                              ? palette.accent
                              : glassChipStyle.borderColor,
                            backgroundColor: active
                              ? p.accentSoft
                              : glassChipStyle.backgroundColor,
                            color: active ? p.accentText : palette.ink
                          }}
                        >
                          {isZh ? opt.zh : opt.en}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <p
                className="mt-4 text-xs leading-relaxed"
                style={{ color: palette.muted }}
              >
                {isZh
                  ? "切换档位即可观察背后极光与浮冰透过毛玻璃边缘的实时漫射变化，前景文字始终维持清晰对比。"
                  : "Cycle diffusion depth to watch Arctic light refract smoothly while foreground type stays sharp."}
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2: THREE-STEM SPATIAL MIXER WINDOW */}
        <section ref={mixerRef} className="scroll-mt-20">
          <div
            className="overflow-hidden border p-6 @3xl:p-7"
            style={glassWindowStyle}
          >
            <div className="flex flex-col justify-between gap-2 @2xl:flex-row @2xl:items-end">
              <div>
                <h2
                  className="text-xl font-semibold tracking-tight @2xl:text-2xl"
                  style={{
                    fontFamily: p.fontDisplayCss,
                    letterSpacing: p.letterSpacing
                  }}
                >
                  {isZh
                    ? `${activeStation.titleZh} · 三轨空间混音台`
                    : `${activeStation.titleEn} · Spatial Stem Mixer`}
                </h2>
                <p className="mt-1 text-xs" style={{ color: palette.muted }}>
                  {isZh
                    ? "点击任意声轨卡片即可循环调节空间声源远近权重，配比自动同步至全部设备。"
                    : "Click any stem channel to balance natural acoustic layers across your spatial soundstage."}
                </p>
              </div>
              <span
                className="shrink-0 font-mono text-xs whitespace-nowrap tabular-nums"
                style={{ color: p.accentText }}
              >
                {activeStation.coords}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 @2xl:grid-cols-3">
              {activeStation.stems.map((stem) => {
                const pct = stemLevels[stem.id] ?? stem.defaultPct;
                return (
                  <button
                    key={stem.id}
                    type="button"
                    onClick={() => cycleStemLevel(stem.id, stem.defaultPct)}
                    className="flex cursor-pointer flex-col justify-between border p-4 text-left transition-all hover:opacity-95"
                    style={glassChipStyle}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-semibold">
                          {isZh ? stem.labelZh : stem.labelEn}
                        </div>
                        <div
                          className="mt-0.5 font-mono text-[11px]"
                          style={{ color: palette.muted }}
                        >
                          {stem.freqBand}
                        </div>
                      </div>
                      <span
                        className="font-mono text-sm font-bold tabular-nums"
                        style={{ color: p.accentText }}
                      >
                        {pct}%
                      </span>
                    </div>

                    {/* Luminous Translucent Stem Meter */}
                    <div className="mt-5">
                      <div
                        className="h-2 w-full overflow-hidden rounded-full"
                        style={{
                          backgroundColor: isDark
                            ? "rgba(255, 255, 255, 0.10)"
                            : "rgba(15, 23, 42, 0.08)"
                        }}
                      >
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: palette.accent
                          }}
                        />
                      </div>
                      <div
                        className="mt-2 flex justify-between font-mono text-[10px]"
                        style={{ color: palette.muted }}
                      >
                        <span>{isZh ? "轻触切换权重" : "Tap to step level"}</span>
                        <span>24-bit PCM</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 3: CRYSTALLINE BOREALIS ORB HARDWARE & SPATIAL DOWNLOAD */}
        <section ref={hardwareRef} className="scroll-mt-20">
          <div className="grid grid-cols-1 gap-5 @3xl:grid-cols-12 @3xl:gap-6">
            {/* Left 5 Cols: Sculpted Frosted Borosilicate Speaker Visual */}
            <div
              className="overflow-hidden border @3xl:col-span-5"
              style={glassWindowStyle}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden @3xl:h-full @3xl:aspect-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/styles/frosted-glass/device-crystal-orb.png"
                  alt={
                    isZh
                      ? "喷砂硼硅酸盐磨砂玻璃球形空间扬声器与拉丝钛金属底座"
                      : "Sandblasted frosted borosilicate glass spatial speaker orb on brushed titanium ring"
                  }
                  className="h-full min-h-[240px] w-full object-cover"
                />
              </div>
            </div>

            {/* Right 7 Cols: Hardware Spec & Multi-Platform Spatial Suite */}
            <div
              className="flex flex-col justify-between overflow-hidden border p-6 @3xl:col-span-7 @3xl:p-8"
              style={glassWindowStyle}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="px-2.5 py-0.5 font-mono text-[11px] font-semibold"
                    style={{
                      backgroundColor: p.accentSoft,
                      color: p.accentText,
                      borderRadius: `${p.badgeRadiusPx}px`
                    }}
                  >
                    {isZh ? "桌面声学伴侣硬件" : "COMPANION HARDWARE"}
                  </span>
                  <span className="font-mono text-sm font-semibold tabular-nums">
                    {isZh ? "¥1,890" : "$269"}
                  </span>
                </div>

                <h2
                  className="mt-3 text-2xl font-semibold tracking-tight"
                  style={{
                    fontFamily: p.fontDisplayCss,
                    letterSpacing: p.letterSpacing
                  }}
                >
                  {isZh
                    ? "Borealis Orb · 喷砂玻璃球形空间声学舱"
                    : "Borealis Orb · Frosted Glass Acoustic Sphere"}
                </h2>

                <p
                  className="mt-2.5 text-xs leading-relaxed @2xl:text-sm"
                  style={{ color: palette.muted }}
                >
                  {isZh
                    ? "整块高硼硅光学玻璃经微米级喷砂打磨，内部柔光随峡湾海浪呼吸起伏；轻旋拉丝钛金属底座环即可脱离手机离线播放 48 处北极实地声景。"
                    : "Blown from thick sandblasted borosilicate glass that breathes softly with Arctic tide rhythms; rotate the machined titanium base ring for untethered offline playback."}
                </p>

                {/* Platform Selector Cards */}
                <div className="mt-5 grid grid-cols-1 gap-2.5 @2xl:grid-cols-2">
                  {(
                    [
                      {
                        id: "spatial" as const,
                        titleZh: "visionOS 与空间头显版",
                        titleEn: "visionOS & Spatial Suite",
                        subZh: "支持手势凝视与头部追踪全景声",
                        subEn: "Gaze-reactive glass & head-tracked audio"
                      },
                      {
                        id: "desktop" as const,
                        titleZh: "macOS 与 iOS 状态栏版",
                        titleEn: "macOS Menu-Bar & iOS",
                        subZh: "常驻顶部半透明胶囊一键入定",
                        subEn: "Floating menu-bar glass & offline stems"
                      }
                    ]
                  ).map((plat) => {
                    const active = selectedPlatform === plat.id;
                    return (
                      <button
                        key={plat.id}
                        type="button"
                        onClick={() => {
                          setSelectedPlatform(plat.id);
                          setDownloadStarted(false);
                        }}
                        className="flex cursor-pointer flex-col border p-3.5 text-left transition-all"
                        style={{
                          ...glassChipStyle,
                          borderColor: active
                            ? palette.accent
                            : glassChipStyle.borderColor,
                          backgroundColor: active
                            ? p.accentSoft
                            : glassChipStyle.backgroundColor
                        }}
                      >
                        <span className="text-xs font-semibold">
                          {isZh ? plat.titleZh : plat.titleEn}
                        </span>
                        <span
                          className="mt-1 text-[11px]"
                          style={{ color: palette.muted }}
                        >
                          {isZh ? plat.subZh : plat.subEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="text-xs" style={{ color: palette.muted }}>
                  {isZh
                    ? "含 14 天全曲库无损试听 · 零广告打扰"
                    : "Includes 14-day lossless Arctic trial · Zero ads"}
                </span>

                <button
                  type="button"
                  onClick={() => setDownloadStarted(true)}
                  className="inline-flex cursor-pointer items-center gap-2 px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
                  style={primaryActionStyle}
                >
                  {downloadStarted ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Download className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {downloadStarted
                      ? isZh
                        ? "安装包已准备就绪 · v3.4"
                        : "Installer Ready · v3.4"
                      : selectedPlatform === "spatial"
                        ? isZh
                          ? "下载空间计算版"
                          : "Get Spatial Build"
                        : isZh
                          ? "下载桌面与移动版"
                          : "Download for Mac & iOS"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FLOATING GLASS FOOTER BAR */}
        <footer
          className="flex flex-col justify-between gap-3 overflow-hidden border px-5 py-4 text-xs @2xl:flex-row @2xl:items-center"
          style={glassWindowStyle}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold">Borealis Acoustics Lab</span>
            <span style={{ color: palette.muted }}>·</span>
            <span style={{ color: palette.muted }}>
              {isZh
                ? "特罗姆瑟极地声学工作站实地录制"
                : "Field-recorded from Tromsø & Svalbard stations"}
            </span>
          </div>
          <div className="font-mono text-[11px]" style={{ color: palette.muted }}>
            96kHz Ambisonics · studio@borealis.audio
          </div>
        </footer>
      </main>
    </div>
  );
}
