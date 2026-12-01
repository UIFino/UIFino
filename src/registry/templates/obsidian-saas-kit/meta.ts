import type { StarterTemplateSpec } from "../_taxonomy";
import { ObsidianSaasSandbox } from "./sandbox";
import { filesSource } from "./source";

export const obsidianSaasKit: StarterTemplateSpec = {
  id: "obsidian-saas-kit",
  kind: "starter",
  scene: "saas",
  category: "SaaS",
  name: "Cadence SaaS",
  nameZh: "节拍协作官网",
  stack: "Next.js 15 · 5 Pages",
  defaultMode: "dark",
  skinId: "linear",
  skinLabel: "Linear DESIGN.md",
  compatibleSkinIds: [
    "linear",
    "vercel",
    "raycast",
    "monochrome-minimal",
    "clean-saas"
  ],
  references: ["linear.app", "vercel.com", "raycast.com"],
  covers: {
    dark: "/templates/obsidian-saas-kit/cover-dark.jpg",
    light: "/templates/obsidian-saas-kit/cover-light.jpg",
    enDark: "/templates/obsidian-saas-kit/cover-en-dark.jpg",
    enLight: "/templates/obsidian-saas-kit/cover-en-light.jpg"
  },
  accent: "#5E6AD2",
  canvas: "#08090A",
  surface: "#111215",
  border: "#23252C",
  pagesCount: 5,
  routes: ["Landing", "Pricing", "Changelog", "Docs", "Sign In"],
  dependencies: ["lucide-react"],
  descEn:
    "Five-route product planning & engineering collaboration starter with interactive cycle views and seat calculator.",
  descZh:
    "面向产品与工程团队的五路由研发协作官网，内置交互式迭代工作台、席位算价器、更新日志、开发文档与通行密钥登录。",
  filesSource,
  SandboxComponent: ObsidianSaasSandbox,
  detailOverride: {
    goodForZh: [
      "开发者工具、研发效能与 B2B SaaS 的完整多路由产品官网",
      "强调 1px 细线结构、键盘优先交互与明暗双模兼容换肤的工程团队",
      "基于统一 --tpl-* 令牌与 DESIGN.md，由 AI 辅助持续扩写新业务页面"
    ],
    goodForEn: [
      "Multi-route product websites for developer tools and B2B SaaS teams",
      "Strict 1px hairline surfaces with keyboard-first interactive product framing",
      "Unified --tpl-* tokens and DESIGN.md ready for AI-assisted route expansion"
    ],
    notForZh: ["重图文海报型零售电商", "高饱和度卡通游戏社区"],
    notForEn: ["Heavy photographic retail storefronts", "High-chroma playful consumer apps"],
    fontDisplay: "Inter Variable",
    fontBody: "Inter Variable",
    fontMono: "Berkeley Mono",
    licenseNoteZh:
      "采用 Inter 与等宽字体栈，全部五路由工程源码与 DESIGN.md 零锁定可商用。",
    licenseNoteEn:
      "Built on Inter and monospace stacks with zero-lock-in commercial-ready source code.",
    routePages: [
      {
        path: "/",
        labelZh: "产品首页",
        labelEn: "Landing",
        summaryZh:
          "吸顶四栏导航、交互式研发工作台检视器（看板/时间线/指令流切换）、单色团队带与四格核心工作流拆解。",
        summaryEn:
          "Sticky 4-item header, interactive workspace inspector (board/timeline/commands), monochrome team strip, and 4-pillar workflow grid.",
        kind: "landing",
        thumbDark: "/templates/obsidian-saas-kit/route-home-dark.jpg",
        thumbLight: "/templates/obsidian-saas-kit/route-home-light.jpg"
      },
      {
        path: "/pricing",
        labelZh: "定价方案",
        labelEn: "Pricing",
        summaryZh:
          "按月/按年立省 20% 切换、5–100 席位实时滑块算价、三档 1px 分割套餐列与四条可折叠采购常见问题。",
        summaryEn:
          "Monthly/annual 20% toggle, interactive 5–100 seat calculator, three hairline tiers, and collapsible procurement FAQ.",
        kind: "pricing",
        thumbDark: "/templates/obsidian-saas-kit/route-pricing-dark.jpg",
        thumbLight: "/templates/obsidian-saas-kit/route-pricing-light.jpg"
      },
      {
        path: "/changelog",
        labelZh: "更新日志",
        labelEn: "Changelog",
        summaryZh:
          "支持按全部/工作流/命令行/安全实时筛选的版本发布时间线，附改进摘要与对应快捷键提示。",
        summaryEn:
          "Category-filterable release timeline covering Workflow, CLI, and Security milestones with keyboard shortcut hints.",
        kind: "changelog",
        thumbDark: "/templates/obsidian-saas-kit/route-changelog-dark.jpg",
        thumbLight: "/templates/obsidian-saas-kit/route-changelog-light.jpg"
      },
      {
        path: "/docs",
        labelZh: "开发文档",
        labelEn: "Docs",
        summaryZh:
          "左侧目录树切换四篇独立指南，中间正文配一键复制代码块，右侧提供本页小节索引。",
        summaryEn:
          "Three-column docs reader switching four guides with copy-feedback code blocks and an on-this-page outline.",
        kind: "docs",
        thumbDark: "/templates/obsidian-saas-kit/route-docs-dark.jpg",
        thumbLight: "/templates/obsidian-saas-kit/route-docs-light.jpg"
      },
      {
        path: "/login",
        labelZh: "工作区登录",
        labelEn: "Sign In",
        summaryZh:
          "硬件通行密钥、GitHub 组织授权与带邮箱格式校验错误态和发送成功反馈的单次登录表单。",
        summaryEn:
          "Hardware Passkey, GitHub organization OAuth, and validated one-time work email sign-in card.",
        kind: "login",
        thumbDark: "/templates/obsidian-saas-kit/route-login-dark.jpg",
        thumbLight: "/templates/obsidian-saas-kit/route-login-light.jpg"
      }
    ],
    includedBlocks: [
      {
        id: "navbar-sticky-flyout",
        href: "/components/navbars/navbar-sticky-flyout",
        nameZh: "吸顶结构化顶栏",
        nameEn: "Sticky Architectural Navbar",
        roleZh: "共享导航壳层",
        roleEn: "App Shell Header"
      },
      {
        id: "hero-telemetry-counter",
        href: "/components/hero/hero-telemetry-counter",
        nameZh: "交互式工作台首屏",
        nameEn: "Interactive Workspace Hero",
        roleZh: "首页核心舞台",
        roleEn: "Hero Fold"
      },
      {
        id: "bento-protocol-grid",
        href: "/components/bento/bento-protocol-grid",
        nameZh: "四格工作流矩阵",
        nameEn: "Workflow Pillars Grid",
        roleZh: "能力拆解矩阵",
        roleEn: "Capabilities"
      },
      {
        id: "pricing-3tier-divided",
        href: "/components/pricing/pricing-3tier-divided",
        nameZh: "1px 分割三档定价",
        nameEn: "Three-Tier Divided Pricing",
        roleZh: "商业报价页",
        roleEn: "Pricing Route"
      },
      {
        id: "auth-passkey-card",
        href: "/components/auth/auth-passkey-card",
        nameZh: "Passkey 通行密钥卡",
        nameEn: "Passkey Auth Card",
        roleZh: "登录路由核心",
        roleEn: "Login Route"
      },
      {
        id: "footer-architectural-columns",
        href: "/components/footers/footer-architectural-columns",
        nameZh: "多栏结构化页脚",
        nameEn: "Architectural Footer",
        roleZh: "全站底部索引",
        roleEn: "Shared Footer"
      }
    ]
  }
};
