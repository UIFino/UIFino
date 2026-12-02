export const content = {
  en: {
    title: "Ship every push.\nRoll back in one click.",
    description: "Halcyon gives each git push a preview URL, and streams the logs while it builds.",
    primaryAction: "Start deploying",
    secondaryAction: "Read the docs",
    deployment: {
      project: "storefront",
      environment: "Production",
      commit: "fix: keep cart badge in sync after checkout",
      meta: "a41f9c2 on main by Maya Chen, 38s ago",
      status: "Ready",
      steps: [
        { id: "build", label: "Build", duration: "41s", state: "done" },
        { id: "checks", label: "Checks", duration: "12s", state: "done" },
        { id: "deploy", label: "Deploy", duration: "6s", state: "done" },
        { id: "live", label: "Live", duration: "now", state: "active" }
      ],
      logTitle: "Build log",
      logs: [
        { time: "14:02:07", text: "Cloning storefront@a41f9c2", tone: "muted" },
        { time: "14:02:09", text: "Restored 1,284 packages from cache", tone: "muted" },
        { time: "14:02:12", text: "pnpm build", tone: "default" },
        { time: "14:02:31", text: "Compiled 212 routes with no warnings", tone: "default" },
        { time: "14:02:44", text: "Uploaded 86 static assets to the edge", tone: "default" },
        { time: "14:02:49", text: "Promoted to storefront.halcyon.app", tone: "ok" }
      ],
      previewLabel: "Preview",
      previewUrl: "storefront-git-cart-sync.halcyon.app",
      visit: "Visit",
      rollbackTitle: "Previous deployment",
      rollbackMeta: "e07b3d1, live for 2 days",
      rollback: "Roll back",
      checksTitle: "Checks",
      checks: ["Lighthouse 98", "Types passed", "142 tests passed"]
    }
  },
  zh: {
    title: "每次 push 都能上线，\n一键就能回滚。",
    description: "Halcyon 为每次 git push 生成预览地址，并在构建时实时输出日志。",
    primaryAction: "开始部署",
    secondaryAction: "阅读文档",
    deployment: {
      project: "storefront",
      environment: "生产环境",
      commit: "fix: 结账后购物车角标保持同步",
      meta: "a41f9c2，main 分支，Maya Chen 提交于 38 秒前",
      status: "已就绪",
      steps: [
        { id: "build", label: "构建", duration: "41 秒", state: "done" },
        { id: "checks", label: "检查", duration: "12 秒", state: "done" },
        { id: "deploy", label: "部署", duration: "6 秒", state: "done" },
        { id: "live", label: "上线", duration: "现在", state: "active" }
      ],
      logTitle: "构建日志",
      logs: [
        { time: "14:02:07", text: "克隆 storefront@a41f9c2", tone: "muted" },
        { time: "14:02:09", text: "从缓存恢复 1,284 个依赖包", tone: "muted" },
        { time: "14:02:12", text: "pnpm build", tone: "default" },
        { time: "14:02:31", text: "编译 212 个路由，无警告", tone: "default" },
        { time: "14:02:44", text: "已上传 86 个静态资源到边缘节点", tone: "default" },
        { time: "14:02:49", text: "已发布到 storefront.halcyon.app", tone: "ok" }
      ],
      previewLabel: "预览",
      previewUrl: "storefront-git-cart-sync.halcyon.app",
      visit: "访问",
      rollbackTitle: "上一个部署",
      rollbackMeta: "e07b3d1，已上线 2 天",
      rollback: "回滚",
      checksTitle: "检查",
      checks: ["Lighthouse 98", "类型检查通过", "142 项测试通过"]
    }
  }
} as const;
