import type { StarterTemplateSpec } from "../_taxonomy";
import { ParchmentAgentDeskSandbox } from "./sandbox";
import { filesSource } from "./source";

export const parchmentAgentDesk: StarterTemplateSpec = {
  id: "parchment-agent-desk",
  kind: "starter",
  scene: "ai-studio",
  category: "AI Studio",
  name: "Atelier Desk",
  nameZh: "案头工坊",
  stack: "Next.js 15 · 4 Pages",
  defaultMode: "light",
  skinId: "claude",
  skinLabel: "Claude DESIGN.md",
  compatibleSkinIds: [
    "claude",
    "editorial-serif",
    "clean-saas",
    "linear",
    "monochrome-minimal"
  ],
  references: ["claude.ai", "notion.so", "perplexity.ai"],
  covers: {
    dark: "/templates/parchment-agent-desk/cover-dark.jpg",
    light: "/templates/parchment-agent-desk/cover-light.jpg",
    enDark: "/templates/parchment-agent-desk/cover-en-dark.jpg",
    enLight: "/templates/parchment-agent-desk/cover-en-light.jpg"
  },
  accent: "#B85232",
  canvas: "#FAF9F5",
  surface: "#FFFFFF",
  border: "#E6E2D8",
  pagesCount: 4,
  routes: ["Chat", "Artifacts", "Prompts", "Settings"],
  dependencies: ["lucide-react"],
  descEn:
    "Warm parchment editorial AI agent workspace with split-pane artifacts, prompt variable builder, and workspace governance.",
  descZh:
    "面向研究分析、产品策划与深度写作团队的暖纸衬线 AI 智能体工作台，内置对话产物分栏、产物检索库、变量提示词工坊与权限密钥设置。",
  filesSource,
  SandboxComponent: ParchmentAgentDeskSandbox,
  detailOverride: {
    goodForZh: [
      "研究分析、深度写作、咨询投研与知识型 AI 智能体工作台",
      "强调暖白纸感、衬线长文阅读舒适度与对话/产物实时分栏的产品",
      "基于统一 --tpl-* 令牌与 DESIGN.md，由 AI 快速扩写新工具子路由"
    ],
    goodForEn: [
      "Research analysis, editorial writing, and knowledge-grounded AI workspaces",
      "Warm parchment typography with split-pane live artifact inspection",
      "Unified --tpl-* tokens and DESIGN.md ready for AI-assisted expansion"
    ],
    notForZh: ["高密度暗黑高频交易终端", "炫彩霓虹游戏社区门户"],
    notForEn: ["High-frequency dark trading terminals", "Neon gaming community portals"],
    fontDisplay: "Newsreader",
    fontBody: "Inter Variable",
    fontMono: "JetBrains Mono",
    licenseNoteZh:
      "内置 Newsreader 衬线与 Inter 正文字体栈，全部四路由工程源码与 DESIGN.md 零锁定可商用。",
    licenseNoteEn:
      "Configured with Newsreader serif and Inter body stacks; zero-lock-in commercial-ready source.",
    routePages: [
      {
        path: "/",
        labelZh: "主对话席",
        labelEn: "Chat",
        summaryZh:
          "可切换三条历史研究会话、含可折叠推理轨迹与实时发送指令框，右侧联动大纲/对比表/Markdown 三态产物面板。",
        summaryEn:
          "Switchable research threads with collapsible reasoning trails, live message composer, and synchronized outline/table/Markdown artifact pane.",
        kind: "chat",
        thumbDark: "/templates/parchment-agent-desk/route-home-dark.jpg",
        thumbLight: "/templates/parchment-agent-desk/route-home-light.jpg"
      },
      {
        path: "/artifacts",
        labelZh: "产物预览库",
        labelEn: "Artifacts",
        summaryZh:
          "按方案文档、调研表与结构化提纲分类筛选并支持实时搜索，点击任意卡片原地展开详尽正文阅读与复制。",
        summaryEn:
          "Filterable and searchable archive of proposals, research matrices, and outlines with in-place reading preview and copy feedback.",
        kind: "docs",
        thumbDark: "/templates/parchment-agent-desk/route-artifacts-dark.jpg",
        thumbLight: "/templates/parchment-agent-desk/route-artifacts-light.jpg"
      },
      {
        path: "/prompts",
        labelZh: "提示词工坊",
        labelEn: "Prompts",
        summaryZh:
          "按场景切换团队提示词模板，填写产品主题、目标读者与输出结构变量实时拼装结果，支持一键复制或载入对话席。",
        summaryEn:
          "Scene-filtered prompt library with live variable inputs, real-time assembled preview, copy feedback, and one-click handoff to Chat.",
        kind: "dashboard",
        thumbDark: "/templates/parchment-agent-desk/route-prompts-dark.jpg",
        thumbLight: "/templates/parchment-agent-desk/route-prompts-light.jpg"
      },
      {
        path: "/settings",
        labelZh: "工作区设置",
        labelEn: "Settings",
        summaryZh:
          "默认推理深度单选、项目空间记忆与引用开关、团队成员角色切换表以及支持新建与二次确认吊销的 API 密钥管理。",
        summaryEn:
          "Reasoning presets, project memory and citation toggles, interactive member role table, and API key creation/revocation controls.",
        kind: "settings",
        thumbDark: "/templates/parchment-agent-desk/route-settings-dark.jpg",
        thumbLight: "/templates/parchment-agent-desk/route-settings-light.jpg"
      }
    ],
    includedBlocks: [
      {
        id: "navbar-sticky-flyout",
        href: "/components/navbars/navbar-sticky-flyout",
        nameZh: "吸顶工作台顶栏",
        nameEn: "Sticky Editorial Header",
        roleZh: "共享导航壳层",
        roleEn: "App Shell Header"
      },
      {
        id: "ai-chat-agent-thread",
        href: "/components/ai-chat/ai-chat-agent-thread",
        nameZh: "智能体推理对话流",
        nameEn: "Agent Reasoning Thread",
        roleZh: "主对话席核心",
        roleEn: "Chat Workbench"
      },
      {
        id: "sidebar-collapsible-rail",
        href: "/components/sidebars/sidebar-collapsible-rail",
        nameZh: "会话历史侧栏",
        nameEn: "Thread History Rail",
        roleZh: "左侧会话切换",
        roleEn: "Sidebar Rail"
      },
      {
        id: "table-telemetry-directory",
        href: "/components/tables/table-telemetry-directory",
        nameZh: "成员角色与对照表",
        nameEn: "Role & Comparison Table",
        roleZh: "权限与对比数据",
        roleEn: "Data Table"
      },
      {
        id: "form-webhook-modal",
        href: "/components/forms/form-webhook-modal",
        nameZh: "密钥与变量配置表单",
        nameEn: "Key & Prompt Form",
        roleZh: "设置与提示词配置",
        roleEn: "Configuration Form"
      }
    ]
  }
};
