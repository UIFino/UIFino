import type {
  ArtifactRevision,
  ArtifactSplitPaneLabels,
  ArtifactWorkspace
} from "../artifact-split-pane";

export interface ArtifactSplitBundle {
  readonly ready: ArtifactWorkspace;
  readonly loading: ArtifactWorkspace;
  readonly empty: ArtifactWorkspace;
  readonly error: ArtifactWorkspace;
  readonly labels: ArtifactSplitPaneLabels;
}

const revV2: ArtifactRevision = {
  id: "rev-v2",
  version: "v2",
  filename: "rate-limit.ts",
  rules: [
    { route: "/api/auth", limit: "10 req", window: "60s" },
    { route: "/api/upload", limit: "25 req", window: "60s" },
    { route: "/api/webhook", limit: "120 req", window: "60s" }
  ],
  codeLines: [
    "import { slidingWindow } from \"./limiter\";",
    "",
    "export const rules = {",
    "  \"/api/auth\": slidingWindow({ limit: 10, windowMs: 60_000 }),",
    "  \"/api/upload\": slidingWindow({ limit: 25, windowMs: 60_000 }),",
    "  \"/api/webhook\": slidingWindow({ limit: 120, windowMs: 60_000 }),",
    "} as const;",
    "",
    "export async function checkRateLimit(path: keyof typeof rules, ip: string) {",
    "  const res = await rules[path].consume(ip);",
    "  return { allowed: res.ok, retryAfter: res.resetSeconds };",
    "}"
  ],
  diffLines: [
    { kind: "ctx", text: "export const rules = {" },
    { kind: "del", text: "  \"/api/auth\": slidingWindow({ limit: 20, windowMs: 60_000 })," },
    { kind: "add", text: "  \"/api/auth\": slidingWindow({ limit: 10, windowMs: 60_000 })," },
    { kind: "add", text: "  \"/api/upload\": slidingWindow({ limit: 25, windowMs: 60_000 })," },
    { kind: "add", text: "  \"/api/webhook\": slidingWindow({ limit: 120, windowMs: 60_000 })," },
    { kind: "ctx", text: "} as const;" }
  ]
};

const revV2Broken: ArtifactRevision = {
  ...revV2,
  codeLines: revV2.codeLines.map((line, idx) =>
    idx === 4
      ? "  \"/api/upload\": slidingWindow({ limit: 25, windowMs: \"60s\" }),"
      : line
  )
};

const revV1: ArtifactRevision = {
  id: "rev-v1",
  version: "v1",
  filename: "rate-limit.ts",
  rules: [{ route: "/api/auth", limit: "20 req", window: "60s" }],
  codeLines: [
    "import { slidingWindow } from \"./limiter\";",
    "",
    "export const rules = {",
    "  \"/api/auth\": slidingWindow({ limit: 20, windowMs: 60_000 }),",
    "} as const;",
    "",
    "export async function checkRateLimit(ip: string) {",
    "  const res = await rules[\"/api/auth\"].consume(ip);",
    "  return { allowed: res.ok };",
    "}"
  ],
  diffLines: [
    { kind: "add", text: "export const rules = {" },
    { kind: "add", text: "  \"/api/auth\": slidingWindow({ limit: 20, windowMs: 60_000 })," },
    { kind: "add", text: "} as const;" }
  ]
};

export const content: Record<"en" | "zh", ArtifactSplitBundle> = {
  en: {
    ready: {
      title: "Rate limiter middleware",
      defaultRevisionId: "rev-v2",
      revisions: [revV2, revV1],
      messages: [
        {
          id: "m1",
          role: "user",
          text: "Tighten /api/auth to 10 req/min and add upload and webhook limits."
        },
        {
          id: "m2",
          role: "assistant",
          text: "Updated route quotas and added retryAfter seconds to the response.",
          revisionId: "rev-v2"
        }
      ]
    },
    loading: {
      title: "Rate limiter middleware",
      defaultRevisionId: "rev-v2",
      revisions: [revV2, revV1],
      loadingText: "Updating rate-limit.ts…",
      messages: [
        {
          id: "m1",
          role: "user",
          text: "Bypass rate limits for internal health-check IPs."
        }
      ]
    },
    empty: {
      title: "Rate limiter middleware",
      defaultRevisionId: "rev-v2",
      revisions: [revV2, revV1],
      messages: [],
      starters: [
        {
          id: "s1",
          label: "Add sliding-window limits for auth and upload routes",
          prompt: "Add sliding-window rate limits for /api/auth and /api/upload."
        },
        {
          id: "s2",
          label: "Return Retry-After headers when quota is exceeded",
          prompt: "Include retryAfter seconds when a route exceeds its quota."
        }
      ]
    },
    error: {
      title: "Rate limiter middleware",
      defaultRevisionId: "rev-v2",
      revisions: [revV2Broken, revV1],
      fixedRevision: revV2,
      errorLine: 5,
      errorMessage: "Line 5: windowMs expects number, got string \"60s\".",
      messages: [
        {
          id: "m1",
          role: "user",
          text: "Add a 25 req/min rule for /api/upload."
        },
        {
          id: "m2",
          role: "assistant",
          text: "Type check caught an invalid windowMs value on line 5.",
          revisionId: "rev-v2"
        }
      ]
    },
    labels: {
      previewTab: "Preview",
      codeTab: "Code",
      diffTab: "Diff",
      versionAria: "Select version",
      copy: "Copy code",
      copied: "Copied",
      colRoute: "Route",
      colLimit: "Limit",
      colWindow: "Window",
      promptPlaceholder: "Ask a follow-up…",
      sendAria: "Send message",
      replyAck: "Updated rate-limit.ts with your changes.",
      emptyTitle: "No artifact yet",
      emptyDescription: "Send a prompt to generate route rules and code.",
      emptyAction: "Load example",
      fixAction: "Fix"
    }
  },
  zh: {
    ready: {
      title: "限流中间件",
      defaultRevisionId: "rev-v2",
      revisions: [revV2, revV1],
      messages: [
        {
          id: "m1",
          role: "user",
          text: "将 /api/auth 收紧到每分钟 10 次，并补上上传与回调接口配额。"
        },
        {
          id: "m2",
          role: "assistant",
          text: "已更新各路由滑动窗口配额，并在返回值中附上 retryAfter 秒数。",
          revisionId: "rev-v2"
        }
      ]
    },
    loading: {
      title: "限流中间件",
      defaultRevisionId: "rev-v2",
      revisions: [revV2, revV1],
      loadingText: "正在更新 rate-limit.ts…",
      messages: [
        {
          id: "m1",
          role: "user",
          text: "对内部健康检查网段跳过限流计数。"
        }
      ]
    },
    empty: {
      title: "限流中间件",
      defaultRevisionId: "rev-v2",
      revisions: [revV2, revV1],
      messages: [],
      starters: [
        {
          id: "s1",
          label: "为登录与上传接口添加滑动窗口限流",
          prompt: "为 /api/auth 与 /api/upload 配置每分钟滑动窗口限流。"
        },
        {
          id: "s2",
          label: "超限时返回 Retry-After 重试秒数",
          prompt: "当请求触发限流时返回剩余重置秒数。"
        }
      ]
    },
    error: {
      title: "限流中间件",
      defaultRevisionId: "rev-v2",
      revisions: [revV2Broken, revV1],
      fixedRevision: revV2,
      errorLine: 5,
      errorMessage: "第 5 行类型错误：windowMs 需为毫秒数值，当前为 \"60s\"。",
      messages: [
        {
          id: "m1",
          role: "user",
          text: "新增 /api/upload 每分钟 25 次限流规则。"
        },
        {
          id: "m2",
          role: "assistant",
          text: "类型检查发现第 5 行 windowMs 参数类型不匹配。",
          revisionId: "rev-v2"
        }
      ]
    },
    labels: {
      previewTab: "预览",
      codeTab: "代码",
      diffTab: "差异",
      versionAria: "选择版本",
      copy: "复制代码",
      copied: "已复制",
      colRoute: "路由",
      colLimit: "配额",
      colWindow: "窗口",
      promptPlaceholder: "继续提问或修改…",
      sendAria: "发送消息",
      replyAck: "已按要求更新 rate-limit.ts。",
      emptyTitle: "暂无生成产物",
      emptyDescription: "发送指令以生成路由限流配置与源码。",
      emptyAction: "载入示例",
      fixAction: "修复"
    }
  }
};
