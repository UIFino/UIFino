"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import {
  TableTelemetryDirectory,
  type TelemetryServiceRow
} from "./component";

export interface TableTelemetryDirectoryDemoTokens {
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
}

export interface TableTelemetryDirectoryDemoProps {
  readonly tokens?: TableTelemetryDirectoryDemoTokens;
  readonly viewport?: "desktop" | "tablet" | "mobile";
  readonly compact?: boolean;
  readonly stateView?: boolean;
  readonly replayKey?: number;
}

const DEMO_SERVICES: readonly TelemetryServiceRow[] = [
  {
    id: "srv-edge-auth",
    name: "edge-auth-gateway",
    runtime: "V8 Isolate",
    region: "iad1",
    status: "healthy",
    p99Ms: 12.4,
    errorRatePct: 0.01,
    rpm: 48200,
    release: "v4.12.0"
  },
  {
    id: "srv-billing-meter",
    name: "billing-usage-meter",
    runtime: "Node 22",
    region: "fra1",
    status: "degraded",
    p99Ms: 148.6,
    errorRatePct: 0.42,
    rpm: 19450,
    release: "v2.9.4"
  },
  {
    id: "srv-webhook-relay",
    name: "webhook-dispatch-relay",
    runtime: "Rust Worker",
    region: "sin1",
    status: "healthy",
    p99Ms: 19.8,
    errorRatePct: 0.03,
    rpm: 31800,
    release: "v3.4.1"
  },
  {
    id: "srv-vector-index",
    name: "semantic-vector-index",
    runtime: "Go 1.24",
    region: "sfo1",
    status: "healthy",
    p99Ms: 34.2,
    errorRatePct: 0.02,
    rpm: 14620,
    release: "v1.18.2"
  },
  {
    id: "srv-legacy-export",
    name: "csv-audit-exporter",
    runtime: "Batch Worker",
    region: "lhr1",
    status: "paused",
    p99Ms: 0.0,
    errorRatePct: 0.0,
    rpm: 0,
    release: "v1.2.0"
  }
];

type TableStatePreview = "loading" | "empty" | "error";

export function TableTelemetryDirectoryDemo({
  tokens,
  viewport = "desktop",
  compact = false,
  stateView = false
}: TableTelemetryDirectoryDemoProps) {
  const [previewState, setPreviewState] = useState<TableStatePreview>("loading");
  const isMobile = !compact && viewport === "mobile";

  const tokenStyle = {
    "--ui-canvas": tokens?.canvas ?? "#161618",
    "--ui-surface": tokens?.surface ?? "#1D1D20",
    "--ui-elevated": tokens?.elevated ?? "#26262A",
    "--ui-border": tokens?.border ?? "#29292E",
    "--ui-ink": tokens?.ink ?? "#ECECEE",
    "--ui-muted": tokens?.muted ?? "#A0A0A8",
    "--ui-accent": tokens?.accent ?? "#CEFF00",
    "--ui-accent-fg": tokens?.accentFg ?? "#111113",
    "--ui-radius-card": tokens?.card ?? "8px",
    "--ui-radius-ctrl": tokens?.ctrl ?? "6px",
    "--ui-radius-badge": tokens?.badge ?? "4px",
    "--ui-pad-stage": compact ? "12px" : isMobile ? "14px" : (tokens?.padStage ?? "28px"),
    "--ui-pad-card": compact ? "10px" : (tokens?.padCard ?? "16px"),
    "--ui-gap": compact ? "8px" : (tokens?.gap ?? "14px"),
    "--ui-btn-h": compact ? "28px" : (tokens?.btnH ?? "34px"),
    "--ui-font-display": tokens?.fontDisplay ?? "var(--font-sans, inherit)"
  } as CSSProperties;

  return (
    <div style={tokenStyle}>
      {stateView && !compact ? (
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
          style={{
            backgroundColor: "var(--ui-canvas)",
            borderColor: "var(--ui-border)",
            color: "var(--ui-ink)"
          }}
        >
          <span className="font-mono text-[11px]" style={{ color: "var(--ui-muted)" }}>
            表格状态预览
          </span>
          <div
            className="inline-flex border text-[11px]"
            style={{
              borderColor: "var(--ui-border)",
              backgroundColor: "var(--ui-surface)",
              borderRadius: "var(--ui-radius-ctrl)"
            }}
          >
            {(
              [
                ["loading", "骨架加载"],
                ["empty", "空记录态"],
                ["error", "拉取失败"]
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
                    backgroundColor: active ? "var(--ui-elevated)" : "transparent",
                    color: active ? "var(--ui-accent)" : "var(--ui-muted)"
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <TableTelemetryDirectory
        title="边缘服务遥测目录"
        rows={stateView && previewState === "empty" ? [] : DEMO_SERVICES}
        status={stateView && previewState !== "empty" ? previewState : "ready"}
        searchPlaceholder="搜索服务名、区域或运行时…"
        statusLabels={{
          all: "全部",
          healthy: "健康",
          degraded: "降级",
          paused: "暂停"
        }}
        columnLabels={{
          service: "服务实例",
          region: "区域",
          status: "状态",
          p99: "P99 延迟",
          errorRate: "错误率",
          throughput: "每分钟请求"
        }}
        emptyTitle="当前筛选条件下无匹配服务记录"
        resetFilterLabel="清空筛选条件"
        errorTitle="无法拉取遥测目录索引（503）"
        retryLabel="重新拉取"
        compact={compact}
        onRetry={() => setPreviewState("loading")}
      />
    </div>
  );
}
