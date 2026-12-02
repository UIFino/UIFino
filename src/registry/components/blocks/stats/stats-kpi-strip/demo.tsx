"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import {
  type KpiTimeframePreset,
  StatsKpiStrip
} from "./component";

export interface StatsKpiStripDemoTokens {
  readonly canvas?: string;
  readonly surface?: string;
  readonly elevated?: string;
  readonly border?: string;
  readonly ink?: string;
  readonly muted?: string;
  readonly accent?: string;
  readonly accentFg?: string;
  readonly card?: string;
  readonly ctrl?: string;
  readonly badge?: string;
  readonly padStage?: string;
  readonly padCard?: string;
  readonly gap?: string;
  readonly btnH?: string;
  readonly fontDisplay?: string;
  readonly mode?: "dark" | "light";
}

export interface StatsKpiStripDemoProps {
  readonly tokens?: StatsKpiStripDemoTokens;
  readonly viewport?: "desktop" | "tablet" | "mobile";
  readonly compact?: boolean;
  readonly stateView?: boolean;
  readonly replayKey?: number;
}

const DEMO_TIMEFRAMES: readonly KpiTimeframePreset[] = [
  {
    id: "30d",
    label: "近 30 天",
    items: [
      {
        id: "mrr",
        label: "月经常性收入",
        value: "¥342,800",
        delta: "+14.2%",
        trend: "up",
        headlineInsight: "连续 4 周保持稳健净增",
        subtext: "较上个周期净增 +¥42,600",
        series: [
          { label: "11/02", value: 294, formatted: "¥294,200" },
          { label: "11/06", value: 301, formatted: "¥301,500" },
          { label: "11/10", value: 308, formatted: "¥308,100" },
          { label: "11/14", value: 316, formatted: "¥316,400" },
          { label: "11/18", value: 322, formatted: "¥322,900" },
          { label: "11/22", value: 331, formatted: "¥331,000" },
          { label: "11/26", value: 338, formatted: "¥338,200" },
          { label: "11/29", value: 343, formatted: "¥342,800" }
        ]
      },
      {
        id: "teams",
        label: "活跃付费团队",
        value: "1,284",
        delta: "+8.6%",
        trend: "up",
        headlineInsight: "专业版转化率提升至 6.4%",
        subtext: "本月新增付费组织 118 家",
        series: [
          { label: "11/02", value: 1180, formatted: "1,180" },
          { label: "11/06", value: 1192, formatted: "1,192" },
          { label: "11/10", value: 1210, formatted: "1,210" },
          { label: "11/14", value: 1206, formatted: "1,206" },
          { label: "11/18", value: 1235, formatted: "1,235" },
          { label: "11/22", value: 1254, formatted: "1,254" },
          { label: "11/26", value: 1269, formatted: "1,269" },
          { label: "11/29", value: 1284, formatted: "1,284" }
        ]
      },
      {
        id: "churn",
        label: "月度席位流失率",
        value: "1.42%",
        delta: "-0.38%",
        trend: "down",
        tone: "positive",
        headlineInsight: "核心客户续费率高于目标线",
        subtext: "同比上月下降 38 个基点",
        series: [
          { label: "11/02", value: 1.92, formatted: "1.92%" },
          { label: "11/06", value: 1.85, formatted: "1.85%" },
          { label: "11/10", value: 1.78, formatted: "1.78%" },
          { label: "11/14", value: 1.71, formatted: "1.71%" },
          { label: "11/18", value: 1.62, formatted: "1.62%" },
          { label: "11/22", value: 1.56, formatted: "1.56%" },
          { label: "11/26", value: 1.48, formatted: "1.48%" },
          { label: "11/29", value: 1.42, formatted: "1.42%" }
        ]
      }
    ]
  },
  {
    id: "7d",
    label: "近 7 天",
    items: [
      {
        id: "mrr",
        label: "周新增订阅额",
        value: "¥89,400",
        delta: "+6.8%",
        trend: "up",
        headlineInsight: "企业年付订单集中成交",
        subtext: "其中年付套餐占比 72%",
        series: [
          { label: "周一", value: 10.2, formatted: "¥10,200" },
          { label: "周二", value: 12.6, formatted: "¥12,600" },
          { label: "周三", value: 11.4, formatted: "¥11,400" },
          { label: "周四", value: 14.8, formatted: "¥14,800" },
          { label: "周五", value: 15.9, formatted: "¥15,900" },
          { label: "周六", value: 11.8, formatted: "¥11,800" },
          { label: "周日", value: 12.7, formatted: "¥12,700" }
        ]
      },
      {
        id: "teams",
        label: "周活跃组织",
        value: "1,196",
        delta: "+4.1%",
        trend: "up",
        headlineInsight: "周中协同编辑峰值创新高",
        subtext: "人均周活跃天数 4.8 天",
        series: [
          { label: "周一", value: 1120, formatted: "1,120" },
          { label: "周二", value: 1158, formatted: "1,158" },
          { label: "周三", value: 1172, formatted: "1,172" },
          { label: "周四", value: 1185, formatted: "1,185" },
          { label: "周五", value: 1196, formatted: "1,196" },
          { label: "周六", value: 1094, formatted: "1,094" },
          { label: "周日", value: 1118, formatted: "1,118" }
        ]
      },
      {
        id: "churn",
        label: "试用转正率",
        value: "24.6%",
        delta: "+2.4%",
        trend: "up",
        headlineInsight: "引导清单上线后转化走高",
        subtext: "14 天试用期内平均第 6 天转化",
        series: [
          { label: "周一", value: 21.8, formatted: "21.8%" },
          { label: "周二", value: 22.4, formatted: "22.4%" },
          { label: "周三", value: 22.9, formatted: "22.9%" },
          { label: "周四", value: 23.6, formatted: "23.6%" },
          { label: "周五", value: 24.1, formatted: "24.1%" },
          { label: "周六", value: 24.3, formatted: "24.3%" },
          { label: "周日", value: 24.6, formatted: "24.6%" }
        ]
      }
    ]
  },
  {
    id: "90d",
    label: "近 90 天",
    items: [
      {
        id: "mrr",
        label: "季度经常性收入",
        value: "¥986,400",
        delta: "+31.5%",
        trend: "up",
        headlineInsight: "本季度提前 11 天达成营收目标",
        subtext: "净收入留存率保持在 118.4%",
        series: [
          { label: "9 月上", value: 740, formatted: "¥740,000" },
          { label: "9 月下", value: 782, formatted: "¥782,000" },
          { label: "10 月上", value: 825, formatted: "¥825,000" },
          { label: "10 月下", value: 874, formatted: "¥874,000" },
          { label: "11 月上", value: 932, formatted: "¥932,000" },
          { label: "11 月下", value: 986, formatted: "¥986,400" }
        ]
      },
      {
        id: "teams",
        label: "累计付费客户",
        value: "1,284",
        delta: "+26.3%",
        trend: "up",
        headlineInsight: "中大型企业席位占比翻倍",
        subtext: "平均每组织席位数提升至 11.4",
        series: [
          { label: "9 月上", value: 1016, formatted: "1,016" },
          { label: "9 月下", value: 1068, formatted: "1,068" },
          { label: "10 月上", value: 1124, formatted: "1,124" },
          { label: "10 月下", value: 1179, formatted: "1,179" },
          { label: "11 月上", value: 1236, formatted: "1,236" },
          { label: "11 月下", value: 1284, formatted: "1,284" }
        ]
      },
      {
        id: "churn",
        label: "季度净留存率",
        value: "118.4%",
        delta: "+5.1%",
        trend: "up",
        headlineInsight: "老客户增购抵消全部自然流失",
        subtext: "企业版客户续约率达 98.9%",
        series: [
          { label: "9 月上", value: 112.1, formatted: "112.1%" },
          { label: "9 月下", value: 113.6, formatted: "113.6%" },
          { label: "10 月上", value: 114.8, formatted: "114.8%" },
          { label: "10 月下", value: 116.2, formatted: "116.2%" },
          { label: "11 月上", value: 117.5, formatted: "117.5%" },
          { label: "11 月下", value: 118.4, formatted: "118.4%" }
        ]
      }
    ]
  }
];

type StatsPreviewState = "loading" | "empty" | "error";

export function StatsKpiStripDemo({
  tokens,
  compact = false,
  stateView = false
}: StatsKpiStripDemoProps) {
  const [previewState, setPreviewState] = useState<StatsPreviewState>("loading");
  const isDark = (tokens?.mode ?? "dark") === "dark";

  const tokenStyle = {
    "--ui-canvas": tokens?.canvas ?? "#09090B",
    "--ui-surface": tokens?.surface ?? "#111113",
    "--ui-elevated": tokens?.elevated ?? "#1C1C1F",
    "--ui-border": tokens?.border ?? "#27272A",
    "--ui-ink": tokens?.ink ?? "#FAFAFA",
    "--ui-muted": tokens?.muted ?? "#A1A1AA",
    "--ui-accent": tokens?.accent ?? "#5E6AD2",
    "--ui-accent-fg": tokens?.accentFg ?? "#FFFFFF",
    "--ui-radius-card": tokens?.card ?? "8px",
    "--ui-radius-ctrl": tokens?.ctrl ?? "6px",
    "--ui-radius-badge": tokens?.badge ?? "4px",
    "--ui-font-display": tokens?.fontDisplay ?? "var(--font-sans, inherit)"
  } as CSSProperties;

  return (
    <div style={tokenStyle}>
      {stateView && !compact ? (
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
          style={{
            backgroundColor: "var(--ui-canvas)",
            borderColor: "color-mix(in srgb, var(--ui-ink) 10%, transparent)",
            color: "var(--ui-ink)"
          }}
        >
          <span className="text-[12px]" style={{ color: "var(--ui-muted)" }}>
            指标卡边界状态预览
          </span>
          <div
            className="inline-flex p-0.5 text-[12px]"
            style={{
              backgroundColor: "color-mix(in srgb, var(--ui-ink) 6%, transparent)",
              borderRadius: "var(--ui-radius-ctrl)"
            }}
          >
            {(
              [
                ["loading", "骨架加载"],
                ["empty", "暂无周期数据"],
                ["error", "同步异常"]
              ] as const
            ).map(([kind, label]) => {
              const active = previewState === kind;
              return (
                <button
                  key={kind}
                  type="button"
                  onClick={() => setPreviewState(kind)}
                  className="cursor-pointer px-2.5 py-1 font-medium transition-colors"
                  style={{
                    borderRadius: "calc(var(--ui-radius-ctrl) - 2px)",
                    backgroundColor: active ? "var(--ui-surface)" : "transparent",
                    color: active ? "var(--ui-ink)" : "var(--ui-muted)"
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <StatsKpiStrip
        title="核心经营指标"
        timeframes={DEMO_TIMEFRAMES}
        defaultTimeframeId="30d"
        status={stateView ? previewState : "ready"}
        emptyTitle="当前周期尚未沉淀业务数据"
        emptySubtitle="接入支付网关或产品埋点事件流后，此处将自动展示增长趋势曲线。"
        errorTitle="营收指标聚合流暂时断开"
        errorDetail="最近一次成功快照来自 4 分钟前，可点击右侧按钮立即重新拉取。"
        retryLabel="重新拉取"
        dark={isDark}
        compact={compact}
        onRetry={() => setPreviewState("loading")}
      />
    </div>
  );
}
