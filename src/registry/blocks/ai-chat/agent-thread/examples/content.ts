import type { AgentMessage, AgentStarter, AgentThreadLabels } from "../agent-thread";

interface ThreadContent {
  readonly title: string;
  readonly model: string;
  readonly labels: AgentThreadLabels;
  readonly messages: readonly AgentMessage[];
  readonly starters: readonly AgentStarter[];
  readonly attachments: readonly string[];
}

export const content: Record<"en" | "zh", ThreadContent> = {
  en: {
    title: "Frankfurt latency spike",
    model: "atlas-2",
    attachments: ["gateway.config.ts"],
    labels: {
      reasoning: "Reasoning",
      placeholder: "Ask about logs, traces or config…",
      send: "Send",
      attach: "Attach a file",
      copy: "Copy",
      copied: "Copied",
      retry: "Reconnect",
      running: "Querying traces…",
      emptyTitle: "No session yet",
      emptyDescription: "Ask about a region, a route or a deploy. The agent reads traces and config for you.",
      errorTitle: "Connection lost",
      errorDescription: "The agent stopped responding after 15 seconds. Your messages are saved.",
    },
    messages: [
      {
        id: "m1",
        role: "user",
        time: "14:22",
        content: "Why did p99 in fra1 jump over the last hour? Draft a fix if it's the gateway."
      },
      {
        id: "m2",
        role: "assistant",
        reasoning: {
          duration: "1.4s",
          steps: [
            "Compared fra1 and iad1 origin queue times for the same window.",
            "TLS handshake reuse dropped sharply in fra1 after 13:40.",
            "Origin timeout is still 4500 ms and no hedged retry is configured."
          ]
        },
        toolCalls: [
          {
            id: "t1",
            name: "query_traces",
            summary: "region=fra1 window=60m",
            status: "done",
            durationMs: 184,
            output: '{\n  "samples": 48210,\n  "p99_ms": 186.4,\n  "cause": "origin_keepalive_eviction",\n  "route": "/v2/billing/usage"\n}'
          },
          {
            id: "t2",
            name: "read_file",
            summary: "edge/gateway.config.ts",
            status: "done",
            durationMs: 62,
            output: "keepAliveTimeoutMs: 15000\noriginTimeoutMs: 4500"
          }
        ],
        content:
          "Found it. Keep-alive on origin connections is 15 seconds, so fra1 pays for a cold TLS handshake on most requests at peak. Raising it to 65 seconds and adding a 900 ms soft timeout with one hedged retry should bring p99 back under 120 ms.",
        artifact: {
          filename: "edge/gateway.config.ts",
          code: 'export const originPool = {\n  region: "fra1",\n  keepAliveTimeoutMs: 65_000,\n  originTimeoutMs: 900,\n  hedgedRetry: { enabled: true, delayMs: 240 }\n};'
        }
      },
      {
        id: "m3",
        role: "user",
        time: "14:31",
        content: "Ship it to the canary first and tell me if it holds."
      },
      {
        id: "m4",
        role: "assistant",
        reasoning: {
          duration: "0.8s",
          open: true,
          steps: [
            "The patch touches one config file, so a canary on 5% of fra1 is enough.",
            "Rollout needs the deploy token from the vault before it can start."
          ]
        },
        toolCalls: [
          {
            id: "t3",
            name: "apply_patch",
            summary: "edge/gateway.config.ts",
            status: "error",
            durationMs: 310,
            output: "Error: deploy token expired 3 minutes ago"
          },
          {
            id: "t4",
            name: "refresh_token",
            summary: "scope=deploy",
            status: "running"
          }
        ],
        content: "The first attempt failed on an expired deploy token. I am refreshing it and will retry the canary."
      }
    ],
    starters: [
      { id: "s1", label: "What is the 5xx rate by region?", prompt: "Show the 5xx rate by region for the last 30 minutes" },
      { id: "s2", label: "Which routes are rate limited most?", prompt: "Which five routes hit rate limits most today?" }
    ]
  },
  zh: {
    title: "法兰克福延迟抖动",
    model: "atlas-2",
    attachments: ["gateway.config.ts"],
    labels: {
      reasoning: "思考过程",
      placeholder: "询问日志、链路或配置…",
      send: "发送",
      attach: "添加文件",
      copy: "复制",
      copied: "已复制",
      retry: "重新连接",
      running: "正在查询链路…",
      emptyTitle: "还没有会话",
      emptyDescription: "问问某个区域、某条路由或某次发布，智能体会帮你读链路和配置。",
      errorTitle: "连接中断",
      errorDescription: "智能体 15 秒没有响应，已有的对话都保留着。",
    },
    messages: [
      {
        id: "m1",
        role: "user",
        time: "14:22",
        content: "过去一小时 fra1 的 p99 为什么突然升高？如果是网关的问题，帮我写个修复。"
      },
      {
        id: "m2",
        role: "assistant",
        reasoning: {
          duration: "1.4 秒",
          steps: [
            "对比了 fra1 和 iad1 同一时段的回源排队时间。",
            "13:40 之后 fra1 的 TLS 握手复用率明显下降。",
            "回源超时仍是 4500 毫秒，也没有配置对冲重试。"
          ]
        },
        toolCalls: [
          {
            id: "t1",
            name: "query_traces",
            summary: "region=fra1 window=60m",
            status: "done",
            durationMs: 184,
            output: '{\n  "samples": 48210,\n  "p99_ms": 186.4,\n  "cause": "origin_keepalive_eviction",\n  "route": "/v2/billing/usage"\n}'
          },
          {
            id: "t2",
            name: "read_file",
            summary: "edge/gateway.config.ts",
            status: "done",
            durationMs: 62,
            output: "keepAliveTimeoutMs: 15000\noriginTimeoutMs: 4500"
          }
        ],
        content:
          "找到原因了。回源连接的保活时间只有 15 秒，高峰期 fra1 的大部分请求都要重新握手。把保活改成 65 秒，再加一个 900 毫秒的软超时和一次对冲重试，p99 应该能回到 120 毫秒以内。",
        artifact: {
          filename: "edge/gateway.config.ts",
          code: 'export const originPool = {\n  region: "fra1",\n  keepAliveTimeoutMs: 65_000,\n  originTimeoutMs: 900,\n  hedgedRetry: { enabled: true, delayMs: 240 }\n};'
        }
      },
      {
        id: "m3",
        role: "user",
        time: "14:31",
        content: "先发到金丝雀环境，撑得住再告诉我。"
      },
      {
        id: "m4",
        role: "assistant",
        reasoning: {
          duration: "0.8 秒",
          open: true,
          steps: [
            "补丁只改一个配置文件，先在 fra1 切 5% 流量做金丝雀就够了。",
            "开始发布前要先从密钥库取部署令牌。"
          ]
        },
        toolCalls: [
          {
            id: "t3",
            name: "apply_patch",
            summary: "edge/gateway.config.ts",
            status: "error",
            durationMs: 310,
            output: "Error: 部署令牌 3 分钟前已过期"
          },
          {
            id: "t4",
            name: "refresh_token",
            summary: "scope=deploy",
            status: "running"
          }
        ],
        content: "第一次尝试因为部署令牌过期失败了。我正在刷新令牌，然后重试金丝雀发布。"
      }
    ],
    starters: [
      { id: "s1", label: "各区域的 5xx 比例是多少？", prompt: "查看过去 30 分钟各区域的 5xx 比例" },
      { id: "s2", label: "哪些路由被限流最多？", prompt: "今天哪五条路由触发限流最多？" }
    ]
  }
};
