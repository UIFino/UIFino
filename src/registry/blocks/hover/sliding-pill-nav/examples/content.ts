export type DotTone = "ok" | "warn";

export interface ProjectRow {
  readonly id: string;
  readonly primary: string;
  readonly secondary: string;
  readonly time: string;
  readonly tone: DotTone;
}

export const projectNav = {
  en: {
    project: "web-console",
    domain: "app.uifino.dev",
    navLabel: "Project sections",
    tabs: [
      { id: "overview", label: "Overview" },
      { id: "deployments", label: "Deployments", count: 4 },
      { id: "analytics", label: "Analytics" },
      { id: "logs", label: "Logs" }
    ],
    rows: {
      overview: [
        { id: "o1", primary: "Production", secondary: "Ready", time: "2m ago", tone: "ok" as DotTone },
        { id: "o2", primary: "Edge network", secondary: "6 regions", time: "Healthy", tone: "ok" as DotTone },
        { id: "o3", primary: "TLS certificate", secondary: "Auto-renew", time: "Valid", tone: "ok" as DotTone }
      ],
      deployments: [
        { id: "d1", primary: "main", secondary: "Production", time: "2m ago", tone: "ok" as DotTone },
        { id: "d2", primary: "feat/sso", secondary: "Preview", time: "18m ago", tone: "ok" as DotTone },
        { id: "d3", primary: "fix/table", secondary: "Preview", time: "1h ago", tone: "warn" as DotTone }
      ],
      analytics: [
        { id: "a1", primary: "/pricing", secondary: "Top page", time: "1,420", tone: "ok" as DotTone },
        { id: "a2", primary: "/docs/cli", secondary: "Docs", time: "980", tone: "ok" as DotTone },
        { id: "a3", primary: "/changelog", secondary: "Updates", time: "610", tone: "ok" as DotTone }
      ],
      logs: [
        { id: "l1", primary: "GET /api/session", secondary: "200", time: "18 ms", tone: "ok" as DotTone },
        { id: "l2", primary: "POST /api/webhooks", secondary: "200", time: "42 ms", tone: "ok" as DotTone },
        { id: "l3", primary: "GET /api/export", secondary: "429", time: "6 ms", tone: "warn" as DotTone }
      ]
    }
  },
  zh: {
    project: "web-console",
    domain: "app.uifino.dev",
    navLabel: "项目导航",
    tabs: [
      { id: "overview", label: "概览" },
      { id: "deployments", label: "部署", count: 4 },
      { id: "analytics", label: "统计" },
      { id: "logs", label: "日志" }
    ],
    rows: {
      overview: [
        { id: "o1", primary: "生产环境", secondary: "运行中", time: "2 分钟前", tone: "ok" as DotTone },
        { id: "o2", primary: "边缘节点", secondary: "6 个区域", time: "正常", tone: "ok" as DotTone },
        { id: "o3", primary: "TLS 证书", secondary: "自动续期", time: "有效", tone: "ok" as DotTone }
      ],
      deployments: [
        { id: "d1", primary: "main", secondary: "生产环境", time: "2 分钟前", tone: "ok" as DotTone },
        { id: "d2", primary: "feat/sso", secondary: "预览环境", time: "18 分钟前", tone: "ok" as DotTone },
        { id: "d3", primary: "fix/table", secondary: "预览环境", time: "1 小时前", tone: "warn" as DotTone }
      ],
      analytics: [
        { id: "a1", primary: "/pricing", secondary: "访问量", time: "1,420", tone: "ok" as DotTone },
        { id: "a2", primary: "/docs/cli", secondary: "访问量", time: "980", tone: "ok" as DotTone },
        { id: "a3", primary: "/changelog", secondary: "访问量", time: "610", tone: "ok" as DotTone }
      ],
      logs: [
        { id: "l1", primary: "GET /api/session", secondary: "200", time: "18 ms", tone: "ok" as DotTone },
        { id: "l2", primary: "POST /api/webhooks", secondary: "200", time: "42 ms", tone: "ok" as DotTone },
        { id: "l3", primary: "GET /api/export", secondary: "429", time: "6 ms", tone: "warn" as DotTone }
      ]
    }
  }
} as const;

export const canvasToolbar = {
  en: {
    title: "Frame",
    navLabel: "Inspector mode",
    shortcutHint: "Keys 1–3",
    disabledItem: { id: "export", label: "Export" },
    modes: [
      {
        id: "design",
        label: "Design",
        key: "1",
        specs: [
          { label: "Width", value: "360 px" },
          { label: "Padding", value: "16 px" },
          { label: "Radius", value: "12 px" },
          { label: "Gap", value: "8 px" }
        ]
      },
      {
        id: "prototype",
        label: "Prototype",
        key: "2",
        specs: [
          { label: "Trigger", value: "Click" },
          { label: "Action", value: "Push" },
          { label: "Curve", value: "Spring" },
          { label: "Duration", value: "220 ms" }
        ]
      },
      {
        id: "code",
        label: "Code",
        key: "3",
        specs: [
          { label: "Display", value: "flex" },
          { label: "Width", value: "360px" },
          { label: "Padding", value: "16px" },
          { label: "Radius", value: "12px" }
        ]
      }
    ]
  },
  zh: {
    title: "画板图层",
    navLabel: "面板模式",
    shortcutHint: "数字键 1–3",
    disabledItem: { id: "export", label: "导出" },
    modes: [
      {
        id: "design",
        label: "设计",
        key: "1",
        specs: [
          { label: "宽度", value: "360 px" },
          { label: "内距", value: "16 px" },
          { label: "圆角", value: "12 px" },
          { label: "间距", value: "8 px" }
        ]
      },
      {
        id: "prototype",
        label: "交互",
        key: "2",
        specs: [
          { label: "触发", value: "点击" },
          { label: "动作", value: "推入" },
          { label: "曲线", value: "弹簧" },
          { label: "时长", value: "220 ms" }
        ]
      },
      {
        id: "code",
        label: "代码",
        key: "3",
        specs: [
          { label: "布局", value: "flex" },
          { label: "宽度", value: "360px" },
          { label: "内距", value: "16px" },
          { label: "圆角", value: "12px" }
        ]
      }
    ]
  }
} as const;
