import type {
  PromptComposerLabels,
  PromptComposerValue,
  PromptModel,
  PromptStarter
} from "../prompt-composer";

export interface PromptComposerBundle {
  readonly models: readonly PromptModel[];
  readonly ready: PromptComposerValue;
  readonly loading: PromptComposerValue;
  readonly empty: PromptComposerValue;
  readonly error: PromptComposerValue;
  readonly labels: PromptComposerLabels;
}

const enModels: readonly PromptModel[] = [
  { id: "sonnet-4-5", name: "Sonnet 4.5" },
  { id: "opus-4-5", name: "Opus 4.5" },
  { id: "haiku-4-5", name: "Haiku 4.5" }
];

const enStarters: readonly PromptStarter[] = [
  {
    id: "summarize-pr",
    label: "Summarize PR",
    prompt: "Summarize the breaking changes and migration steps in this pull request."
  },
  {
    id: "write-sql",
    label: "Write SQL",
    prompt: "Write a Postgres query for active subscriptions grouped by billing interval."
  },
  {
    id: "explain-error",
    label: "Explain error",
    prompt: "Explain why this hydration mismatch happens and show the minimal fix."
  },
  {
    id: "draft-tests",
    label: "Draft tests",
    prompt: "Write Vitest unit tests covering token expiry, refresh race and retry backoff."
  }
];

const zhStarters: readonly PromptStarter[] = [
  {
    id: "summarize-pr",
    label: "总结变更",
    prompt: "总结本次合并请求中的破坏性变更与升级步骤。"
  },
  {
    id: "write-sql",
    label: "编写 SQL",
    prompt: "编写按计费周期统计活跃订阅数的 Postgres 查询语句。"
  },
  {
    id: "explain-error",
    label: "排查报错",
    prompt: "定位这段服务端渲染水合不一致报错的原因并给出最小修复。"
  },
  {
    id: "draft-tests",
    label: "生成测试",
    prompt: "为令牌过期自动刷新、并发竞态与退避重试补充 Vitest 单元测试。"
  }
];

export const content: Record<"en" | "zh", PromptComposerBundle> = {
  en: {
    models: enModels,
    ready: {
      modelId: "sonnet-4-5",
      prompt:
        "Refactor useAuth to refresh tokens before expiry and add retry backoff.",
      webSearch: false,
      attachments: [
        { id: "att-schema", name: "schema.sql", size: "14 KB" },
        { id: "att-auth", name: "use-auth.ts", size: "6 KB" }
      ],
      starters: enStarters
    },
    loading: {
      modelId: "sonnet-4-5",
      prompt:
        "Refactor useAuth to refresh tokens before expiry and add retry backoff.",
      webSearch: true,
      attachments: [{ id: "att-auth", name: "use-auth.ts", size: "6 KB" }]
    },
    empty: {
      modelId: "sonnet-4-5",
      prompt: "",
      webSearch: false,
      attachments: [],
      starters: enStarters
    },
    error: {
      modelId: "sonnet-4-5",
      prompt:
        "Check slow query plans and suggest missing composite indexes.",
      webSearch: false,
      attachments: [
        { id: "att-schema", name: "schema.sql", size: "14 KB" },
        { id: "att-dump", name: "prod-dump.sql", size: "38.4 MB", invalid: true }
      ],
      errorMessage: "File exceeds 25 MB"
    },
    labels: {
      placeholder: "Ask anything…",
      attach: "Attach files",
      removeAttachment: "Remove file",
      webSearch: "Search",
      modelAria: "Select model",
      send: "Send prompt",
      stop: "Stop generation",
      loadingStatus: "Generating response",
      removeInvalid: "Remove"
    }
  },
  zh: {
    models: enModels,
    ready: {
      modelId: "sonnet-4-5",
      prompt: "重构 useAuth，在令牌过期前自动刷新并加上退避重试。",
      webSearch: false,
      attachments: [
        { id: "att-schema", name: "schema.sql", size: "14 KB" },
        { id: "att-auth", name: "use-auth.ts", size: "6 KB" }
      ],
      starters: zhStarters
    },
    loading: {
      modelId: "sonnet-4-5",
      prompt: "重构 useAuth，在令牌过期前自动刷新并加上退避重试。",
      webSearch: true,
      attachments: [{ id: "att-auth", name: "use-auth.ts", size: "6 KB" }]
    },
    empty: {
      modelId: "sonnet-4-5",
      prompt: "",
      webSearch: false,
      attachments: [],
      starters: zhStarters
    },
    error: {
      modelId: "sonnet-4-5",
      prompt: "检查慢查询执行计划并给出复合索引建议。",
      webSearch: false,
      attachments: [
        { id: "att-schema", name: "schema.sql", size: "14 KB" },
        { id: "att-dump", name: "prod-dump.sql", size: "38.4 MB", invalid: true }
      ],
      errorMessage: "文件超过 25 MB"
    },
    labels: {
      placeholder: "输入问题，或添加文件…",
      attach: "添加文件",
      removeAttachment: "移除文件",
      webSearch: "联网",
      modelAria: "选择模型",
      send: "发送",
      stop: "停止",
      loadingStatus: "正在生成",
      removeInvalid: "移除"
    }
  }
};
