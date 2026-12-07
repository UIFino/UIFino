export const integrationsGrid = {
  en: {
    heading: "Integrations",
    activeSummary: (count: number, total: number) => `${count} / ${total} active`,
    active: "Active",
    off: "Off",
    items: [
      { id: "github", title: "GitHub", description: "Sync commits and pull requests" },
      { id: "slack", title: "Slack", description: "Post deploy alerts to channels" },
      { id: "linear", title: "Linear", description: "Link issues to preview branches" },
      { id: "sentry", title: "Sentry", description: "Track runtime errors and traces" },
      { id: "postgres", title: "Postgres", description: "Branch database on every PR" },
      { id: "webhooks", title: "Webhooks", description: "Stream events to endpoints" }
    ]
  },
  zh: {
    heading: "已连接集成",
    activeSummary: (count: number, total: number) => `已启用 ${count} / ${total}`,
    active: "已启用",
    off: "关闭",
    items: [
      { id: "github", title: "GitHub", description: "同步代码提交与合并请求" },
      { id: "slack", title: "Slack", description: "推送部署通知至频道" },
      { id: "linear", title: "Linear", description: "关联工单与预览分支" },
      { id: "sentry", title: "Sentry", description: "追踪线上异常与调用链" },
      { id: "postgres", title: "Postgres", description: "按分支克隆预览数据库" },
      { id: "webhooks", title: "Webhooks", description: "推送事件至自定义接口" }
    ]
  }
} as const;

export const quickActions = {
  en: {
    heading: "Quick actions",
    triggered: (title: string) => `Triggered: ${title}`,
    items: [
      { id: "new-project", title: "New project", description: "Start from a template", shortcut: "⌘N" },
      { id: "import-repo", title: "Import repo", description: "Connect a Git repository", shortcut: "⌘I" },
      { id: "deploy-preview", title: "Deploy preview", description: "Build current branch", shortcut: "⌘D" },
      { id: "invite-member", title: "Invite member", description: "Add teammates by email", shortcut: "⌘U" }
    ]
  },
  zh: {
    heading: "快捷操作",
    triggered: (title: string) => `已执行：${title}`,
    items: [
      { id: "new-project", title: "新建项目", description: "从模板快速创建", shortcut: "⌘N" },
      { id: "import-repo", title: "导入仓库", description: "连接现有代码库", shortcut: "⌘I" },
      { id: "deploy-preview", title: "部署预览", description: "构建当前分支环境", shortcut: "⌘D" },
      { id: "invite-member", title: "邀请成员", description: "通过邮箱添加协作者", shortcut: "⌘U" }
    ]
  }
} as const;
