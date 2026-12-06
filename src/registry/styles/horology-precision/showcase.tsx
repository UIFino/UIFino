"use client";

import { useState, type CSSProperties } from "react";
import { Award, Calendar, Check, Compass, ShieldCheck, Watch } from "lucide-react";
import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";
import {
  CASE_BESPOKE_OPTIONS,
  HOROLOGY_CALIBRES,
  REGULATION_POSITIONS,
  type HorologyCalibre
} from "./data";

export function HorologyPrecisionShowcase({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";

  const [calibreId, setCalibreId] = useState<HorologyCalibre["id"]>("vj09");
  const [posId, setPosId] = useState<(typeof REGULATION_POSITIONS)[number]["id"]>("dialUp");
  const [caseOptId, setCaseOptId] = useState<(typeof CASE_BESPOKE_OPTIONS)[number]["id"]>("rose");
  const [salonBooked, setSalonBooked] = useState<boolean>(false);

  const activeCalibre =
    HOROLOGY_CALIBRES.find((c) => c.id === calibreId) ?? HOROLOGY_CALIBRES[0]!;
  const activePos =
    REGULATION_POSITIONS.find((r) => r.id === posId) ?? REGULATION_POSITIONS[0]!;
  const activeCase =
    CASE_BESPOKE_OPTIONS.find((o) => o.id === caseOptId) ?? CASE_BESPOKE_OPTIONS[0]!;

  const totalCny = activeCalibre.allocationCny + activeCase.deltaCny;
  const totalChf = activeCalibre.allocationChf + activeCase.deltaChf;

  const salonFrameStyle: CSSProperties = {
    backgroundColor: palette.surface,
    border: `1px solid ${palette.border}`,
    borderRadius: `${p.cardRadiusPx}px`,
    boxShadow: p.cardShadow
  };

  const champagneStroke = isDark ? "rgba(223, 189, 132, 0.34)" : "rgba(124, 88, 33, 0.32)";

  return (
    <div
      className="flex min-h-full w-full shrink-0 flex-1 flex-col"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        fontFamily: p.fontBodyCss
      }}
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-7 px-4 py-5 @3xl:gap-9 @3xl:px-8 @3xl:py-8">
        <header
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-4"
          style={{ borderColor: palette.border }}
        >
          <div className="flex items-center gap-7">
            <div className="flex items-baseline gap-2.5">
              <span
                className="text-[18px] font-medium tracking-[0.16em] uppercase"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                ATELIER VALJOUX
              </span>
              <span className="hidden text-[11.5px] tracking-[0.08em] @sm:inline" style={{ color: palette.muted }}>
                {isZh ? "汝拉山谷独立制表" : "VALLÉE DE JOUX · GENÈVE"}
              </span>
            </div>

            <nav
              className="hidden items-center gap-6 text-[12.5px] tracking-[0.06em] @3xl:flex"
              style={{ color: palette.muted }}
            >
              <span style={{ color: palette.ink, fontWeight: 600 }}>
                {isZh ? "时计作品" : "Timepieces"}
              </span>
              <span>{isZh ? "自产机芯" : "Calibres"}</span>
              <span>{isZh ? "手工修饰" : "Métiers d'Art"}</span>
              <span>{isZh ? "沙龙鉴赏" : "Salons"}</span>
            </nav>
          </div>

          <span
            className="inline-flex items-center gap-2 px-3 py-1 font-mono text-[11.5px]"
            style={{
              backgroundColor: palette.elevated,
              color: p.accentText,
              border: `1px solid ${champagneStroke}`,
              borderRadius: `${p.ctrlRadiusPx}px`
            }}
          >
            <Watch className="h-3.5 w-3.5" />
            {isZh ? "年度限产 48 枚 · 独立编号" : "48 Pieces Annually · Numbered"}
          </span>
        </header>

        <section className="overflow-hidden" style={salonFrameStyle}>
          <div className="grid grid-cols-1 @3xl:grid-cols-[1.02fr_0.98fr]">
            <div className="flex flex-col justify-between gap-6 p-6 @3xl:p-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className="px-2.5 py-0.5 font-mono text-[10.5px] font-semibold tracking-[0.12em] uppercase"
                    style={{
                      backgroundColor: p.signalBg,
                      color: p.signalFg,
                      borderRadius: `${p.badgeRadiusPx}px`
                    }}
                  >
                    {activeCalibre.refCode}
                  </span>
                  <span className="text-[12px] tracking-[0.04em]" style={{ color: palette.muted }}>
                    {isZh ? "日内瓦印记级手工内角抛光" : "Hand-beveled solid gold bridges"}
                  </span>
                </div>

                <h1
                  className="text-[28px] leading-[1.18] font-medium tracking-[-0.02em] text-balance @3xl:text-[38px]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {isZh
                    ? "在方寸午夜蓝表盘之下，雕琢世代相传的机械擒纵律动。"
                    : "Hand-finished horological architecture poised beneath midnight sapphire."}
                </h1>

                <p className="text-[13.5px] leading-[1.7]" style={{ color: palette.muted }}>
                  {isZh ? activeCalibre.note.zh : activeCalibre.note.en}
                </p>
              </div>

              <div className="flex flex-col gap-3 border-t pt-5" style={{ borderColor: palette.border }}>
                <span
                  className="text-[11.5px] tracking-[0.1em] uppercase"
                  style={{ color: palette.muted }}
                >
                  {isZh ? "表壳贵金属与表带定制" : "Case Metal & Strap Commission"}
                </span>

                <div className="grid grid-cols-1 gap-2 @2xl:grid-cols-2">
                  {CASE_BESPOKE_OPTIONS.map((opt) => {
                    const active = opt.id === caseOptId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setCaseOptId(opt.id)}
                        className="cursor-pointer px-3.5 py-2.5 text-left text-[12.5px] transition-colors"
                        style={{
                          backgroundColor: active ? p.accentSoft : palette.elevated,
                          border: `1px solid ${active ? palette.accent : palette.border}`,
                          borderRadius: `${p.ctrlRadiusPx}px`
                        }}
                      >
                        {isZh ? opt.label.zh : opt.label.en}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div>
                    <div className="font-mono text-[22px] font-semibold tabular-nums">
                      {isZh
                        ? `¥${totalCny.toLocaleString()}`
                        : `CHF ${totalChf.toLocaleString()}`}
                    </div>
                    <div className="text-[11.5px]" style={{ color: palette.muted }}>
                      {isZh ? "工坊制表师一对一交付周期约 5 个月" : "5-month bespoke bench allocation"}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSalonBooked((v) => !v)}
                    className="inline-flex h-10 cursor-pointer items-center gap-2 px-5 text-[13px] font-semibold tracking-[0.04em] transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: p.actionBg,
                      color: p.actionFg,
                      borderRadius: `${p.ctrlRadiusPx}px`
                    }}
                  >
                    {salonBooked ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>{isZh ? "已登记沙龙私享鉴赏" : "Salon Viewing Reserved"}</span>
                      </>
                    ) : (
                      <>
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{isZh ? "预约日内瓦沙龙鉴赏" : "Request Private Viewing"}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div
              className="flex flex-col justify-between gap-4 overflow-hidden border-t p-6 @3xl:border-t-0 @3xl:border-l @3xl:p-7"
              style={{
                borderColor: palette.border,
                backgroundColor: "#070C16",
                color: "#F4F1EA"
              }}
            >
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.08em] text-[#94A0B8]">
                <span>18K CHAMPAGNE GOLD BRIDGES</span>
                <span className="text-[#DFBD84]">{activeCalibre.frequency}</span>
              </div>

              <div
                className="overflow-hidden"
                style={{ borderRadius: `${Math.max(0, p.cardRadiusPx - 1)}px` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/styles/horology-precision/hero-calibre-bridges.png"
                  alt={isZh ? "18K 香槟金手工夹板机械机芯微距" : "18k champagne gold mechanical watch calibre macro"}
                  className="block aspect-[16/9] w-full object-cover"
                />
              </div>

              <div className="grid grid-cols-3 gap-3 border-t border-[#1E2B45] pt-3.5 font-mono text-[11.5px]">
                <div>
                  <div className="text-[#94A0B8]">{isZh ? "宝石轴承" : "JEWELS"}</div>
                  <div className="mt-0.5 font-semibold text-[#DFBD84]">
                    {isZh ? activeCalibre.jewels.zh : activeCalibre.jewels.en}
                  </div>
                </div>
                <div>
                  <div className="text-[#94A0B8]">{isZh ? "动力储存" : "RESERVE"}</div>
                  <div className="mt-0.5 font-semibold">
                    {isZh ? activeCalibre.powerReserve.zh : activeCalibre.powerReserve.en}
                  </div>
                </div>
                <div>
                  <div className="text-[#94A0B8]">{isZh ? "机芯厚度" : "HEIGHT"}</div>
                  <div className="mt-0.5 font-semibold tabular-nums">{activeCalibre.thicknessMm}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 @3xl:grid-cols-3">
          {HOROLOGY_CALIBRES.map((cal) => {
            const selected = cal.id === calibreId;
            return (
              <button
                key={cal.id}
                type="button"
                onClick={() => setCalibreId(cal.id)}
                className="flex cursor-pointer flex-col justify-between gap-4 overflow-hidden p-5 text-left transition-colors"
                style={{
                  ...salonFrameStyle,
                  borderColor: selected ? palette.accent : palette.border
                }}
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span style={{ color: p.accentText }}>{cal.refCode}</span>
                    <span style={{ color: palette.muted }}>{cal.thicknessMm}</span>
                  </div>
                  <div
                    className="text-[18px] font-medium"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {isZh ? cal.name.zh : cal.name.en}
                  </div>
                  <div className="text-[12.5px]" style={{ color: palette.muted }}>
                    {isZh ? cal.complication.zh : cal.complication.en}
                  </div>
                </div>

                <div
                  className="flex items-center justify-between border-t pt-3 font-mono text-[12px] tabular-nums"
                  style={{ borderColor: palette.border }}
                >
                  <span style={{ color: palette.muted }}>{cal.frequency}</span>
                  <span style={{ color: p.accentText }}>
                    {isZh
                      ? `¥${cal.allocationCny.toLocaleString()}`
                      : `CHF ${cal.allocationChf.toLocaleString()}`}
                  </span>
                </div>
              </button>
            );
          })}
        </section>

        <section className="grid grid-cols-1 gap-5 @3xl:grid-cols-[0.95fr_1.05fr]">
          <div className="flex flex-col justify-between gap-4 overflow-hidden p-6" style={salonFrameStyle}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4" style={{ color: p.accentText }} />
                <h2
                  className="text-[18px] font-medium"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {isZh ? "古董玫瑰车床手工玑镂盘面" : "Rose-Engine Hand-Guilloché Dial"}
                </h2>
              </div>
              <span className="font-mono text-[11px]" style={{ color: palette.muted }}>
                GENEVA SEAL
              </span>
            </div>

            <div
              className="overflow-hidden"
              style={{
                borderRadius: `${Math.max(0, p.cardRadiusPx - 1)}px`,
                backgroundColor: "#0D1424"
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/styles/horology-precision/dial-guilloche-hands.png"
                alt={isZh ? "午夜蓝手工玑镂波纹表盘与太妃金针" : "Midnight blue hand-guilloche dial and gold dauphine hands"}
                className="block aspect-[4/3] w-full object-cover"
              />
            </div>

            <p className="text-[12.5px] leading-[1.6]" style={{ color: palette.muted }}>
              {isZh
                ? "每一枚实金表盘需由制表匠耗时十四小时摇柄镌刻，配多切面手工钻石抛光太妃金针。"
                : "Each solid-gold dial requires fourteen hours of manual rose-engine turning paired with diamond-cut dauphine hands."}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 overflow-hidden p-6" style={salonFrameStyle}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4" style={{ color: p.accentText }} />
                <h2
                  className="text-[18px] font-medium"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {isZh ? "天文台五方位等时性实测证书" : "Six-Week Observatory Timing Certificate"}
                </h2>
              </div>
              <span className="font-mono text-[11.5px]" style={{ color: p.accentText }}>
                ISO 3159 CHRONOMETER
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {REGULATION_POSITIONS.map((pos) => {
                const selected = pos.id === posId;
                return (
                  <button
                    key={pos.id}
                    type="button"
                    onClick={() => setPosId(pos.id)}
                    className="flex cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors"
                    style={{
                      backgroundColor: selected ? p.accentSoft : palette.elevated,
                      border: `1px solid ${selected ? palette.accent : palette.border}`,
                      borderRadius: `${p.ctrlRadiusPx}px`
                    }}
                  >
                    <div>
                      <div className="text-[13px] font-medium">
                        {isZh ? pos.label.zh : pos.label.en}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px]" style={{ color: palette.muted }}>
                        {isZh
                          ? `摆幅 ${pos.amplitudeDeg} · 偏振误差 ${pos.beatErrMs}`
                          : `Amplitude ${pos.amplitudeDeg} · Beat error ${pos.beatErrMs}`}
                      </div>
                    </div>

                    <span className="font-mono text-[15px] font-semibold tabular-nums" style={{ color: p.accentText }}>
                      {pos.rateSec}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              className="flex items-center justify-between border-t pt-4 text-[12px]"
              style={{ borderColor: palette.border, color: palette.muted }}
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" style={{ color: p.accentText }} />
                {isZh
                  ? `当前方位日差 ${activePos.rateSec} · 享终身免费返厂保养`
                  : `Tested rate ${activePos.rateSec} · Lifetime Geneva atelier servicing`}
              </span>
              <span className="font-mono tabular-nums">SWISS MADE</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
