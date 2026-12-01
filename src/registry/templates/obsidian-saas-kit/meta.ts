import type { StarterTemplateSpec } from "../_taxonomy";
import { ObsidianSaasSandbox } from "./sandbox";
import { filesSource } from "./source";
import { ObsidianSaasThumbnail } from "./thumbnail";

export const obsidianSaasKit: StarterTemplateSpec = {
  id: "obsidian-saas-kit",
  kind: "starter",
  scene: "saas",
  category: "SaaS",
  name: "Obsidian SaaS",
  nameZh: "黑曜石官网",
  stack: "Next.js 15 · 5 Pages",
  defaultMode: "dark",
  skinId: "linear",
  skinLabel: "Linear DESIGN.md",
  compatibleSkinIds: ["linear", "vercel", "raycast", "hairline-grid", "monochrome-minimal", "clean-saas"],
  references: ["linear.app", "vercel.com", "raycast.com"],
  accent: "#5E6AD2",
  canvas: "#08090A",
  surface: "#121316",
  border: "#23252A",
  pagesCount: 5,
  routes: ["Landing", "Pricing", "Changelog", "Docs", "Sign In"],
  dependencies: ["lucide-react"],
  descEn: "High-density product marketing & onboarding starter wired with 1px hairline grids.",
  descZh: "包含产品首页、三档定价、更新日志、文档检索与通行密钥登录的暗色整站工程。",
  filesSource,
  SandboxComponent: ObsidianSaasSandbox,
  ThumbnailComponent: ObsidianSaasThumbnail,
  detailOverride: {
    goodForZh: [
      "开发者工具 / B2B SaaS 完整多路由官网与文档底座",
      "需要本地优先感、1px 结构线网格与暗色主导双主题变量",
      "交给 AI 代理照抄 DESIGN.md 快速扩写新业务子路由"
    ],
    goodForEn: [
      "Developer tools & B2B SaaS multi-route marketing + docs hub",
      "Strict 1px hairline architecture with coordinated Light/Dark tokens",
      "Agent-friendly DESIGN.md + tokenized CSS variables for fast expansion"
    ],
    notForZh: ["多图层视觉海报电商", "高饱和圆角卡通社区应用"],
    notForEn: ["Heavy photographic retail storefronts", "High-chroma playful consumer apps"],
    fontDisplay: "Inter Variable",
    fontBody: "Inter Variable",
    fontMono: "Berkeley Mono",
    licenseNoteZh: "内置 Inter + JetBrains/Berkeley Mono 字体栈规范，所有界面组件与代码可免费商用。",
    licenseNoteEn: "Pre-configured Inter + Mono stack; zero-lock-in MIT source code for commercial apps.",
    routePages: [
      {
        path: "/",
        labelZh: "产品首页",
        labelEn: "Landing",
        summaryZh: "包含吸顶共享壳层、遥测检视器首屏、团队信任条与四象限能力 Bento 网格。",
        summaryEn: "Sticky shell header, interactive telemetry inspector hero, trust strip, and protocol bento.",
        kind: "landing"
      },
      {
        path: "/pricing",
        labelZh: "定价方案",
        labelEn: "Pricing",
        summaryZh: "支持按月/按年 20% 折扣切换的三档 1px 分割收费柱与企业部署问答。",
        summaryEn: "Monthly/yearly 20% discount toggle across three hairline pricing columns and FAQ.",
        kind: "pricing"
      },
      {
        path: "/changelog",
        labelZh: "更新日志",
        labelEn: "Changelog",
        summaryZh: "支持按 Engine / CLI / Security 类别筛选的语义版本号发布时间线。",
        summaryEn: "Filterable release stream organized by version badges, categories, and latency deltas.",
        kind: "changelog"
      },
      {
        path: "/docs",
        labelZh: "开发文档",
        labelEn: "Docs",
        summaryZh: "左侧 API 章节目录树搭配右侧可一键复制的 TypeScript / CLI 示例面板。",
        summaryEn: "Left API topic rail paired with copy-ready SDK & CLI code references.",
        kind: "docs"
      },
      {
        path: "/login",
        labelZh: "通行密钥登录",
        labelEn: "Sign In",
        summaryZh: "优先推荐硬件 Passkey 与 GitHub OAuth 的极简居中工作区登录卡片。",
        summaryEn: "Centered hairline workspace authentication card with Passkey, GitHub SSO & email link.",
        kind: "login"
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
        nameZh: "数据遥测检视器首屏",
        nameEn: "Telemetry Inspector Hero",
        roleZh: "首页转化核心",
        roleEn: "Hero Fold"
      },
      {
        id: "bento-protocol-grid",
        href: "/components/bento/bento-protocol-grid",
        nameZh: "结构化便当网格",
        nameEn: "Protocol Bento Grid",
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
        nameZh: "多栏建筑网格页脚",
        nameEn: "Architectural Footer",
        roleZh: "全站底部索引",
        roleEn: "Shared Footer"
      }
    ]
  }
};
