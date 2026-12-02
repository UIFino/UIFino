import {
  Globe,
  GitPullRequest,
  History,
  KeyRound,
  Layers,
  Link,
  Rocket,
  ScrollText,
  Settings
} from "lucide-react";
import type { CommandPaletteGroup, CommandPaletteLabels } from "../command-palette";

interface PaletteContent {
  readonly context: string;
  readonly labels: CommandPaletteLabels;
  readonly groups: readonly CommandPaletteGroup[];
  readonly missQuery: string;
}

export const content: Record<"en" | "zh", PaletteContent> = {
  en: {
    context: "halcyon / web-app",
    missQuery: "kubernetes ingress",
    labels: {
      placeholder: "Type a command or search…",
      empty: "No commands match that search.",
      open: "Open",
      actions: "Actions",
      error: "Commands didn't load. Check your connection and try again.",
      retry: "Retry"
    },
    groups: [
      {
        heading: "Recent",
        items: [
          { id: "rollback", label: "Roll back deploy 4821", hint: "production", icon: History },
          { id: "pr", label: "Open pull request 312", hint: "fix: cache headers on /assets", icon: GitPullRequest }
        ]
      },
      {
        heading: "Actions",
        items: [
          { id: "redeploy", label: "Redeploy production", icon: Rocket, shortcut: ["⌘", "⇧", "D"], keywords: ["ship", "release"] },
          { id: "env", label: "Add environment variable", icon: KeyRound, shortcut: ["⌘", "E"], keywords: ["secret", "env"] },
          { id: "copy-url", label: "Copy preview URL", icon: Link, shortcut: ["⌘", "L"] }
        ]
      },
      {
        heading: "Go to",
        items: [
          { id: "deployments", label: "Deployments", icon: Layers, shortcut: ["G", "D"] },
          { id: "logs", label: "Runtime logs", icon: ScrollText, shortcut: ["G", "L"] },
          { id: "domains", label: "Domains", icon: Globe, shortcut: ["G", "O"] },
          { id: "settings", label: "Project settings", icon: Settings, shortcut: ["G", "S"] }
        ]
      }
    ]
  },
  zh: {
    context: "halcyon / web-app",
    missQuery: "集群入口",
    labels: {
      placeholder: "输入命令或搜索…",
      empty: "没有匹配的命令",
      open: "打开",
      actions: "更多操作",
      error: "命令没加载出来，检查网络后重试。",
      retry: "重试"
    },
    groups: [
      {
        heading: "最近",
        items: [
          { id: "rollback", label: "回滚部署 4821", hint: "生产环境", icon: History },
          { id: "pr", label: "打开合并请求 312", hint: "修复 /assets 缓存头", icon: GitPullRequest }
        ]
      },
      {
        heading: "操作",
        items: [
          { id: "redeploy", label: "重新部署生产环境", icon: Rocket, shortcut: ["⌘", "⇧", "D"], keywords: ["发布", "上线"] },
          { id: "env", label: "添加环境变量", icon: KeyRound, shortcut: ["⌘", "E"], keywords: ["密钥", "env"] },
          { id: "copy-url", label: "复制预览链接", icon: Link, shortcut: ["⌘", "L"] }
        ]
      },
      {
        heading: "跳转",
        items: [
          { id: "deployments", label: "部署记录", icon: Layers, shortcut: ["G", "D"] },
          { id: "logs", label: "运行日志", icon: ScrollText, shortcut: ["G", "L"] },
          { id: "domains", label: "域名", icon: Globe, shortcut: ["G", "O"] },
          { id: "settings", label: "项目设置", icon: Settings, shortcut: ["G", "S"] }
        ]
      }
    ]
  }
};
