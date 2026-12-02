"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import {
  HeroTelemetryCounter,
  type HeroTelemetryMetric,
  type HeroTelemetryRegion
} from "./component";

export interface HeroTelemetryCounterDemoTokens {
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

export interface HeroTelemetryCounterDemoProps {
  readonly tokens?: HeroTelemetryCounterDemoTokens;
  readonly viewport?: "desktop" | "tablet" | "mobile";
  readonly compact?: boolean;
  readonly stateView?: boolean;
  readonly replayKey?: number;
}

const DEMO_METRICS: readonly HeroTelemetryMetric[] = [
  { id: "req", value: 142.8, decimals: 1, suffix: "M", label: "月均边缘请求", delta: "+18%" },
  { id: "sla", value: 99.98, decimals: 2, suffix: "%", label: "可用性承诺", delta: "30d" },
  { id: "p99", value: 14.2, decimals: 1, suffix: "ms", label: "全球 P99 延迟", delta: "-4.1ms" },
  { id: "pops", value: 48, label: "边缘接入节点", delta: "6 洲" }
];

const DEMO_REGIONS: readonly HeroTelemetryRegion[] = [
  {
    id: "global",
    label: "Global",
    code: "edge-mesh · global",
    p50: "6.4ms",
    p95: "11.8ms",
    p99: "14.2ms",
    throughput: "48.2k req/s",
    bars: [11, 13, 12, 14, 15, 13, 11, 12, 16, 13, 12, 14],
    logs: [
      { id: "g1", status: 200, method: "GET", path: "/v2/deployments/active", latencyMs: 9 },
      { id: "g2", status: 200, method: "POST", path: "/v2/traces/ingest", latencyMs: 14 },
      { id: "g3", status: 204, method: "PUT", path: "/v2/kv/edge-flags", latencyMs: 7 }
    ]
  },
  {
    id: "us-east",
    label: "US-East",
    code: "iad1 · ashburn",
    p50: "4.8ms",
    p95: "8.9ms",
    p99: "11.4ms",
    throughput: "21.4k req/s",
    bars: [9, 8, 10, 11, 9, 8, 10, 9, 12, 10, 9, 8],
    logs: [
      { id: "u1", status: 200, method: "GET", path: "/v2/billing/usage", latencyMs: 6 },
      { id: "u2", status: 200, method: "POST", path: "/v2/webhooks/dispatch", latencyMs: 11 },
      { id: "u3", status: 200, method: "GET", path: "/v2/projects/core-api", latencyMs: 5 }
    ]
  },
  {
    id: "eu-west",
    label: "EU-West",
    code: "fra1 · frankfurt",
    p50: "7.1ms",
    p95: "12.6ms",
    p99: "16.8ms",
    throughput: "15.9k req/s",
    bars: [12, 14, 15, 13, 17, 14, 13, 12, 15, 14, 13, 12],
    logs: [
      { id: "e1", status: 200, method: "GET", path: "/v2/audit/stream", latencyMs: 12 },
      { id: "e2", status: 429, method: "POST", path: "/v2/tokens/rotate", latencyMs: 17 },
      { id: "e3", status: 200, method: "GET", path: "/v2/regions/health", latencyMs: 8 }
    ]
  },
  {
    id: "ap-east",
    label: "AP-East",
    code: "sin1 · singapore",
    p50: "8.2ms",
    p95: "14.1ms",
    p99: "18.5ms",
    throughput: "10.9k req/s",
    bars: [14, 15, 13, 16, 19, 15, 14, 15, 13, 14, 16, 15],
    logs: [
      { id: "a1", status: 200, method: "GET", path: "/v2/cache/warm", latencyMs: 13 },
      { id: "a2", status: 200, method: "POST", path: "/v2/sessions/verify", latencyMs: 16 },
      { id: "a3", status: 200, method: "GET", path: "/v2/metrics/rollup", latencyMs: 11 }
    ]
  }
];

export function HeroTelemetryCounterDemo({
  tokens,
  viewport = "desktop",
  compact = false,
  replayKey = 0
}: HeroTelemetryCounterDemoProps) {
  const [actionPulse, setActionPulse] = useState(0);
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
    "--ui-pad-stage": compact ? "14px" : isMobile ? "18px" : (tokens?.padStage ?? "32px"),
    "--ui-pad-card": compact ? "10px" : (tokens?.padCard ?? "18px"),
    "--ui-gap": compact ? "10px" : (tokens?.gap ?? "16px"),
    "--ui-btn-h": compact ? "28px" : (tokens?.btnH ?? "36px"),
    "--ui-font-display": tokens?.fontDisplay ?? "var(--font-sans, inherit)"
  } as CSSProperties;

  return (
    <div style={tokenStyle}>
      <HeroTelemetryCounter
        eyebrow="v2.4 · 全球边缘遥测引擎"
        title="实时洞察每一条边缘请求轨迹"
        description="亚秒级分位延迟追踪、全区域错误预算监控与零停机灰度发布，覆盖全球 48 个边缘接入节点。"
        primaryLabel={actionPulse > 0 ? `已触发部署 (${actionPulse})` : "立即创建工作区"}
        secondaryLabel="查看接口文档"
        metrics={DEMO_METRICS}
        regions={DEMO_REGIONS}
        latencyTitle="延迟时间窗（12 分钟）"
        tracesTitle="近期请求轨迹"
        compact={compact}
        replayKey={replayKey + actionPulse}
        onPrimaryAction={() => setActionPulse((count) => count + 1)}
      />
    </div>
  );
}
