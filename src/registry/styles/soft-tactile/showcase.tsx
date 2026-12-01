"use client";

import { useRef, useState, type CSSProperties } from "react";
import {
  ArrowUpRight,
  Check,
  Droplets,
  Minus,
  Plus,
  SunMedium,
  Wind
} from "lucide-react";
import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";
import {
  CERAMIC_HARDWARE_UNITS,
  CLIMATE_ZONES,
  TACTILE_SCENES,
  type AirflowStage,
  type SceneId,
  type ZoneId
} from "./data";

export function SoftTactileShowcase({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";

  // 1. Active architectural room zone & manual +/- 0.5°C offset
  const [activeZoneId, setActiveZoneId] = useState<ZoneId>("gallery");
  const [manualOffsetC, setManualOffsetC] = useState<number>(0);

  // 2. Active tactile scene keycap
  const [activeSceneId, setActiveSceneId] = useState<SceneId>("focus");

  // 3. Fresh-air enthalpy damper stage (1..4) & radiant dew-point guard
  const [airflowStage, setAirflowStage] = useState<AirflowStage>(2);
  const [dewGuardOn, setDewGuardOn] = useState<boolean>(true);
  const [freeBypassOn, setFreeBypassOn] = useState<boolean>(true);

  // 4. Multi-room ceramic hardware configurator quantities
  const [unitCounts, setUnitCounts] = useState<Record<string, number>>({
    "sora-c2": 1,
    "sora-c1": 3,
    "sora-s4": 2
  });
  const [manifestLocked, setManifestLocked] = useState<boolean>(false);

  const consoleRef = useRef<HTMLElement | null>(null);
  const scenesRef = useRef<HTMLDivElement | null>(null);
  const airflowRef = useRef<HTMLDivElement | null>(null);
  const hardwareRef = useRef<HTMLElement | null>(null);

  const activeZone =
    CLIMATE_ZONES.find((z) => z.id === activeZoneId) ?? CLIMATE_ZONES[0]!;
  const activeScene =
    TACTILE_SCENES.find((s) => s.id === activeSceneId) ?? TACTILE_SCENES[1]!;

  const computedSetpointC = Math.min(
    28,
    Math.max(16, activeZone.baseTempC + activeScene.tempDelta + manualOffsetC)
  );

  const stageNoiseDba =
    airflowStage === 1
      ? 17
      : airflowStage === 2
        ? 21
        : airflowStage === 3
          ? 26
          : 31;

  const stageFlowM3h =
    airflowStage === 1
      ? 120
      : airflowStage === 2
        ? 210
        : airflowStage === 3
          ? 320
          : 450;

  const handleSelectZone = (zoneId: ZoneId) => {
    setActiveZoneId(zoneId);
    setManualOffsetC(0);
  };

  const handleSelectScene = (sceneId: SceneId) => {
    setActiveSceneId(sceneId);
    const preset = TACTILE_SCENES.find((s) => s.id === sceneId);
    if (preset) {
      setAirflowStage(preset.airflow);
    }
  };

  const adjustUnitCount = (unitId: string, delta: number) => {
    setManifestLocked(false);
    setUnitCounts((prev) => {
      const current = prev[unitId] ?? 0;
      const next = Math.min(12, Math.max(0, current + delta));
      return { ...prev, [unitId]: next };
    });
  };

  const totalUnits = Object.values(unitCounts).reduce((a, b) => a + b, 0);
  const totalBusMa = totalUnits * 18;
  const totalCny = CERAMIC_HARDWARE_UNITS.reduce(
    (sum, item) => sum + item.priceCny * (unitCounts[item.id] ?? 0),
    0
  );
  const totalUsd = CERAMIC_HARDWARE_UNITS.reduce(
    (sum, item) => sum + item.priceUsd * (unitCounts[item.id] ?? 0),
    0
  );

  // Tactile 3-plane surface physics:
  // 1) Matte ceramic faceplate (1px seam + top inner bevel + gentle drop shadow)
  const faceplateStyle: CSSProperties = {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: `${p.cardRadiusPx}px`,
    boxShadow: p.cardShadow
  };

  // 2) Recessed LCD / slider / channel well (sunken inset shadow)
  const recessedWellStyle: CSSProperties = {
    backgroundColor: palette.canvas,
    borderColor: palette.border,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow:
      p.inputInsetShadow !== "none"
        ? p.inputInsetShadow
        : isDark
          ? "inset 0 2px 5px rgba(0, 0, 0, 0.55)"
          : "inset 0 2px 4px rgba(15, 23, 42, 0.08)"
  };

  // 3) Convex ergonomic keycap (top specular bevel + crisp tactile elevation)
  const raisedKeycapStyle: CSSProperties = {
    backgroundColor: palette.elevated,
    color: palette.ink,
    borderColor: palette.border,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow: isDark
      ? "inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 2px 5px rgba(0, 0, 0, 0.45)"
      : "inset 0 1px 0 rgba(255, 255, 255, 0.98), 0 2px 4px rgba(15, 23, 42, 0.08)"
  };

  // Active celadon / ice-blue keycap
  const primaryKeycapStyle: CSSProperties = {
    backgroundColor: p.actionBg,
    color: p.actionFg,
    borderColor: p.actionBg,
    borderRadius: `${p.ctrlRadiusPx}px`,
    boxShadow: p.buttonShadow
  };

  const positiveDot = isDark ? "#34D399" : "#059669";
  const warmAmberDot = isDark ? "#FBBF24" : "#D97706";

  const hardwareImgSrc = isDark
    ? "/styles/soft-tactile/ceramic-thermostat-dark.png"
    : "/styles/soft-tactile/ceramic-thermostat-light.png";

  return (
    <div
      className="relative flex min-h-full w-full shrink-0 flex-1 flex-col transition-colors duration-200"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        fontFamily: p.fontBodyCss
      }}
    >
      {/* Top Matte-Ceramic Hardware Header — Pure Top-Level Site Sections */}
      <header
        className="sticky top-0 z-20 border-b backdrop-blur-md"
        style={{
          borderColor: palette.border,
          backgroundColor: isDark
            ? "rgba(25, 31, 41, 0.90)"
            : "rgba(247, 249, 252, 0.92)",
          boxShadow: isDark
            ? "inset 0 -1px 0 rgba(255, 255, 255, 0.04)"
            : "inset 0 1px 0 rgba(255, 255, 255, 0.9)"
        }}
      >
        <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-4 px-5 py-3.5 @3xl:px-8">
          {/* Tactile Ceramic Brand Badge */}
          <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-[11px] font-bold"
              style={raisedKeycapStyle}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: p.signalBg }}
              />
            </span>
            <span
              className="text-[15px] font-semibold tracking-tight uppercase"
              style={{ fontFamily: p.fontDisplayCss }}
            >
              SORA
            </span>
            <span
              className="hidden text-xs font-medium @4xl:inline"
              style={{ color: palette.muted }}
            >
              {isZh ? "素岚建筑微气候" : "Architectural Climate"}
            </span>
          </div>

          {/* Pure Top-Level Site Sections */}
          <nav
            aria-label={isZh ? "素岚主导航" : "Sora navigation"}
            className="hidden items-center gap-6 text-[13px] font-medium whitespace-nowrap @2xl:flex @4xl:gap-8"
            style={{ color: palette.muted }}
          >
            <button
              type="button"
              onClick={() =>
                consoleRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="cursor-pointer transition-colors hover:opacity-100"
              style={{ color: palette.ink }}
            >
              {isZh ? "温湿控台" : "Console"}
            </button>
            <button
              type="button"
              onClick={() =>
                scenesRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="cursor-pointer transition-colors hover:opacity-80"
            >
              {isZh ? "空间场景" : "Scenes"}
            </button>
            <button
              type="button"
              onClick={() =>
                airflowRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="cursor-pointer transition-colors hover:opacity-80"
            >
              {isZh ? "新风回路" : "Airflow"}
            </button>
            <button
              type="button"
              onClick={() =>
                hardwareRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="cursor-pointer transition-colors hover:opacity-80"
            >
              {isZh ? "墙面主机" : "Hardware"}
            </button>
          </nav>

          {/* Tactile Keycap Actions */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                scenesRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="hidden cursor-pointer border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-transform active:translate-y-[1px] @xl:inline-flex"
              style={raisedKeycapStyle}
            >
              {isZh ? "场景试按" : "Keycaps"}
            </button>
            <button
              type="button"
              onClick={() =>
                hardwareRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex cursor-pointer items-center gap-1.5 border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-transform active:translate-y-[1px]"
              style={primaryKeycapStyle}
            >
              {isZh ? "预约勘测" : "Book Survey"}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Chassis */}
      <div className="mx-auto flex w-full max-w-[1220px] flex-1 flex-col gap-7 px-5 py-7 @3xl:gap-9 @3xl:px-8 @3xl:py-9">
        {/* Section 1: Hero & Interactive Ceramic Wall Thermostat Console */}
        <section
          ref={consoleRef}
          className="grid grid-cols-1 items-stretch gap-6 @3xl:grid-cols-12 @4xl:gap-8"
        >
          {/* Left 6 Columns: Industrial Proposition + Studio Ceramic Hardware Visual */}
          <div className="flex flex-col justify-between gap-5 @3xl:col-span-6">
            <div className="flex flex-col items-start gap-3.5">
              {/* Recessed Pill Status Indicator */}
              <div
                className="inline-flex items-center gap-2 border px-3 py-1 text-xs font-medium"
                style={recessedWellStyle}
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: p.signalBg }}
                />
                <span>
                  {isZh
                    ? "1200°C 素烧哑光陶瓷 · KNX 与 Matter 本地总线"
                    : "Kiln-Fired Matte Ceramic · Local KNX & Matter Bus"}
                </span>
              </div>

              <h1
                className="text-2xl leading-[1.16] font-semibold tracking-tight @2xl:text-3xl @4xl:text-[38px]"
                style={{
                  fontFamily: p.fontDisplayCss,
                  letterSpacing: p.letterSpacing
                }}
              >
                {isZh
                  ? "告别刺眼墙面触摸屏，让空气与光回归指尖盲操。"
                  : "Architectural climate restored to calm, tactile fingertip touch."}
              </h1>

              <p
                className="max-w-[50ch] text-sm leading-relaxed"
                style={{ color: palette.muted }}
              >
                {isZh
                  ? "素岚将毛细管辐射恒温、全热除湿新风与节律天光浓缩进温润哑光陶瓷面板：外凸微高光键帽一按即达，内凹仪表槽安静易读。"
                  : "Sora unifies hydronic radiant comfort, enthalpy fresh air, and circadian daylight into matte porcelain faceplates—with convex 12px keycaps and recessed readout wells."}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    scenesRef.current?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 border px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-transform active:translate-y-[1px]"
                  style={primaryKeycapStyle}
                >
                  {isZh ? "体验场景实体键帽" : "Test Scene Keycaps"}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    hardwareRef.current?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 border px-4 py-2.5 text-xs font-medium whitespace-nowrap transition-transform active:translate-y-[1px]"
                  style={raisedKeycapStyle}
                >
                  {isZh ? "配置全屋面板清单" : "Configure Wall Units"}
                </button>
              </div>
            </div>

            {/* Matte Ceramic Hardware Studio Frame */}
            <div
              className="overflow-hidden border p-2.5"
              style={faceplateStyle}
            >
              <div
                className="relative h-48 w-full overflow-hidden border @4xl:h-52"
                style={{
                  borderColor: palette.border,
                  borderRadius: `${p.ctrlRadiusPx}px`,
                  backgroundColor: palette.canvas
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={hardwareImgSrc}
                  alt={
                    isZh
                      ? "素岚 SORA 素烧哑光陶瓷温控旋钮与四键微浮雕实体面板"
                      : "Sora matte porcelain rotary climate controller with four convex tactile keycaps"
                  }
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2 px-1.5 text-[11px] whitespace-nowrap">
                <span className="font-medium">
                  {isZh
                    ? "SORA C2 素烧陶瓷旋钮分控实拍"
                    : "Sora C2 Matte Ceramic Rotary Unit"}
                </span>
                <span
                  className="font-mono tabular-nums"
                  style={{ color: palette.muted }}
                >
                  {isZh ? "±0.2°C 磁编阻尼" : "±0.2°C Hall Detent"}
                </span>
              </div>
            </div>
          </div>

          {/* Right 6 Columns: Live Tactile Wall Console (Recessed Wells + Convex Keycaps) */}
          <div
            className="flex flex-col justify-between gap-4 overflow-hidden border p-5 @3xl:col-span-6 @4xl:p-6"
            style={faceplateStyle}
          >
            {/* Top Recessed 4-Zone Selector Channel */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold">
                  {isZh ? "房间微气候物理分区" : "Architectural Zone Channel"}
                </span>
                <span
                  className="font-mono text-[11px] whitespace-nowrap tabular-nums"
                  style={{ color: palette.muted }}
                >
                  {isZh ? activeZone.floorArea.zh : activeZone.floorArea.en}
                </span>
              </div>

              <div
                className="grid grid-cols-4 gap-1.5 border p-1.5"
                style={recessedWellStyle}
              >
                {CLIMATE_ZONES.map((zone) => {
                  const selected = zone.id === activeZone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => handleSelectZone(zone.id)}
                      className="cursor-pointer border px-2 py-2 text-center text-xs font-semibold whitespace-nowrap transition-all active:translate-y-[1px]"
                      style={
                        selected
                          ? raisedKeycapStyle
                          : {
                              backgroundColor: "transparent",
                              borderColor: "transparent",
                              color: palette.muted,
                              borderRadius: `${p.ctrlRadiusPx}px`
                            }
                      }
                    >
                      {isZh ? zone.name.zh : zone.name.en}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Central Recessed E-Paper Readout Well + Sculpted +/- Keycaps */}
            <div
              className="flex flex-col gap-3.5 border p-4"
              style={recessedWellStyle}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] whitespace-nowrap">
                <span
                  className="inline-flex items-center gap-1.5 font-medium"
                  style={{ color: p.accentText }}
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: p.signalBg }}
                  />
                  {isZh
                    ? `辐射恒温运行 · ${activeScene.label.zh}`
                    : `Radiant Active · ${activeScene.label.en}`}
                </span>
                <span
                  className="font-mono tabular-nums"
                  style={{ color: palette.muted }}
                >
                  {isZh ? "步进 0.5°C" : "0.5°C Detent"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                {/* Tactile Minus Keycap */}
                <button
                  type="button"
                  aria-label={isZh ? "调低目标温度" : "Decrease target temperature"}
                  onClick={() =>
                    setManualOffsetC((prev) => Math.max(-4, prev - 0.5))
                  }
                  className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center border transition-transform active:translate-y-[1px] @4xl:h-14 @4xl:w-14"
                  style={raisedKeycapStyle}
                >
                  <Minus className="h-4 w-4" />
                </button>

                {/* Central Digital Setpoint */}
                <div className="flex flex-col items-center text-center">
                  <span
                    className="text-[11px] font-medium whitespace-nowrap"
                    style={{ color: palette.muted }}
                  >
                    {isZh ? "目标体感温度" : "Target Comfort Setpoint"}
                  </span>
                  <div className="mt-0.5 font-mono text-3xl font-semibold tracking-tight whitespace-nowrap tabular-nums @4xl:text-4xl">
                    {computedSetpointC.toFixed(1)}°C
                  </div>
                </div>

                {/* Tactile Plus Keycap */}
                <button
                  type="button"
                  aria-label={isZh ? "调高目标温度" : "Increase target temperature"}
                  onClick={() =>
                    setManualOffsetC((prev) => Math.min(4, prev + 0.5))
                  }
                  className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center border transition-transform active:translate-y-[1px] @4xl:h-14 @4xl:w-14"
                  style={raisedKeycapStyle}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {/* 3 Recessed Psychrometric Sensor Pills */}
              <div
                className="grid grid-cols-3 gap-2 border-t pt-3 text-center"
                style={{ borderColor: palette.border }}
              >
                <div className="flex flex-col gap-0.5 whitespace-nowrap">
                  <span
                    className="inline-flex items-center justify-center gap-1 text-[11px]"
                    style={{ color: palette.muted }}
                  >
                    <Droplets className="h-3 w-3 shrink-0" />
                    {isZh ? "相对湿度" : "Humidity"}
                  </span>
                  <span className="font-mono text-xs font-semibold tabular-nums">
                    {activeZone.humidityPct}% RH
                  </span>
                </div>

                <div className="flex flex-col gap-0.5 whitespace-nowrap">
                  <span
                    className="inline-flex items-center justify-center gap-1 text-[11px]"
                    style={{ color: palette.muted }}
                  >
                    <Wind className="h-3 w-3 shrink-0" />
                    {isZh ? "室内 CO₂" : "CO₂ Level"}
                  </span>
                  <span className="font-mono text-xs font-semibold tabular-nums">
                    {activeZone.co2Ppm} ppm
                  </span>
                </div>

                <div className="flex flex-col gap-0.5 whitespace-nowrap">
                  <span
                    className="inline-flex items-center justify-center gap-1 text-[11px]"
                    style={{ color: palette.muted }}
                  >
                    <SunMedium className="h-3 w-3 shrink-0" />
                    {isZh ? "节律色温" : "Circadian"}
                  </span>
                  <span className="font-mono text-xs font-semibold tabular-nums">
                    {activeScene.kelvin}K
                  </span>
                </div>
              </div>
            </div>

            {/* 4 Sculpted Ergonomic Scene Keycaps */}
            <div ref={scenesRef}>
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-semibold">
                  {isZh ? "四键微浮雕场景直达" : "Sculpted Scene Keycaps"}
                </span>
                {manualOffsetC !== 0 && (
                  <button
                    type="button"
                    onClick={() => setManualOffsetC(0)}
                    className="cursor-pointer text-[11px] font-medium underline-offset-2 hover:underline"
                    style={{ color: p.accentText }}
                  >
                    {isZh ? "恢复场景基准温" : "Reset Offset"}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {TACTILE_SCENES.map((scene) => {
                  const selected = scene.id === activeScene.id;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => handleSelectScene(scene.id)}
                      className="flex cursor-pointer flex-col items-start gap-1 border p-3 text-left transition-all active:translate-y-[1px]"
                      style={selected ? primaryKeycapStyle : raisedKeycapStyle}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-xs font-semibold whitespace-nowrap">
                          {isZh ? scene.label.zh : scene.label.en}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{
                            backgroundColor: selected
                              ? p.actionFg
                              : palette.border
                          }}
                        />
                      </div>
                      <span
                        className="line-clamp-1 text-[11px]"
                        style={{
                          color: selected ? p.actionFg : palette.muted,
                          opacity: selected ? 0.9 : 1
                        }}
                      >
                        {isZh ? scene.detail.zh : scene.detail.en}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Enthalpy Fresh-Air Detent Rail & Dew-Point ProtectionSwitches */}
        <div
          ref={airflowRef}
          className="grid grid-cols-1 gap-6 @3xl:grid-cols-12"
        >
          {/* Left 7 Columns: 4-Stage Tactile Airflow Damper Track */}
          <section
            className="flex flex-col justify-between gap-4 overflow-hidden border p-5 @3xl:col-span-7 @3xl:p-6"
            style={faceplateStyle}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2
                  className="text-lg font-semibold tracking-tight"
                  style={{ fontFamily: p.fontDisplayCss }}
                >
                  {isZh
                    ? "全热除湿新风四档阻尼滑槽"
                    : "4-Detent Enthalpy Fresh-Air Damper"}
                </h2>
                <p className="mt-1 text-xs" style={{ color: palette.muted }}>
                  {isZh
                    ? "内凹轨道承载四档风阀键帽，切换档位实时调整换气风量与消音风道声压。"
                    : "Recessed track housing four tactile damper detents—balancing fresh air exchange against whisper duct acoustics."}
                </p>
              </div>

              <span
                className="border px-2.5 py-1 font-mono text-xs font-semibold whitespace-nowrap tabular-nums"
                style={recessedWellStyle}
              >
                {stageFlowM3h} m³/h · {stageNoiseDba} dBA
              </span>
            </div>

            {/* Recessed Track Well with 4 Detent Keycaps */}
            <div
              className="grid grid-cols-4 gap-2 border p-2"
              style={recessedWellStyle}
            >
              {(
                [
                  { stage: 1, zh: "1 档 · 睡眠", en: "1 · Whisper" },
                  { stage: 2, zh: "2 档 · 巡航", en: "2 · Cruise" },
                  { stage: 3, zh: "3 档 · 焕新", en: "3 · Purge" },
                  { stage: 4, zh: "4 档 · 强排", en: "4 · Boost" }
                ] as const
              ).map((item) => {
                const active = airflowStage === item.stage;
                return (
                  <button
                    key={item.stage}
                    type="button"
                    onClick={() => setAirflowStage(item.stage)}
                    className="cursor-pointer border px-2 py-2.5 text-center text-xs font-semibold whitespace-nowrap transition-all active:translate-y-[1px]"
                    style={active ? primaryKeycapStyle : raisedKeycapStyle}
                  >
                    {isZh ? item.zh : item.en}
                  </button>
                );
              })}
            </div>

            {/* Recessed Acoustic & Filter Bar */}
            <div className="grid grid-cols-1 gap-3 @xl:grid-cols-2">
              <div
                className="flex items-center justify-between gap-3 border px-3.5 py-3"
                style={recessedWellStyle}
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold">
                    {isZh ? "毛细管露点防结露锁" : "Radiant Dew-Point Guard"}
                  </div>
                  <div
                    className="mt-0.5 truncate text-[11px]"
                    style={{ color: palette.muted }}
                  >
                    {isZh ? "安全余量 +3.4°C" : "Safety margin +3.4°C"}
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={dewGuardOn}
                  onClick={() => setDewGuardOn((v) => !v)}
                  className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 transition-colors"
                  style={{
                    ...recessedWellStyle,
                    borderRadius: "999px",
                    backgroundColor: dewGuardOn ? p.actionBg : palette.canvas
                  }}
                >
                  <span
                    className="h-4 w-4 rounded-full transition-transform"
                    style={{
                      backgroundColor: dewGuardOn
                        ? p.actionFg
                        : palette.elevated,
                      boxShadow: "0 1px 3px rgba(0, 0, 0, 0.28)",
                      transform: dewGuardOn
                        ? "translateX(20px)"
                        : "translateX(2px)"
                    }}
                  />
                </button>
              </div>

              <div
                className="flex items-center justify-between gap-3 border px-3.5 py-3"
                style={recessedWellStyle}
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold">
                    {isZh ? "春秋季免热损旁通阀" : "Free-Cooling Bypass"}
                  </div>
                  <div
                    className="mt-0.5 truncate text-[11px]"
                    style={{ color: palette.muted }}
                  >
                    {isZh ? "引入户外洁净凉风" : "Direct outdoor intake"}
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={freeBypassOn}
                  onClick={() => setFreeBypassOn((v) => !v)}
                  className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 transition-colors"
                  style={{
                    ...recessedWellStyle,
                    borderRadius: "999px",
                    backgroundColor: freeBypassOn ? p.actionBg : palette.canvas
                  }}
                >
                  <span
                    className="h-4 w-4 rounded-full transition-transform"
                    style={{
                      backgroundColor: freeBypassOn
                        ? p.actionFg
                        : palette.elevated,
                      boxShadow: "0 1px 3px rgba(0, 0, 0, 0.28)",
                      transform: freeBypassOn
                        ? "translateX(20px)"
                        : "translateX(2px)"
                    }}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* Right 5 Columns: Whole-Residence Zone Telemetry Well */}
          <section
            className="flex flex-col justify-between gap-4 overflow-hidden border p-5 @3xl:col-span-5 @3xl:p-6"
            style={faceplateStyle}
          >
            <div>
              <h2
                className="text-lg font-semibold tracking-tight"
                style={{ fontFamily: p.fontDisplayCss }}
              >
                {isZh ? "全屋微气候巡检读数槽" : "Whole-Home Sensor Readouts"}
              </h2>
              <p className="mt-1 text-xs" style={{ color: palette.muted }}>
                {isZh
                  ? "四处建筑空间温湿与声压实测，点击任意行可切回主控台调温。"
                  : "Live psychrometric & acoustic telemetry—tap any room to focus console."}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              {CLIMATE_ZONES.map((zone) => {
                const isFocused = zone.id === activeZone.id;
                const isDoorOpen = zone.id === "pavilion";
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => handleSelectZone(zone.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 border px-3.5 py-2.5 text-left transition-all active:translate-y-[1px]"
                    style={isFocused ? raisedKeycapStyle : recessedWellStyle}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{
                          backgroundColor: isDoorOpen
                            ? warmAmberDot
                            : positiveDot
                        }}
                      />
                      <div>
                        <div className="text-xs font-semibold">
                          {isZh ? zone.name.zh : zone.name.en}
                        </div>
                        <div
                          className="text-[11px]"
                          style={{ color: palette.muted }}
                        >
                          {zone.co2Ppm} ppm · {zone.noiseDba} dBA
                        </div>
                      </div>
                    </div>

                    <div className="text-right font-mono text-xs font-semibold whitespace-nowrap tabular-nums">
                      <div>{zone.baseTempC.toFixed(1)}°C</div>
                      <div
                        className="text-[11px] font-normal"
                        style={{ color: palette.muted }}
                      >
                        {zone.humidityPct}% RH
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Section 3: Ceramic Wall Hardware Configurator & Bus Manifest */}
        <section
          ref={hardwareRef}
          className="overflow-hidden border p-5 @3xl:p-6"
          style={faceplateStyle}
        >
          <div
            className="flex flex-wrap items-end justify-between gap-4 border-b pb-4"
            style={{ borderColor: palette.border }}
          >
            <div>
              <h2
                className="text-lg font-semibold tracking-tight @3xl:text-xl"
                style={{ fontFamily: p.fontDisplayCss }}
              >
                {isZh
                  ? "墙面素烧陶瓷硬件选配与总线负荷清单"
                  : "Ceramic Wall Hardware & KNX Bus Configurator"}
              </h2>
              <p className="mt-1 text-xs" style={{ color: palette.muted }}>
                {isZh
                  ? "兼容国标 86 型与欧标双联底盒，按房间数量增减面板即可实时核算低压总线电流。"
                  : "Retrofits standard 86mm and EU gang boxes—step quantities to size 24V KNX bus load."}
              </p>
            </div>

            <span
              className="border px-3 py-1 font-mono text-xs whitespace-nowrap tabular-nums"
              style={recessedWellStyle}
            >
              {isZh
                ? `共 ${totalUnits} 台节点 · 总线负载 ${totalBusMa} mA`
                : `${totalUnits} Bus Nodes · Load ${totalBusMa} mA`}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 @3xl:grid-cols-12">
            {/* Hardware Rows */}
            <div className="flex flex-col gap-3 @3xl:col-span-8">
              {CERAMIC_HARDWARE_UNITS.map((unit) => {
                const qty = unitCounts[unit.id] ?? 0;
                return (
                  <div
                    key={unit.id}
                    className="flex flex-wrap items-center justify-between gap-3 border p-3.5"
                    style={recessedWellStyle}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="border px-2 py-0.5 font-mono text-[11px] font-semibold"
                          style={raisedKeycapStyle}
                        >
                          {unit.modelCode}
                        </span>
                        <span className="text-xs font-semibold">
                          {isZh ? unit.title.zh : unit.title.en}
                        </span>
                      </div>
                      <div
                        className="mt-1 text-[11px]"
                        style={{ color: palette.muted }}
                      >
                        {isZh ? unit.finishSpec.zh : unit.finishSpec.en} ·{" "}
                        <span className="font-mono">{unit.dimensions}</span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="font-mono text-xs font-semibold whitespace-nowrap tabular-nums">
                        {isZh
                          ? `¥${unit.priceCny.toLocaleString("en-US")}`
                          : `$${unit.priceUsd.toLocaleString("en-US")}`}
                      </span>

                      {/* Tactile Keycap Stepper */}
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          aria-label={isZh ? "减少台数" : "Decrease quantity"}
                          onClick={() => adjustUnitCount(unit.id, -1)}
                          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center border transition-transform active:translate-y-[1px]"
                          style={raisedKeycapStyle}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center font-mono text-xs font-semibold tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label={isZh ? "增加台数" : "Increase quantity"}
                          onClick={() => adjustUnitCount(unit.id, 1)}
                          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center border transition-transform active:translate-y-[1px]"
                          style={raisedKeycapStyle}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right 4 Columns: Project Summary & Tactile Confirmation Keycap */}
            <div
              className="flex flex-col justify-between gap-4 border p-4 @3xl:col-span-4"
              style={recessedWellStyle}
            >
              <div className="flex flex-col gap-2">
                <span
                  className="text-xs font-medium"
                  style={{ color: palette.muted }}
                >
                  {isZh
                    ? "全屋硬件与校准交付预估"
                    : "Estimated Hardware & Commissioning"}
                </span>
                <div className="font-mono text-2xl font-semibold tracking-tight whitespace-nowrap tabular-nums @4xl:text-3xl">
                  {isZh
                    ? `¥${totalCny.toLocaleString("en-US")}`
                    : `$${totalUsd.toLocaleString("en-US")}`}
                </div>
                <p
                  className="text-[11px] leading-relaxed"
                  style={{ color: palette.muted }}
                >
                  {isZh
                    ? "含施工阶段底盒预埋指导、KNX 总线拓扑图定制与全屋露点探头现场标定。"
                    : "Includes pre-wire backbox CAD templates, KNX bus topology diagram, and on-site sensor calibration."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setManifestLocked((v) => !v)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 border px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-transform active:translate-y-[1px]"
                style={primaryKeycapStyle}
              >
                {manifestLocked ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    {isZh
                      ? "已生成工程清单 · SR-8820"
                      : "Manifest Ready · SR-8820"}
                  </>
                ) : isZh ? (
                  "锁定配置并预约声学热工勘测"
                ) : (
                  "Lock Manifest & Book Site Survey"
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Quiet Industrial Footer */}
        <footer
          className="flex flex-wrap items-center justify-between gap-3 border-t pt-5 text-xs"
          style={{ borderColor: palette.border, color: palette.muted }}
        >
          <span>
            {isZh
              ? "© 2026 Sora Architectural Climate · 素岚建筑微气候硬件实验室"
              : "© 2026 Sora Architectural Climate · Matte Ceramic Hardware Lab"}
          </span>
          <span className="font-mono text-[11px]">
            KNX TP1 Certified · Matter 1.4 · IP42 Porcelain
          </span>
        </footer>
      </div>
    </div>
  );
}
