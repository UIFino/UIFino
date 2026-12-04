"use client";

import { useState, type CSSProperties } from "react";
import { Compass, Crosshair, Navigation, Radio, ShieldAlert } from "lucide-react";
import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";
import { GAIN_MODES, RADAR_CONTACTS, SORTIE_LEGS, type RadarContact } from "./data";

function polarToSvg(bearingDeg: number, rangeNm: number, maxRangeNm: number) {
  const clampedRatio = Math.min(0.92, Math.max(0.12, rangeNm / maxRangeNm));
  const rad = ((bearingDeg - 90) * Math.PI) / 180;
  const r = clampedRatio * 118;
  return {
    x: 150 + Math.cos(rad) * r,
    y: 150 + Math.sin(rad) * r
  };
}

export function AmberRadarShowcase({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";

  const [rangeScaleNm, setRangeScaleNm] = useState<6 | 12 | 24>(12);
  const [selectedContactId, setSelectedContactId] = useState<RadarContact["id"]>("pylon");
  const [gainModeId, setGainModeId] = useState<(typeof GAIN_MODES)[number]["id"]>("wire");
  const [squawkSar, setSquawkSar] = useState<boolean>(true);

  const activeContact =
    RADAR_CONTACTS.find((c) => c.id === selectedContactId) ?? RADAR_CONTACTS[0]!;
  const activeGain = GAIN_MODES.find((g) => g.id === gainModeId) ?? GAIN_MODES[0]!;

  const panelStyle: CSSProperties = {
    backgroundColor: palette.surface,
    border: `1px solid ${palette.border}`,
    borderRadius: `${p.cardRadiusPx}px`,
    boxShadow: p.cardShadow
  };

  const scopeAmber = isDark ? palette.accent : "#B85600";
  const scopeRingStroke = isDark ? "rgba(255, 176, 32, 0.24)" : "rgba(184, 86, 0, 0.24)";
  const scopeGridBg = isDark ? "#0A0907" : "#14120E";

  return (
    <div
      className="flex min-h-full w-full shrink-0 flex-1 flex-col font-mono"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink
      }}
    >
      <div className="mx-auto flex w-full max-w-[1220px] flex-1 flex-col gap-6 px-4 py-5 @3xl:gap-8 @3xl:px-8 @3xl:py-7">
        <header
          className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 @3xl:px-5"
          style={panelStyle}
        >
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex h-7 items-center gap-1.5 px-2.5 text-[12px] font-bold tracking-[0.08em]"
                style={{
                  backgroundColor: p.signalBg,
                  color: p.signalFg,
                  borderRadius: `${p.badgeRadiusPx}px`
                }}
              >
                <Compass className="h-3.5 w-3.5" />
                KESTREL
              </span>
              <span className="hidden text-[12px] font-semibold @sm:inline">
                {isZh ? "游隼低空航电" : "Alpine Avionics"}
              </span>
            </div>

            <nav
              className="hidden items-center gap-5 text-[12px] @3xl:flex"
              style={{ color: palette.muted }}
            >
              <span style={{ color: palette.ink, fontWeight: 700 }}>
                {isZh ? "系统" : "Systems"}
              </span>
              <span>{isZh ? "航电舱" : "Cockpit"}</span>
              <span>{isZh ? "适航手册" : "Manuals"}</span>
              <span>{isZh ? "机队支持" : "Support"}</span>
            </nav>
          </div>

          <button
            type="button"
            onClick={() => setSquawkSar((v) => !v)}
            className="inline-flex h-8 cursor-pointer items-center gap-2 px-3 text-[11.5px] font-semibold tabular-nums transition-colors"
            style={{
              backgroundColor: squawkSar ? p.accentSoft : palette.elevated,
              color: squawkSar ? p.accentText : palette.ink,
              border: `1px solid ${squawkSar ? p.accentBorder : palette.border}`,
              borderRadius: `${p.ctrlRadiusPx}px`
            }}
          >
            <Radio className="h-3.5 w-3.5" />
            <span>
              {squawkSar
                ? isZh
                  ? "XPDR 7700 · 搜救优先锁频"
                  : "XPDR 7700 · SAR PRIORITY"
                : isZh
                  ? "XPDR 1200 · 常规目视巡航"
                  : "XPDR 1200 · VFR CRUISE"}
            </span>
          </button>
        </header>

        <section className="overflow-hidden" style={panelStyle}>
          <div className="grid grid-cols-1 @3xl:grid-cols-[1.06fr_0.94fr]">
            <div className="flex flex-col justify-between gap-6 p-5 @3xl:p-7">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2.5 text-[11px]">
                  <span
                    className="px-2 py-0.5 font-bold"
                    style={{
                      backgroundColor: p.accentSoft,
                      color: p.accentText,
                      border: `1px solid ${p.accentBorder}`,
                      borderRadius: `${p.badgeRadiusPx}px`
                    }}
                  >
                    94 GHZ W-BAND RADAR
                  </span>
                  <span style={{ color: palette.muted }}>
                    {isZh ? "DO-160G 极寒结冰适航认证" : "DO-160G Arctic Icing Certified"}
                  </span>
                </div>

                <h1 className="text-[25px] leading-[1.2] font-bold tracking-[-0.03em] @3xl:text-[34px]">
                  {isZh
                    ? "穿透零能见度暴雪峡谷，提前锁定每一根跨谷钢缆与山脊切变。"
                    : "See every catenary wire and ridge rotor through zero-visibility alpine whiteout."}
                </h1>

                <p className="text-[13px] leading-[1.68]" style={{ color: palette.muted }}>
                  {isZh
                    ? "专为山地医疗救援与极地科考直升机打造的 94 GHz 毫米波前视雷达与暗夜护目暖琥珀显示终端，不眩光、不夺夜视力。"
                    : "Purpose-built 94 GHz forward terrain radar paired with night-vision-preserving phosphor amber cockpit instrumentation."}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 border-t pt-4" style={{ borderColor: palette.border }}>
                {[
                  {
                    k: isZh ? "线缆探测距离" : "WIRE RANGE",
                    v: "3.4 NM"
                  },
                  {
                    k: isZh ? "方位角分辨率" : "AZIMUTH RES",
                    v: activeGain.beamWidth
                  },
                  {
                    k: isZh ? "扫描刷新帧率" : "SWEEP RATE",
                    v: "15 Hz"
                  }
                ].map((stat) => (
                  <div
                    key={stat.k}
                    className="p-2.5"
                    style={{
                      backgroundColor: palette.elevated,
                      border: `1px solid ${palette.border}`,
                      borderRadius: `${p.ctrlRadiusPx}px`
                    }}
                  >
                    <div className="text-[10.5px]" style={{ color: palette.muted }}>
                      {stat.k}
                    </div>
                    <div
                      className="mt-1 text-[16px] font-bold tabular-nums"
                      style={{ color: p.accentText }}
                    >
                      {stat.v}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setRangeScaleNm((prev) => (prev === 6 ? 12 : prev === 12 ? 24 : 6))
                  }
                  className="inline-flex h-10 cursor-pointer items-center gap-2 px-4 text-[12.5px] font-bold transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: p.actionBg,
                    color: p.actionFg,
                    border: `1px solid ${p.actionBg}`,
                    borderRadius: `${p.ctrlRadiusPx}px`
                  }}
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>
                    {isZh ? "申请机载挂飞实测" : "Request Flight-Deck Demo"}
                  </span>
                </button>

                <span className="text-[11.5px] tabular-nums" style={{ color: palette.muted }}>
                  {isZh
                    ? `当前量程环：${rangeScaleNm} 海里 · 增益：${activeGain.prfKhz}`
                    : `Scale: ${rangeScaleNm} NM · PRF: ${activeGain.prfKhz}`}
                </span>
              </div>
            </div>

            <div
              className="relative flex flex-col justify-between overflow-hidden border-t p-5 @3xl:border-t-0 @3xl:border-l @3xl:p-6"
              style={{
                borderColor: palette.border,
                backgroundColor: "#080807",
                color: "#F6F1E7"
              }}
            >
              <div className="flex items-center justify-between text-[11px]" style={{ color: "#9E937E" }}>
                <span>KR-94 GERMANIUM RADOME UNIT</span>
                <span style={{ color: "#FFB020" }}>● TX LOCKED</span>
              </div>

              <div className="relative my-3 overflow-hidden" style={{ borderRadius: `${Math.max(0, p.cardRadiusPx - 2)}px` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/styles/amber-radar/hero-radar-transceiver.png"
                  alt={isZh ? "游隼 94GHz 锗透镜毫米波雷达头" : "Kestrel 94GHz germanium lens radar transceiver"}
                  className="block aspect-[16/9] w-full object-cover"
                />
              </div>

              <div className="flex items-center justify-between border-t border-[#262118] pt-3 text-[11px] tabular-nums">
                <span style={{ color: "#9E937E" }}>
                  {isZh ? "密封氮气舱温：-42°C 至 +70°C" : "N2 Purged Housing: -42°C to +70°C"}
                </span>
                <span style={{ color: "#FFB020" }}>MASS 3.8 KG</span>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-5 @3xl:grid-cols-[0.95fr_1.05fr]">
          <div className="flex flex-col justify-between gap-4 overflow-hidden p-5" style={panelStyle}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Crosshair className="h-4 w-4" style={{ color: p.accentText }} />
                <span className="text-[13.5px] font-bold">
                  {isZh ? "极坐标前视方位扫描盘" : "Polar Azimuth Forward Scope"}
                </span>
              </div>

              <div className="flex items-center gap-1">
                {([6, 12, 24] as const).map((nm) => (
                  <button
                    key={nm}
                    type="button"
                    onClick={() => setRangeScaleNm(nm)}
                    className="cursor-pointer px-2 py-0.5 text-[11px] font-bold tabular-nums"
                    style={{
                      backgroundColor: rangeScaleNm === nm ? p.signalBg : palette.elevated,
                      color: rangeScaleNm === nm ? p.signalFg : palette.muted,
                      border: `1px solid ${rangeScaleNm === nm ? p.signalBg : palette.border}`,
                      borderRadius: `${p.ctrlRadiusPx}px`
                    }}
                  >
                    {nm}NM
                  </button>
                ))}
              </div>
            </div>

            <div
              className="relative flex items-center justify-center overflow-hidden p-4"
              style={{
                backgroundColor: scopeGridBg,
                border: `1px solid ${isDark ? palette.border : "#2E291F"}`,
                borderRadius: `${Math.max(0, p.cardRadiusPx - 2)}px`
              }}
            >
              <svg viewBox="0 0 300 300" className="h-[250px] w-[250px] select-none">
                <defs>
                  <radialGradient id="amberSweepGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFB020" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#FFB020" stopOpacity="0.02" />
                  </radialGradient>
                </defs>

                <circle cx="150" cy="150" r="122" fill="url(#amberSweepGrad)" stroke={scopeRingStroke} strokeWidth="1" />
                <circle cx="150" cy="150" r="82" fill="none" stroke={scopeRingStroke} strokeDasharray="3 3" strokeWidth="1" />
                <circle cx="150" cy="150" r="42" fill="none" stroke={scopeRingStroke} strokeWidth="1" />
                <line x1="150" y1="22" x2="150" y2="278" stroke={scopeRingStroke} strokeWidth="1" />
                <line x1="22" y1="150" x2="278" y2="150" stroke={scopeRingStroke} strokeWidth="1" />

                <path
                  d="M 150 150 L 96 42 A 120 120 0 0 1 212 48 Z"
                  fill="rgba(255, 176, 32, 0.14)"
                />

                <text x="150" y="17" textAnchor="middle" fill="#FFB020" fontSize="9.5" fontWeight="700">
                  HDG 360°
                </text>
                <text x="285" y="153" textAnchor="end" fill="#9E937E" fontSize="8.5">
                  090°
                </text>
                <text x="15" y="153" textAnchor="start" fill="#9E937E" fontSize="8.5">
                  270°
                </text>

                {RADAR_CONTACTS.map((c) => {
                  const pt = polarToSvg(c.bearingDeg, c.rangeNm, rangeScaleNm);
                  const locked = c.id === selectedContactId;
                  const blipColor = c.severity === "caution" ? "#FFB020" : "#F6F1E7";
                  return (
                    <g
                      key={c.id}
                      onClick={() => setSelectedContactId(c.id)}
                      className="cursor-pointer"
                    >
                      {locked ? (
                        <>
                          <rect
                            x={pt.x - 11}
                            y={pt.y - 11}
                            width="22"
                            height="22"
                            fill="none"
                            stroke="#FFB020"
                            strokeWidth="1.5"
                          />
                          <line
                            x1="150"
                            y1="150"
                            x2={pt.x}
                            y2={pt.y}
                            stroke="#FFB020"
                            strokeDasharray="2 2"
                            strokeWidth="1"
                          />
                        </>
                      ) : null}
                      <circle cx={pt.x} cy={pt.y} r={locked ? 4.5 : 3.5} fill={blipColor} />
                      <text
                        x={pt.x + 8}
                        y={pt.y - 6}
                        fill={locked ? "#FFB020" : "#D6CCB8"}
                        fontSize="8.5"
                        fontWeight="700"
                      >
                        {c.callsign}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex items-center justify-between text-[11.5px] tabular-nums" style={{ color: palette.muted }}>
              <span>
                {isZh ? `锁定回波：${activeContact.callsign}` : `Locked: ${activeContact.callsign}`}
              </span>
              <span style={{ color: scopeAmber }}>
                BRG {activeContact.bearingDeg}° · RNG {activeContact.rangeNm} NM
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 overflow-hidden p-5" style={panelStyle}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13.5px] font-bold">
                {isZh ? "回波目标解算与避障指引" : "Target Telemetry & Clearance Vector"}
              </span>
              <span className="text-[11px]" style={{ color: palette.muted }}>
                {isZh ? "点选任一目标切换" : "Click row to lock reticle"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {RADAR_CONTACTS.map((c) => {
                const locked = c.id === selectedContactId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedContactId(c.id)}
                    className="flex cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors"
                    style={{
                      backgroundColor: locked ? p.accentSoft : palette.elevated,
                      border: `1px solid ${locked ? palette.accent : palette.border}`,
                      borderRadius: `${p.ctrlRadiusPx}px`
                    }}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[11.5px] font-bold" style={{ color: p.accentText }}>
                          {c.callsign}
                        </span>
                        <span className="truncate text-[12.5px] font-semibold">
                          {isZh ? c.label.zh : c.label.en}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[11px]" style={{ color: palette.muted }}>
                        {isZh ? c.category.zh : c.category.en}
                      </div>
                    </div>

                    <div className="shrink-0 text-right text-[11.5px] tabular-nums">
                      <div className="font-bold">
                        {c.bearingDeg}° / {c.rangeNm} NM
                      </div>
                      <div style={{ color: palette.muted }}>
                        {c.relAltFt} · {c.closureKt}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              className="flex items-start gap-2.5 p-3.5 text-[12px] leading-[1.55]"
              style={{
                backgroundColor: palette.elevated,
                border: `1px solid ${p.accentBorder}`,
                borderRadius: `${p.ctrlRadiusPx}px`
              }}
            >
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" style={{ color: p.accentText }} />
              <div>
                <div className="font-bold" style={{ color: p.accentText }}>
                  {isZh ? `${activeContact.callsign} 领航解算建议` : `${activeContact.callsign} Flight Advisory`}
                </div>
                <p className="mt-0.5" style={{ color: palette.ink }}>
                  {isZh ? activeContact.actionNote.zh : activeContact.actionNote.en}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-5 @3xl:grid-cols-[0.88fr_1.12fr]">
          <div className="flex flex-col justify-between gap-4 overflow-hidden p-5" style={panelStyle}>
            <div className="flex items-center justify-between">
              <span className="text-[13.5px] font-bold">
                {isZh ? "盲操阻尼波段旋钮" : "Tactile Detent Gain Selector"}
              </span>
              <span className="text-[11px] tabular-nums" style={{ color: p.accentText }}>
                CLUTTER {activeGain.clutterDb}
              </span>
            </div>

            <div
              className="overflow-hidden"
              style={{
                borderRadius: `${Math.max(0, p.cardRadiusPx - 2)}px`,
                backgroundColor: "#11100D"
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/styles/amber-radar/cockpit-amber-rotary.png"
                alt={isZh ? "带琥珀导光环的航空旋钮" : "Knurled aviation rotary dial with amber light ring"}
                className="block aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {GAIN_MODES.map((m) => {
                const active = m.id === gainModeId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setGainModeId(m.id)}
                    className="cursor-pointer px-2.5 py-2 text-left text-[11.5px] font-semibold"
                    style={{
                      backgroundColor: active ? p.signalBg : palette.elevated,
                      color: active ? p.signalFg : palette.ink,
                      border: `1px solid ${active ? p.signalBg : palette.border}`,
                      borderRadius: `${p.ctrlRadiusPx}px`
                    }}
                  >
                    {isZh ? m.label.zh : m.label.en}
                  </button>
                );
              })}
            </div>

            <p className="text-[12px] leading-[1.55]" style={{ color: palette.muted }}>
              {isZh ? activeGain.desc.zh : activeGain.desc.en}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4 overflow-hidden p-5" style={panelStyle}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[13.5px] font-bold">
                {isZh ? "阿尔卑斯搜救走廊航段遥测表" : "Alpine Rescue Corridor Waypoint Log"}
              </span>
              <span className="text-[11px]" style={{ color: palette.muted }}>
                QNH 1018 HPA · ISA -14°C
              </span>
            </div>

            <div
              className="overflow-hidden"
              style={{
                border: `1px solid ${palette.border}`,
                borderRadius: `${Math.max(0, p.cardRadiusPx - 2)}px`
              }}
            >
              <table className="w-full border-collapse text-left text-[12px]">
                <thead>
                  <tr
                    style={{
                      backgroundColor: palette.elevated,
                      borderBottom: `1px solid ${palette.border}`,
                      color: palette.muted
                    }}
                  >
                    <th className="px-3 py-2.5 font-semibold">{isZh ? "航路点" : "WAYPOINT"}</th>
                    <th className="px-3 py-2.5 font-semibold">{isZh ? "峡谷扇区" : "SECTOR"}</th>
                    <th className="px-3 py-2.5 text-right font-semibold">{isZh ? "真高" : "ELEV"}</th>
                    <th className="px-3 py-2.5 text-right font-semibold">{isZh ? "实测风" : "WIND"}</th>
                    <th className="px-3 py-2.5 text-right font-semibold">{isZh ? "状态" : "STATE"}</th>
                  </tr>
                </thead>
                <tbody>
                  {SORTIE_LEGS.map((leg, idx) => (
                    <tr
                      key={leg.wp}
                      style={{
                        borderTop: idx === 0 ? "none" : `1px solid ${palette.border}`
                      }}
                    >
                      <td className="px-3 py-3 font-bold tabular-nums" style={{ color: p.accentText }}>
                        {leg.wp}
                      </td>
                      <td className="px-3 py-3">{isZh ? leg.sector.zh : leg.sector.en}</td>
                      <td className="px-3 py-3 text-right tabular-nums">{leg.elev}</td>
                      <td className="px-3 py-3 text-right tabular-nums" style={{ color: palette.muted }}>
                        {leg.wind}
                      </td>
                      <td className="px-3 py-3 text-right">
                        <span
                          className="inline-block px-2 py-0.5 text-[10.5px] font-bold"
                          style={{
                            backgroundColor: idx === 1 ? p.signalBg : p.accentSoft,
                            color: idx === 1 ? p.signalFg : p.accentText,
                            borderRadius: `${p.badgeRadiusPx}px`
                          }}
                        >
                          {isZh ? leg.clearance.zh : leg.clearance.en}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[11.5px]"
              style={{ borderColor: palette.border, color: palette.muted }}
            >
              <span>
                {isZh
                  ? "支持 ARINC 429 与双冗余以太网航电总线直连"
                  : "Dual-redundant ARINC 429 & deterministic avionics bus"}
              </span>
              <span style={{ color: p.accentText }}>MTBF 18,500 HRS</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
