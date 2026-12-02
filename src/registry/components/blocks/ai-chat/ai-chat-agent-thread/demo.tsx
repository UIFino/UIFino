"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import {
  type AgentMessage,
  type AgentQuickPrompt,
  AiChatAgentThread
} from "./component";

export interface AiChatAgentThreadDemoTokens {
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

export interface AiChatAgentThreadDemoProps {
  readonly tokens?: AiChatAgentThreadDemoTokens;
  readonly viewport?: "desktop" | "tablet" | "mobile";
  readonly compact?: boolean;
  readonly stateView?: boolean;
  readonly replayKey?: number;
}

const INITIAL_MESSAGES: readonly AgentMessage[] = [
  {
    id: "m1",
    role: "user",
    timestamp: "14:22",
    content: "排查过去一小时 fra1 节点的 P99 延迟抖动，并输出超时熔断补丁。"
  },
  {
    id: "m2",
    role: "assistant",
    timestamp: "14:22",
    thinking: {
      durationLabel: "1.4s",
      steps: [
        "比对 fra1 与 iad1 同时间窗上游连接池排队时长，定位到 TLS 握手复用率骤降。",
        "确认回源超时阈值仍停留在 4500ms，未启用慢请求对冲重试。",
        "生成仅修改连接池保活与 900ms 软熔断的最小配置补丁。"
      ]
    },
    toolCalls: [
      {
        id: "t1",
        name: "query_edge_traces",
        summary: "region=fra1 window=60m p99>120ms",
        status: "done",
        durationMs: 184,
        output: `{
  "region": "fra1",
  "samples": 48210,
  "p99_ms": 186.4,
  "root_cause": "origin_keepalive_eviction",
  "affected_route": "/v2/billing/usage"
}`
      },
      {
        id: "t2",
        name: "inspect_gateway_config",
        summary: "edge/gateway.config.ts",
        status: "done",
        durationMs: 62,
        output: `keepAliveTimeoutMs: 15000 (expected >= 60000)\noriginTimeoutMs: 4500`
      }
    ],
    content:
      "已定位抖动根因：`fra1` 节点的回源长连接保活时间过短（15s），高峰期频繁触发冷握手。建议将保活延长至 65s 并开启 900ms 软超时回退：",
    artifact: {
      filename: "edge/gateway.config.ts",
      language: "ts",
      code: `export const originPoolPolicy = {
  region: "fra1",
  keepAliveTimeoutMs: 65_000,
  originTimeoutMs: 900,
  hedgedRetry: { enabled: true, delayMs: 240 }
} as const;`
    }
  }
];

const QUICK_PROMPTS: readonly AgentQuickPrompt[] = [
  {
    id: "qp1",
    label: "核对 5xx 错误分布",
    prompt: "汇总过去 30 分钟全区域 5xx 响应码分布"
  },
  {
    id: "qp2",
    label: "检查限流规则命中",
    prompt: "列出触发速率限制前 5 条 API 路由"
  }
];

type PreviewStateKind = "loading" | "empty" | "error";

export function AiChatAgentThreadDemo({
  tokens,
  viewport = "desktop",
  compact = false,
  stateView = false
}: AiChatAgentThreadDemoProps) {
  const [messages, setMessages] = useState<readonly AgentMessage[]>(INITIAL_MESSAGES);
  const [previewState, setPreviewState] = useState<PreviewStateKind>("loading");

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

  const handleSend = (prompt: string) => {
    const idBase = `msg-${Date.now()}`;
    const userMsg: AgentMessage = {
      id: `${idBase}-u`,
      role: "user",
      timestamp: "刚刚",
      content: prompt
    };
    const replyMsg: AgentMessage = {
      id: `${idBase}-a`,
      role: "assistant",
      timestamp: "刚刚",
      toolCalls: [
        {
          id: `${idBase}-tool`,
          name: "run_diagnostics",
          summary: prompt.slice(0, 32),
          status: "done",
          durationMs: 94,
          output: `status: ok\nmatched_entries: 12\np99_delta: -28.4ms`
        }
      ],
      content: `已完成「${prompt}」的实时检索：当前 48 个节点回源复用率已回升至 98.6%，未发现新增异常队列积压。`
    };
    setMessages((prev) => [...prev, userMsg, replyMsg]);
  };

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
            状态变体切换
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
                ["loading", "加载骨架"],
                ["empty", "空会话"],
                ["error", "报错重试"]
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

      <AiChatAgentThread
        title="边缘诊断智能体"
        modelLabel="claude-sonnet-4"
        messages={stateView && previewState === "empty" ? [] : messages}
        status={stateView ? previewState : "ready"}
        quickPrompts={QUICK_PROMPTS}
        attachments={["gateway.config.ts", "fra1-trace.json"]}
        placeholder="输入排查指令，按 Enter 发送…"
        loadingLabel="正在检索 fra1 边缘轨迹与网关配置…"
        emptyTitle="输入问题开启新的智能体诊断"
        emptySubtitle="支持调用边缘日志检索、网关配置比对与自动生成修复补丁。"
        errorTitle="智能体流式连接中断（504）"
        errorDetail="工具执行节点响应超时，请重新建立会话流。"
        retryLabel="重新连接"
        compact={compact}
        onSendMessage={(prompt) => {
          if (stateView) setPreviewState("loading");
          handleSend(prompt);
        }}
        onRetry={() => setPreviewState("loading")}
      />
    </div>
  );
}
