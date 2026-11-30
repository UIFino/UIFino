"use client";

import { useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Inbox,
  Info,
  RotateCcw,
  X
} from "lucide-react";
import { SectionBandHeader, type KitchenSinkSectionProps } from "./section-foundation";
import { tLoc } from "./style-chrome";

export function KitchenSinkFeedbackBadgesSection({
  physics: p,
  universe: u,
  chrome: c,
  isZh
}: KitchenSinkSectionProps) {
  const { palette } = p;
  const [showToast, setShowToast] = useState(true);

  const alertItems = [
    {
      key: "info",
      icon: Info,
      bg: c.semantic.infoBg,
      border: c.semantic.infoBorder,
      color: c.semantic.infoText,
      text: u.alerts.info
    },
    {
      key: "success",
      icon: CheckCircle2,
      bg: c.semantic.successBg,
      border: c.semantic.successBorder,
      color: c.semantic.successText,
      text: u.alerts.success
    },
    {
      key: "warning",
      icon: AlertTriangle,
      bg: c.semantic.warnBg,
      border: c.semantic.warnBorder,
      color: c.semantic.warnText,
      text: u.alerts.warning
    },
    {
      key: "error",
      icon: AlertCircle,
      bg: c.semantic.dangerBg,
      border: c.semantic.dangerBorder,
      color: c.semantic.dangerText,
      text: u.alerts.error
    }
  ] as const;

  return (
    <section id="ks-feedback" className="grid gap-6">
      <SectionBandHeader
        title={isZh ? "告警提示、轻通知与加载/空/错三态" : "Alerts, Toast & System States"}
        physics={p}
        chrome={c}
      />

      {/* 4 Semantic Alerts (2x2 roomy grid) */}
      <div className="grid grid-cols-1 gap-3 @2xl:grid-cols-2">
        {alertItems.map((al) => {
          const Icon = al.icon;
          return (
            <div
              key={al.key}
              className="flex items-start gap-2.5 px-3.5 py-2.5 text-xs leading-[1.55]"
              style={{
                backgroundColor: al.bg,
                border: `${p.borderWidthPx}px solid ${al.border}`,
                color: al.color,
                borderRadius: `${p.ctrlRadiusPx}px`
              }}
            >
              <Icon className="mt-0.5 h-4 w-4 shrink-0" />
              <span className="font-medium">{tLoc(al.text, isZh)}</span>
            </div>
          );
        })}
      </div>

      {/* Toast + Linear Progress Side-by-Side */}
      <div className="grid grid-cols-1 items-center gap-5 @2xl:grid-cols-2">
        {showToast ? (
          <div
            className="flex items-start justify-between gap-3 px-4 py-3 text-xs"
            style={{
              backgroundColor: p.elevatedAlphaBg,
              border: `${p.borderWidthPx}px solid ${palette.border}`,
              borderRadius: `${p.ctrlRadiusPx}px`,
              boxShadow: c.isBrutal ? p.buttonShadow : "none"
            }}
          >
            <div className="grid gap-0.5">
              <span className="font-semibold">{tLoc(u.toastTitle, isZh)}</span>
              <span className="text-[11.5px]" style={{ color: palette.muted }}>
                {tLoc(u.toastDesc, isZh)}
              </span>
            </div>
            <button
              type="button"
              aria-label="Dismiss toast"
              onClick={() => setShowToast(false)}
              className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center opacity-70 hover:opacity-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setShowToast(true)}
            className="inline-flex h-9 w-fit cursor-pointer items-center gap-1.5 px-3.5 text-xs font-medium"
            style={c.btnOutline}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{isZh ? "重新触发轻通知" : "Restore Toast"}</span>
          </button>
        )}

        <div className="grid gap-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium">{tLoc(u.progressLabel, isZh)}</span>
            <span className="font-mono text-xs font-semibold tabular-nums">
              {u.progressValue}%
            </span>
          </div>
          <div
            className={c.isBrutal ? "h-3.5 w-full overflow-hidden" : "h-2.5 w-full overflow-hidden"}
            style={{
              backgroundColor: p.elevatedAlphaBg,
              border: `${p.borderWidthPx}px solid ${palette.border}`,
              borderRadius: `${p.badgeRadiusPx === 999 ? 999 : Math.min(4, p.ctrlRadiusPx)}px`
            }}
          >
            <div
              className="h-full"
              style={{
                width: `${u.progressValue}%`,
                backgroundColor: c.isBrutal ? palette.accent : p.signalBg
              }}
            />
          </div>
        </div>
      </div>

      {/* 3-Column Loading / Empty / Error State Cards */}
      <div className="grid grid-cols-1 gap-4 @2xl:grid-cols-3">
        {/* Loading Skeleton */}
        <div
          className="grid gap-3 p-4"
          style={{
            backgroundColor: p.surfaceAlphaBg,
            border: `${p.borderWidthPx}px solid ${palette.border}`,
            borderRadius: `${p.cardRadiusPx}px`,
            boxShadow: c.isBrutal ? p.buttonShadow : "none"
          }}
        >
          <span className="text-xs font-semibold">{isZh ? "加载骨架态" : "Loading Skeleton"}</span>
          <div className="grid gap-2.5">
            {[0, 1].map((row) => (
              <div key={row} className="flex items-center gap-2.5">
                <span
                  className="h-7 w-7 shrink-0"
                  style={{
                    backgroundColor: c.isDark ? "rgba(255, 255, 255, 0.14)" : palette.border,
                    borderRadius: p.ctrlRadiusPx === 0 ? "0px" : "999px"
                  }}
                />
                <div className="grid flex-1 gap-1.5">
                  <span
                    className="h-2.5 w-4/5"
                    style={{
                      backgroundColor: c.isDark ? "rgba(255, 255, 255, 0.16)" : palette.border
                    }}
                  />
                  <span
                    className="h-2 w-1/2"
                    style={{
                      backgroundColor: c.isDark ? "rgba(255, 255, 255, 0.10)" : p.elevatedAlphaBg
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Empty State */}
        <div
          className="flex flex-col items-center justify-center gap-2 p-4 text-center"
          style={{
            backgroundColor: p.surfaceAlphaBg,
            border: `${p.borderWidthPx}px dashed ${palette.border}`,
            borderRadius: `${p.cardRadiusPx}px`
          }}
        >
          <Inbox className="h-4 w-4" style={{ color: palette.muted }} />
          <span className="text-xs font-semibold">{isZh ? "暂无匹配条目" : "No Matching Items"}</span>
          <span className="text-[11px]" style={{ color: palette.muted }}>
            {isZh ? "调整筛选条件即可重新查看" : "Adjust active filters to see results"}
          </span>
        </div>

        {/* Error State */}
        <div
          className="flex flex-col justify-between gap-2.5 p-4"
          style={{
            backgroundColor: c.semantic.dangerBg,
            border: `${p.borderWidthPx}px solid ${c.semantic.dangerBorder}`,
            color: c.semantic.dangerText,
            borderRadius: `${p.cardRadiusPx}px`
          }}
        >
          <div className="flex items-center gap-2 text-xs font-semibold">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{isZh ? "数据加载失败" : "Failed to Load"}</span>
          </div>
          <p className="m-0 text-[11px] opacity-85">
            {isZh ? "连接超时，请检查网络或点击重试。" : "Connection timed out. Please retry."}
          </p>
          <button
            type="button"
            className="h-7 w-fit cursor-pointer px-3 text-[11px] font-semibold"
            style={c.btnOutline}
          >
            {isZh ? "重新加载" : "Retry"}
          </button>
        </div>
      </div>
    </section>
  );
}
