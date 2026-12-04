"use client";

import { useState, type CSSProperties } from "react";
import { ArrowRight, CheckSquare, Filter, Gauge, Layers, Square, Wrench } from "lucide-react";
import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";
import { TRAINSET_UNITS, WORK_ORDERS, type TrainsetUnit } from "./data";

export function CarbonModularShowcase({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";

  const [unitId, setUnitId] = useState<TrainsetUnit["id"]>("rabe04");
  const [subsystemFilter, setSubsystemFilter] = useState<"all" | "bogie" | "pantograph">("all");
  const [selectedWos, setSelectedWos] = useState<readonly string[]>(["WO-8412"]);
  const [dispatchedCount, setDispatchedCount] = useState<number>(0);

  const activeUnit = TRAINSET_UNITS.find((u) => u.id === unitId) ?? TRAINSET_UNITS[0]!;
  const visibleOrders = WORK_ORDERS.filter(
    (w) => subsystemFilter === "all" || w.subsystem === subsystemFilter
  );

  const toggleWo = (woId: string) => {
    setSelectedWos((prev) =>
      prev.includes(woId) ? prev.filter((id) => id !== woId) : [...prev, woId]
    );
  };

  const dispatchSelected = () => {
    if (selectedWos.length === 0) return;
    setDispatchedCount((c) => c + selectedWos.length);
    setSelectedWos([]);
  };

  const tileStyle: CSSProperties = {
    backgroundColor: palette.surface,
    border: `1px solid ${palette.border}`,
    borderRadius: `${p.cardRadiusPx}px`,
    boxShadow: p.cardShadow
  };

  return (
    <div
      className="flex min-h-full w-full shrink-0 flex-1 flex-col"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        fontFamily: p.fontBodyCss
      }}
    >
      <div className="mx-auto flex w-full max-w-[1220px] flex-1 flex-col gap-5 px-4 py-4 @3xl:gap-6 @3xl:px-7 @3xl:py-6">
        <header
          className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3"
          style={{
            backgroundColor: palette.surface,
            border: `1px solid ${palette.border}`,
            borderRadius: `${p.cardRadiusPx}px`
          }}
        >
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex h-7 items-center px-2 font-mono text-[11.5px] font-bold tracking-wider"
                style={{
                  backgroundColor: p.actionBg,
                  color: p.actionFg,
                  borderRadius: `${p.badgeRadiusPx}px`
                }}
              >
                GRS
              </span>
              <span className="text-[14.5px] font-semibold tracking-[-0.01em]">
                {isZh ? "圣哥达机车维保总控" : "Gotthard Rolling-Stock MES"}
              </span>
            </div>

            <nav
              className="hidden items-center gap-6 text-[13px] @3xl:flex"
              style={{ color: palette.muted }}
            >
              <span
                className="border-b-2 py-1 font-semibold"
                style={{ color: palette.ink, borderColor: palette.accent }}
              >
                {isZh ? "车队总览" : "Fleet Overview"}
              </span>
              <span>{isZh ? "转向架监测" : "Bogie Telemetry"}</span>
              <span>{isZh ? "检修工单" : "Work Orders"}</span>
              <span>{isZh ? "规程标准" : "EN-15380 Docs"}</span>
            </nav>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11.5px]">
            <span style={{ color: palette.muted }}>15 KV · 16.7 HZ</span>
            <span
              className="px-2.5 py-1 font-semibold"
              style={{
                backgroundColor: p.accentSoft,
                color: p.accentText,
                border: `1px solid ${p.accentBorder}`,
                borderRadius: `${p.badgeRadiusPx}px`
              }}
            >
              {dispatchedCount > 0
                ? isZh
                  ? `今日已派工 ${dispatchedCount} 单`
                  : `${dispatchedCount} Dispatched`
                : isZh
                  ? "全线准点率 99.4%"
                  : "99.4% Punctuality"}
            </span>
          </div>
        </header>

        <section className="overflow-hidden" style={tileStyle}>
          <div className="grid grid-cols-1 @3xl:grid-cols-[1.05fr_0.95fr]">
            <div className="flex flex-col justify-between gap-6 p-5 @3xl:p-7">
              <div className="flex flex-col gap-3.5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11.5px]">
                  <span
                    className="px-2 py-0.5 font-semibold"
                    style={{
                      backgroundColor: palette.elevated,
                      color: p.accentText,
                      border: `1px solid ${palette.border}`,
                      borderRadius: `${p.badgeRadiusPx}px`
                    }}
                  >
                    {activeUnit.unitCode}
                  </span>
                  <span style={{ color: palette.muted }}>
                    {isZh ? activeUnit.corridor.zh : activeUnit.corridor.en}
                  </span>
                </div>

                <h1 className="text-[26px] leading-[1.18] font-semibold tracking-[-0.02em] text-balance @3xl:text-[34px]">
                  {isZh
                    ? "以十六列零圆角工程栅格，统管跨阿尔卑斯动车组全生命周期维保。"
                    : "Zero-radius 16-column modular engineering control for trans-Alpine rail fleets."}
                </h1>

                <p className="text-[13.5px] leading-[1.65]" style={{ color: palette.muted }}>
                  {isZh
                    ? "依托灰阶层叠容器与高辨识度标准钴蓝主操作色，把受电弓碳滑板磨损、轴箱温升与车库镟轮排程收纳进严丝合缝的工业表格。"
                    : "Layered neutral gray tiles, high-trust cobalt primary actions, and batch-selectable work-order tables built for zero ambiguity."}
                </p>
              </div>

              <div
                className="grid grid-cols-3 gap-px overflow-hidden"
                style={{
                  backgroundColor: palette.border,
                  border: `1px solid ${palette.border}`,
                  borderRadius: `${p.ctrlRadiusPx}px`
                }}
              >
                {[
                  {
                    k: isZh ? "当前运行速度" : "LINE SPEED",
                    v: activeUnit.speedKmh
                  },
                  {
                    k: isZh ? "受电弓碳滑板残厚" : "CARBON STRIP",
                    v: activeUnit.pantographMm
                  },
                  {
                    k: isZh ? "转向架轴箱温度" : "AXLE BEARING",
                    v: activeUnit.bogieTempC
                  }
                ].map((m) => (
                  <div key={m.k} className="p-3" style={{ backgroundColor: palette.elevated }}>
                    <div className="text-[11px]" style={{ color: palette.muted }}>
                      {m.k}
                    </div>
                    <div className="mt-1 font-mono text-[17px] font-semibold tabular-nums">
                      {m.v}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {TRAINSET_UNITS.map((u) => {
                    const selected = u.id === unitId;
                    return (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => setUnitId(u.id)}
                        className="cursor-pointer px-3 py-2 font-mono text-[12px] font-semibold transition-colors"
                        style={{
                          backgroundColor: selected ? p.actionBg : palette.elevated,
                          color: selected ? p.actionFg : palette.ink,
                          border: `1px solid ${selected ? p.actionBg : palette.border}`,
                          borderRadius: `${p.ctrlRadiusPx}px`
                        }}
                      >
                        {u.unitCode}
                      </button>
                    );
                  })}
                </div>

                <span className="font-mono text-[12px]" style={{ color: p.accentText }}>
                  {isZh ? activeUnit.depotBay.zh : activeUnit.depotBay.en}
                </span>
              </div>
            </div>

            <div
              className="flex flex-col justify-between gap-4 overflow-hidden border-t p-5 @3xl:border-t-0 @3xl:border-l @3xl:p-6"
              style={{
                borderColor: palette.border,
                backgroundColor: isDark ? "#161616" : "#F4F4F4"
              }}
            >
              <div className="flex items-center justify-between font-mono text-[11.5px]" style={{ color: palette.muted }}>
                <span>TRACTION NOSE &amp; PANTOGRAPH</span>
                <span style={{ color: p.accentText }}>
                  {isZh ? activeUnit.stateLabel.zh : activeUnit.stateLabel.en}
                </span>
              </div>

              <div className="overflow-hidden" style={{ borderRadius: `${p.ctrlRadiusPx}px` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    isDark
                      ? "/styles/carbon-modular/hero-gotthard-trainset-dark.png"
                      : "/styles/carbon-modular/hero-gotthard-trainset.png"
                  }
                  alt={isZh ? "高速电力动车组流线车头与受电弓" : "High-speed electric train nose cone and pantograph"}
                  className="block aspect-[16/9] w-full object-cover"
                />
              </div>

              <div
                className="flex items-center justify-between border-t pt-3 font-mono text-[11.5px]"
                style={{ borderColor: palette.border, color: palette.muted }}
              >
                <span>ETCS LEVEL 2 CAB SIGNALING</span>
                <span>MAX 250 KM/H</span>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-5 @3xl:grid-cols-[1.24fr_0.76fr]">
          <div className="flex flex-col justify-between overflow-hidden" style={tileStyle}>
            <div className="flex flex-col gap-3 p-5 pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-[17px] font-semibold">
                    {isZh ? "车库预防性维保工单队列" : "Preventive Depot Work-Order Queue"}
                  </h2>
                  <p className="text-[12.5px]" style={{ color: palette.muted }}>
                    {isZh
                      ? "勾选工单可触发顶部标准钴蓝批量派工工具条"
                      : "Select rows to activate the Carbon batch-dispatch action bar"}
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <Filter className="mr-1 h-3.5 w-3.5" style={{ color: palette.muted }} />
                  {([
                    { id: "all" as const, zh: "全部", en: "All" },
                    { id: "pantograph" as const, zh: "受电弓", en: "Pantograph" },
                    { id: "bogie" as const, zh: "转向架", en: "Bogie" }
                  ]).map((tab) => {
                    const active = subsystemFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSubsystemFilter(tab.id)}
                        className="cursor-pointer px-2.5 py-1 text-[12px] font-medium"
                        style={{
                          backgroundColor: active ? palette.ink : palette.elevated,
                          color: active ? palette.surface : palette.ink,
                          border: `1px solid ${active ? palette.ink : palette.border}`,
                          borderRadius: `${p.ctrlRadiusPx}px`
                        }}
                      >
                        {isZh ? tab.zh : tab.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedWos.length > 0 ? (
                <div
                  className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-[12.5px] font-medium"
                  style={{
                    backgroundColor: p.actionBg,
                    color: p.actionFg,
                    borderRadius: `${p.ctrlRadiusPx}px`
                  }}
                >
                  <span className="font-mono tabular-nums">
                    {isZh
                      ? `已选中 ${selectedWos.length} 项检修工单`
                      : `${selectedWos.length} work order(s) selected`}
                  </span>
                  <button
                    type="button"
                    onClick={dispatchSelected}
                    className="inline-flex cursor-pointer items-center gap-1.5 font-semibold underline underline-offset-4"
                  >
                    <Wrench className="h-3.5 w-3.5" />
                    <span>{isZh ? "批量下发车库班组" : "Dispatch to Depot Crew"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : null}
            </div>

            <div className="overflow-x-auto border-t" style={{ borderColor: palette.border }}>
              <table className="w-full border-collapse text-left text-[12.5px]">
                <thead>
                  <tr
                    style={{
                      backgroundColor: palette.elevated,
                      borderBottom: `1px solid ${palette.border}`,
                      color: palette.muted
                    }}
                  >
                    <th className="w-9 px-3 py-2.5" />
                    <th className="px-3 py-2.5 font-semibold">{isZh ? "工单号" : "Order"}</th>
                    <th className="px-3 py-2.5 font-semibold">{isZh ? "检修作业项" : "Maintenance Task"}</th>
                    <th className="px-3 py-2.5 font-semibold">{isZh ? "车组" : "Unit"}</th>
                    <th className="px-3 py-2.5 text-right font-semibold">{isZh ? "窗口" : "Due"}</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleOrders.map((wo, idx) => {
                    const checked = selectedWos.includes(wo.woId);
                    return (
                      <tr
                        key={wo.woId}
                        onClick={() => toggleWo(wo.woId)}
                        className="cursor-pointer transition-colors"
                        style={{
                          backgroundColor: checked
                            ? p.accentSoft
                            : idx % 2 === 1
                              ? palette.canvas
                              : palette.surface,
                          borderTop: idx === 0 ? "none" : `1px solid ${palette.border}`
                        }}
                      >
                        <td className="px-3 py-3">
                          {checked ? (
                            <CheckSquare className="h-4 w-4" style={{ color: p.accentText }} />
                          ) : (
                            <Square className="h-4 w-4" style={{ color: palette.muted }} />
                          )}
                        </td>
                        <td className="px-3 py-3 font-mono font-semibold tabular-nums" style={{ color: p.accentText }}>
                          {wo.woId}
                        </td>
                        <td className="px-3 py-3">{isZh ? wo.title.zh : wo.title.en}</td>
                        <td className="px-3 py-3 font-mono text-[11.5px] whitespace-nowrap">
                          {wo.unit}
                        </td>
                        <td className="px-3 py-3 text-right font-mono tabular-nums">
                          {wo.dueHours}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 overflow-hidden p-5" style={tileStyle}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4" style={{ color: p.accentText }} />
                <h2 className="text-[16px] font-semibold">
                  {isZh ? "一系悬挂轮对总成" : "Bogie Wheelset Assembly"}
                </h2>
              </div>
              <Gauge className="h-4 w-4" style={{ color: palette.muted }} />
            </div>

            <div
              className="overflow-hidden"
              style={{
                backgroundColor: "#EAECEF",
                border: `1px solid ${palette.border}`,
                borderRadius: `${p.ctrlRadiusPx}px`
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/styles/carbon-modular/bogie-damper-axle.png"
                alt={isZh ? "精密钢制轨道轮对与钴蓝液压弹簧" : "Machined steel railway wheelset with cobalt damper springs"}
                className="block aspect-[4/3] w-full object-cover"
              />
            </div>

            <div
              className="grid grid-cols-2 gap-px overflow-hidden font-mono text-[11.5px]"
              style={{
                backgroundColor: palette.border,
                border: `1px solid ${palette.border}`,
                borderRadius: `${p.ctrlRadiusPx}px`
              }}
            >
              <div className="p-2.5" style={{ backgroundColor: palette.elevated }}>
                <div style={{ color: palette.muted }}>{isZh ? "轮缘直径" : "WHEEL DIA"}</div>
                <div className="mt-0.5 font-semibold tabular-nums">920.0 mm</div>
              </div>
              <div className="p-2.5" style={{ backgroundColor: palette.elevated }}>
                <div style={{ color: palette.muted }}>{isZh ? "轨距标准" : "TRACK GAUGE"}</div>
                <div className="mt-0.5 font-semibold tabular-nums">1,435 mm</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
