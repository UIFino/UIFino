"use client";

import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";
import {
  INITIAL_TELETYPE_FRAMES,
  PULSAR_TARGETS,
  type PulsarId,
  type TeletypeFrame,
  type TeletypeLevel
} from "./data";
import { PulsarPhosphorScope } from "./oscilloscope";

export function RetroTerminalShowcase({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";

  const [activePulsarId, setActivePulsarId] = useState<PulsarId>("B1937");
  const [scanlinesOn, setScanlinesOn] = useState<boolean>(true);
  const [rxStreaming, setRxStreaming] = useState<boolean>(true);
  const [logFilter, setLogFilter] = useState<TeletypeLevel>("ALL");
  const [frames, setFrames] = useState<readonly TeletypeFrame[]>(
    INITIAL_TELETYPE_FRAMES
  );
  const [cmdInput, setCmdInput] = useState<string>("");

  const observeRef = useRef<HTMLElement | null>(null);
  const bandsRef = useRef<HTMLElement | null>(null);
  const teletypeRef = useRef<HTMLElement | null>(null);
  const archiveRef = useRef<HTMLElement | null>(null);

  const activeTarget =
    PULSAR_TARGETS.find((t) => t.id === activePulsarId) ?? PULSAR_TARGETS[0]!;

  const visibleFrames =
    logFilter === "ALL"
      ? frames
      : frames.filter((item) => item.level === logFilter);

  const appendFrame = (
    level: "LOCK" | "WARN",
    module: string,
    msgZh: string,
    msgEn: string
  ) => {
    const sec = String((frames.length * 13 + 9) % 60).padStart(2, "0");
    const next: TeletypeFrame = {
      id: `f-${Date.now()}-${frames.length}`,
      utc: `14:21:${sec}Z`,
      level,
      module,
      msgZh,
      msgEn
    };
    setFrames((prev) => [...prev.slice(-6), next]);
  };

  const executeCli = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;
    const lower = trimmed.toLowerCase();

    if (lower === "clear") {
      setFrames(INITIAL_TELETYPE_FRAMES.slice(-2));
      return;
    }
    if (lower.includes("cal")) {
      appendFrame(
        "LOCK",
        "CAL-DIODE",
        `已向 ${activeTarget.bandCode} 馈源注入 10Hz 标准噪声脉冲，增益线性度 99.94%`,
        `10Hz calibration diode fired on ${activeTarget.bandCode}; linearity 99.94%`
      );
      return;
    }
    if (lower.includes("dump") || lower.includes("toa")) {
      appendFrame(
        "LOCK",
        "TEMPO2-TX",
        `${activeTarget.psrName} 到达时间电报已签发（信噪比 ${activeTarget.snrDb}）`,
        `TEMPO2 TOA packet emitted for ${activeTarget.psrName} (SNR ${activeTarget.snrDb})`
      );
      return;
    }
    if (lower.includes("slew")) {
      const nextIdx =
        (PULSAR_TARGETS.findIndex((t) => t.id === activeTarget.id) + 1) %
        PULSAR_TARGETS.length;
      const nextTarget = PULSAR_TARGETS[nextIdx] ?? PULSAR_TARGETS[0]!;
      setActivePulsarId(nextTarget.id);
      appendFrame(
        "LOCK",
        "SERVO-3X",
        `三面 16m 天线已同步转向 ${nextTarget.psrName}（${nextTarget.azEl}）`,
        `3×16m dishes slewed onto ${nextTarget.psrName} (${nextTarget.azEl})`
      );
      return;
    }

    appendFrame(
      "LOCK",
      "USR-EXEC",
      `指令 [${trimmed}] 执行完毕 · 当前跟踪源 ${activeTarget.psrName}`,
      `Executed [${trimmed}] · Active source ${activeTarget.psrName}`
    );
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!cmdInput.trim()) return;
    executeCli(cmdInput);
    setCmdInput("");
  };

  const primaryBtnStyle: CSSProperties = {
    backgroundColor: p.actionBg,
    color: p.actionFg,
    borderRadius: `${p.ctrlRadiusPx}px`
  };

  const frameBoxStyle: CSSProperties = {
    borderColor: palette.border,
    backgroundColor: palette.surface,
    borderRadius: `${p.cardRadiusPx}px`
  };

  return (
    <div
      className="relative flex min-h-full w-full shrink-0 flex-1 flex-col transition-colors duration-150"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        fontFamily:
          'var(--font-geist-mono), "SFMono-Regular", Consolas, "PingFang SC", "Microsoft YaHei", monospace'
      }}
    >
      {/* Global Subtle <3.2% CRT Scanline / Plotter Grid Texture */}
      {scanlinesOn && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage: isDark
              ? "repeating-linear-gradient(0deg, transparent 0px, transparent 2px, rgba(34,197,94,0.028) 2px, rgba(34,197,94,0.028) 4px)"
              : "repeating-linear-gradient(0deg, transparent 0px, transparent 3px, rgba(21,128,61,0.024) 3px, rgba(21,128,61,0.024) 6px)"
          }}
        />
      )}

      {/* Top Observatory Terminal Bar — Strictly Pure Top-Level Sections */}
      <header
        className="sticky top-0 z-20 border-b"
        style={{
          borderColor: palette.border,
          backgroundColor: isDark
            ? "rgba(5, 10, 6, 0.95)"
            : "rgba(239, 245, 240, 0.95)"
        }}
      >
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-4 py-3 @3xl:px-7">
          {/* Station Callsign + Cursor Block */}
          <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
            <span
              aria-hidden="true"
              className="inline-block h-3.5 w-2.5 shrink-0"
              style={{ backgroundColor: palette.accent }}
            />
            <span className="text-xs font-bold tracking-tight uppercase">
              QHT-ARRAY
            </span>
            <span
              className="hidden text-[11px] @5xl:inline"
              style={{ color: palette.muted }}
            >
              {isZh ? "[冷湖射电脉冲星阵 · 4200M]" : "[QAIDAM PULSAR TIMING · 4200M]"}
            </span>
          </div>

          {/* Pure Site-Level Monospace Navigation */}
          <nav
            aria-label={isZh ? "台站主导航" : "Observatory sections"}
            className="hidden items-center gap-5 text-xs whitespace-nowrap @2xl:flex @4xl:gap-7"
          >
            <button
              type="button"
              onClick={() =>
                observeRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="cursor-pointer hover:underline"
            >
              {isZh ? "[观测]" : "[OBSERVE]"}
            </button>
            <button
              type="button"
              onClick={() =>
                bandsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="cursor-pointer hover:underline"
            >
              {isZh ? "[频段]" : "[BANDS]"}
            </button>
            <button
              type="button"
              onClick={() =>
                teletypeRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start"
                })
              }
              className="cursor-pointer hover:underline"
            >
              {isZh ? "[电传]" : "[TELETYPE]"}
            </button>
            <button
              type="button"
              onClick={() =>
                archiveRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start"
                })
              }
              className="cursor-pointer hover:underline"
            >
              {isZh ? "[归档]" : "[ARCHIVE]"}
            </button>
          </nav>

          {/* Right UTC Clock + Receiver Link Toggle */}
          <div className="flex shrink-0 items-center gap-2.5 text-xs whitespace-nowrap">
            <button
              type="button"
              onClick={() => setScanlinesOn((prev) => !prev)}
              className="hidden cursor-pointer border px-2.5 py-1 text-[11px] @3xl:inline-block"
              style={{
                borderColor: palette.border,
                borderRadius: `${p.ctrlRadiusPx}px`,
                color: scanlinesOn ? p.accentText : palette.muted
              }}
            >
              {scanlinesOn
                ? isZh
                  ? "[栅格:开]"
                  : "[CRT:ON]"
                : isZh
                  ? "[栅格:关]"
                  : "[CRT:OFF]"}
            </button>

            <button
              type="button"
              onClick={() => setRxStreaming((prev) => !prev)}
              className="cursor-pointer px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-opacity hover:opacity-90"
              style={primaryBtnStyle}
            >
              {rxStreaming
                ? isZh
                  ? "[基带锁相中]"
                  : "[RX LOCKED]"
                : isZh
                  ? "[恢复基带]"
                  : "[RESUME RX]"}
            </button>
          </div>
        </div>
      </header>

      {/* Main Orthogonal Monospace Console Grid */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-1 flex-col gap-6 px-4 py-6 @3xl:px-7 @3xl:py-8">
        {/* SECTION 1: OBSERVATORY HERO & LIVE PULSAR PHOSPHOR SCOPE */}
        <section ref={observeRef} className="scroll-mt-16">
          <div
            className="grid grid-cols-1 overflow-hidden border @3xl:grid-cols-12"
            style={frameBoxStyle}
          >
            {/* Left 6 Cols: Monospace Briefing + Live Vector CRT Scope */}
            <div
              className="flex flex-col justify-between border-b p-5 @3xl:col-span-6 @3xl:border-r @3xl:border-b-0 @3xl:p-6"
              style={{ borderColor: palette.border }}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="font-bold" style={{ color: p.accentText }}>
                    {isZh
                      ? "[台站 38.6°N · 氢原子钟同步]"
                      : "[SITE 38.6°N · H-MASER SYNC]"}
                  </span>
                  <span style={{ color: palette.muted }}>{activeTarget.freqMhz}</span>
                </div>

                <h1 className="mt-3 text-2xl leading-[1.2] font-bold tracking-tight @2xl:text-[28px]">
                  {isZh ? (
                    <>
                      冷湖 21cm 氢谱线与
                      <br />
                      毫秒脉冲星联测终端
                    </>
                  ) : (
                    <>
                      21cm Hydrogen-Line &amp;
                      <br />
                      Pulsar Timing Console
                    </>
                  )}
                </h1>

                <p
                  className="mt-3 text-xs leading-relaxed"
                  style={{ color: palette.muted }}
                >
                  {isZh
                    ? "三面 16 米正馈抛物面于海拔 4,200 米无人荒原昼夜联测，对深空毫秒脉冲星信号执行 8192 通道实时相干消色散折叠。"
                    : "Three 16m prime-focus dishes operating at 4,200m altitude perform real-time 8192-channel coherent dedispersion on deep-space millisecond pulsars."}
                </p>

                <div className="mt-4">
                  <PulsarPhosphorScope
                    physics={p}
                    target={activeTarget}
                    scanlinesOn={scanlinesOn}
                    isZh={isZh}
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => executeCli("slew --next")}
                  className="cursor-pointer px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-opacity hover:opacity-90"
                  style={primaryBtnStyle}
                >
                  {isZh ? "[切换观测星源]" : "[SLEW NEXT SOURCE]"}
                </button>
                <button
                  type="button"
                  onClick={() => executeCli("cal --noise-diode")}
                  className="cursor-pointer border px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-colors"
                  style={{
                    borderColor: palette.border,
                    borderRadius: `${p.ctrlRadiusPx}px`,
                    color: palette.ink
                  }}
                >
                  {isZh ? "[注入 10Hz 校准脉冲]" : "[FIRE 10HZ CAL]"}
                </button>
              </div>
            </div>

            {/* Right 6 Cols: Plateau Dish Array Night Photography + Telemetry Strip */}
            <div className="flex flex-col justify-between @3xl:col-span-6">
              <div
                className="relative aspect-[16/10] w-full overflow-hidden border-b @3xl:flex-1 @3xl:aspect-auto"
                style={{ borderColor: palette.border }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/styles/retro-terminal/dish-array-night.png"
                  alt={
                    isZh
                      ? "冷湖高原夜间三面 16 米抛物面射电天线阵与绿光伺服基座"
                      : "Three high-altitude parabolic radio telescope dishes under night stars with emerald status lighting"
                  }
                  className="h-full min-h-[240px] w-full object-cover"
                />
              </div>

              {/* 3-Cell Hardware Status Readout */}
              <div className="grid grid-cols-3 text-xs">
                {[
                  {
                    kZh: "接收频点",
                    kEn: "CENTER FREQ",
                    val: activeTarget.freqMhz
                  },
                  {
                    kZh: "色散量 DM",
                    kEn: "DISPERSION",
                    val: activeTarget.dmValue
                  },
                  {
                    kZh: "天线指向",
                    kEn: "POINTING",
                    val: activeTarget.azEl.split("/")[0]?.trim() ?? "AZ 241°"
                  }
                ].map((cell, idx) => (
                  <div
                    key={cell.kEn}
                    className={`p-3.5 ${idx > 0 ? "border-l" : ""}`}
                    style={{
                      borderColor: palette.border,
                      backgroundColor: palette.elevated
                    }}
                  >
                    <div className="text-[10px]" style={{ color: palette.muted }}>
                      {isZh ? cell.kZh : cell.kEn}
                    </div>
                    <div
                      className="mt-1 truncate text-xs font-bold tabular-nums"
                      style={{ color: p.accentText }}
                    >
                      {cell.val}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: PULSAR EPHEMERIS MATRIX & PHOSPHOR HARDWARE MONITOR */}
        <section ref={bandsRef} className="scroll-mt-16">
          <div className="grid grid-cols-1 gap-6 @3xl:grid-cols-12">
            {/* Left 8 Cols: Clickable Ephemeris Target Matrix (Greenbar Paper in Light Mode) */}
            <div
              className="flex flex-col justify-between overflow-hidden border @3xl:col-span-8"
              style={frameBoxStyle}
            >
              <div>
                <div
                  className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 text-xs"
                  style={{
                    borderColor: palette.border,
                    backgroundColor: palette.elevated
                  }}
                >
                  <span className="font-bold">
                    {isZh
                      ? "┌─ 当班脉冲星星历与波段矩阵"
                      : "┌─ ACTIVE PULSAR EPHEMERIS MATRIX"}
                  </span>
                  <span style={{ color: palette.muted }}>
                    {isZh ? "点击任意星源即时转向锁定" : "SELECT ROW TO SLEW ARRAY"}
                  </span>
                </div>

                {PULSAR_TARGETS.map((item, idx) => {
                  const selected = item.id === activeTarget.id;
                  const zebraBg =
                    !isDark && idx % 2 === 1 ? palette.elevated : "transparent";
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActivePulsarId(item.id);
                        appendFrame(
                          "LOCK",
                          "EPHEM-SEL",
                          `已切换主接收通道至 ${item.psrName}（${item.freqMhz}）`,
                          `Switched primary correlator to ${item.psrName} (${item.freqMhz})`
                        );
                      }}
                      className="flex w-full cursor-pointer flex-col gap-2 border-b p-4 text-left text-xs transition-colors"
                      style={{
                        borderColor: palette.border,
                        backgroundColor: selected ? p.accentSoft : zebraBg
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-bold">
                          <span style={{ color: p.accentText }}>
                            {selected ? "[*]" : "[ ]"}
                          </span>
                          <span>{item.psrName}</span>
                          <span
                            className="text-[11px] font-normal"
                            style={{ color: palette.muted }}
                          >
                            {isZh ? item.constellationZh : item.constellationEn}
                          </span>
                        </div>
                        <span
                          className="font-bold tabular-nums"
                          style={{ color: p.accentText }}
                        >
                          {item.freqMhz} · {item.snrDb}
                        </span>
                      </div>
                      <p
                        className="text-[11px] leading-relaxed"
                        style={{ color: palette.muted }}
                      >
                        {isZh ? item.noteZh : item.noteEn}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div
                className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-[11px]"
                style={{ color: palette.muted }}
              >
                <span>
                  {isZh
                    ? "基准历元 MJD 61374 · 太阳系质心历表 DE440"
                    : "EPOCH MJD 61374 · SOLAR BARYCENTER DE440"}
                </span>
                <span>{activeTarget.azEl}</span>
              </div>
            </div>

            {/* Right 4 Cols: Recessed CRT Hardware Monitor Close-Up */}
            <div
              className="flex flex-col justify-between overflow-hidden border @3xl:col-span-4"
              style={frameBoxStyle}
            >
              <div
                className="border-b px-4 py-3 text-xs font-bold"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.elevated
                }}
              >
                {isZh ? "┌─ 机房模拟中频监视器" : "┌─ IF ANALOG MONITOR UNIT"}
              </div>

              <div className="relative aspect-square w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/styles/retro-terminal/crt-phosphor-scope.png"
                  alt={
                    isZh
                      ? "阴极射线P31绿光脉冲轮廓监视器与滚花金属增益旋钮"
                      : "P31 green phosphor oscilloscope screen with knurled rotary gain controls"
                  }
                  className="h-full w-full object-cover"
                />
              </div>

              <div
                className="border-t p-3.5 text-[11px] leading-relaxed"
                style={{ borderColor: palette.border, color: palette.muted }}
              >
                {isZh
                  ? "模拟中频支路保留纯光学 P31 磷光示波管，零数字延迟核验天线驻波与脉冲饱和度。"
                  : "Direct analog IF tap feeding a P31 phosphor CRT for zero-latency saturation checks."}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE TELETYPE CONSOLE & CLI INPUT */}
        <section ref={teletypeRef} className="scroll-mt-16">
          <div className="overflow-hidden border" style={frameBoxStyle}>
            {/* Console Header + Log Level Filter */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 text-xs"
              style={{
                borderColor: palette.border,
                backgroundColor: palette.elevated
              }}
            >
              <span className="font-bold">
                {isZh
                  ? "┌─ 实时电传报文与指令交互台 (TTY0)"
                  : "┌─ INTERACTIVE TELETYPE & COMMAND SHELL (TTY0)"}
              </span>

              <div className="flex items-center gap-1.5">
                {(["ALL", "LOCK", "WARN"] as const).map((lvl) => {
                  const active = logFilter === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setLogFilter(lvl)}
                      className="cursor-pointer border px-2 py-0.5 text-[11px] font-bold transition-colors"
                      style={{
                        borderRadius: `${p.ctrlRadiusPx}px`,
                        borderColor: active ? palette.accent : palette.border,
                        backgroundColor: active ? p.accentSoft : "transparent",
                        color: active ? p.accentText : palette.muted
                      }}
                    >
                      [{lvl}]
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Teletype Output Rows */}
            <div className="divide-y text-xs" style={{ borderColor: palette.border }}>
              {visibleFrames.map((frame, idx) => {
                const isWarn = frame.level === "WARN";
                const rowBg =
                  !isDark && idx % 2 === 1 ? palette.elevated : "transparent";
                return (
                  <div
                    key={frame.id}
                    className="grid grid-cols-12 items-baseline gap-2 px-4 py-2.5"
                    style={{
                      borderColor: palette.border,
                      backgroundColor: rowBg
                    }}
                  >
                    <span
                      className="col-span-3 text-[11px] tabular-nums @2xl:col-span-2"
                      style={{ color: palette.muted }}
                    >
                      {frame.utc}
                    </span>
                    <span
                      className="col-span-3 text-[11px] font-bold @2xl:col-span-2"
                      style={{ color: isWarn ? palette.ink : p.accentText }}
                    >
                      [{frame.module}]
                    </span>
                    <span className="col-span-6 @2xl:col-span-8">
                      {isZh ? frame.msgZh : frame.msgEn}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Quick Macro Keys + Live Command Prompt */}
            <div
              className="border-t p-4"
              style={{
                borderColor: palette.border,
                backgroundColor: palette.elevated
              }}
            >
              <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px]">
                <span style={{ color: palette.muted }}>
                  {isZh ? "快捷宏指令:" : "MACROS:"}
                </span>
                {[
                  { cmd: "slew --lock", labelZh: "[转向下一脉冲源]", labelEn: "[slew --lock]" },
                  { cmd: "cal --14k", labelZh: "[校准14K冷头]", labelEn: "[cal --14k]" },
                  { cmd: "dump --toa", labelZh: "[签发TOA电报]", labelEn: "[dump --toa]" },
                  { cmd: "clear", labelZh: "[清屏归位]", labelEn: "[clear]" }
                ].map((m) => (
                  <button
                    key={m.cmd}
                    type="button"
                    onClick={() => executeCli(m.cmd)}
                    className="cursor-pointer border px-2.5 py-1 font-bold transition-colors hover:opacity-85"
                    style={{
                      borderColor: palette.border,
                      backgroundColor: palette.surface,
                      borderRadius: `${p.ctrlRadiusPx}px`,
                      color: p.accentText
                    }}
                  >
                    {isZh ? m.labelZh : m.labelEn}
                  </button>
                ))}
              </div>

              <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
                <span className="text-xs font-bold" style={{ color: p.accentText }}>
                  qht@4200m:~$
                </span>
                <input
                  type="text"
                  value={cmdInput}
                  onChange={(e) => setCmdInput(e.target.value)}
                  placeholder={
                    isZh
                      ? "键入观测指令（如 slew / cal / dump）后回车…"
                      : "Type command (slew / cal / dump) and press Enter…"
                  }
                  className="min-w-0 flex-1 border px-3 py-1.5 text-xs outline-none"
                  style={{
                    borderColor: palette.border,
                    backgroundColor: palette.surface,
                    color: palette.ink,
                    borderRadius: `${p.ctrlRadiusPx}px`
                  }}
                />
                <button
                  type="submit"
                  className="cursor-pointer px-3.5 py-1.5 text-xs font-bold whitespace-nowrap"
                  style={primaryBtnStyle}
                >
                  {isZh ? "[发送]" : "[EXEC]"}
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* OBSERVATORY ARCHIVE FOOTER */}
        <footer
          ref={archiveRef}
          className="scroll-mt-16 overflow-hidden border px-4 py-3.5 text-[11px]"
          style={frameBoxStyle}
        >
          <div className="flex flex-col justify-between gap-2 @2xl:flex-row @2xl:items-center">
            <div>
              <span className="font-bold">QHT-ARRAY [1420.405 MHz]</span>
              <span className="mx-2" style={{ color: palette.muted }}>
                |
              </span>
              <span style={{ color: palette.muted }}>
                {isZh
                  ? "国际脉冲星测时阵协作节点 · 氢钟双冗余守时"
                  : "IPTA Timing Collaborator · Dual Active H-Maser Vault"}
              </span>
            </div>
            <div style={{ color: palette.muted }}>
              UUCP / RSYNC: archive.qht-pulsar.org
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
