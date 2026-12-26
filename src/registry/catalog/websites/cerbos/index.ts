import type { CatalogBrandSpec } from "@/core/design-md";
import { cerbosScrapedData } from "./scraped";

export const cerbosSpec: CatalogBrandSpec = {
  id: "cerbos",
  slug: "cerbos.dev",
  siteUrl: "https://www.cerbos.dev",
  name: "Cerbos",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/cerbos/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 38 49" fill="none"><path d="M36.84 34.96c-.28-.81-.98-1.49-1.42-2.19-.81-1.32-.51-2.87-.2-4.29.36-1.66.36-2.48.51-4.17.27-3.22.14-6.46-.38-9.65-.52-3.13-1.54-6.15-2.13-9.26-.35-1.8-.99-3.36-1.7-5.04-.21-.5-.36-.43-.63-.06-1.13 1.65-2.12 3.39-2.98 5.19-.23.47-2.48 5.3-2.24 5.37-1.29-.37-3.18-.99-7-.99-3.56 0-5.33.51-6.64.99.01 0-.55-1.32-.59-1.41C10.16 6.9 8.87 4.37 7.39 1.95 7.21 1.65 6.54.06 6.08.32c-.86.47-1.18 2.43-1.42 3.3C3.66 7.24 2.66 11.05 2.18 14.78c-.61 4.76-.88 9.54-.33 14.31.09.74.22 1.6.03 2.32-.3 1.13-1.38 1.86-1.77 2.95-.39 1.06.32 1.92 1.34 1.99.26.02 2.45-.57 2.38-.94.11.53.18.92.27 1.31.59 2.45 2.93 9.83 4.99 10.99 1.33.75 2.42-.01 2.43-1.6 0-.26-.03-.52-.05-.85 2.31.84 4.74 1.28 7.2 1.3 2.57-.02 5.13-.45 7.55-1.3-.02.33-.05.59-.04.85.01 1.59 1.1 2.34 2.43 1.6 1.23-.7 1.88-2.43 2.36-3.71.71-1.87 1.46-4.69 1.93-6.65.09-.39.16-.78.27-1.3-.04.21 1.84.88 2.06.9.75.1 1.56-.13 1.7-1.02.05-.33.02-.66-.09-.98ZM13.12 21.1a2.08 2.08 0 1 1 0 4.16 2.08 2.08 0 0 1 0-4.16Zm11.66 4.16a2.08 2.08 0 1 1 0-4.16 2.08 2.08 0 0 1 0 4.16ZM19.14 33.16c-2.85 0-5.64-.19-8.24-.58l2.73-4.51 1.73 4.98 3.56-5 2.37 5.05c-.71.04-1.42.06-2.15.06Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Security",
  category: "Security",
  tags: ["light", "security", "authorization", "iam", "amber-accent", "architecture-diagram"],
  shortTagsZh: ["桌面网站", "安全合规", "暖珀白底风", "权限架构图"],
  shortTagsEn: ["Website", "Security", "Warm Amber & Ink", "AuthZ Diagrams"],
  goodForZh: ["权限策略台", "身份治理站", "安全架构页", "企业开源站"],
  goodForEn: ["Authorization Engines", "IAM Governance Sites", "AI Guardrail Platforms", "Enterprise OSS Hubs"],
  notForZh: ["潮流潮玩店", "短视频社区", "夜店演艺站"],
  notForEn: ["Streetwear Drops", "Short-Video Social Apps", "Nightlife Ticketing"],
  summaryZh:
    "以温润干净的 #FFFFFF 白底与 #DDDCD9 暖灰细框化解企业安全软件的沉闷，用极具亲和力的 #FFC11E 琥珀黄三头守护兽拓扑图串联细粒度策略治理与毫秒级鉴权。",
  summaryEn:
    "Approachable enterprise authorization design pairing crisp #FFFFFF cards and 1px #DDDCD9 warm stone borders with #FFC11E amber architecture hubs, #1B1C1E 8px CTAs, and clean Poppins hierarchy.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Poppins",
    body: "Poppins",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 64, 96],
  archetype: "warm-amber-enterprise-authz-hub",
  ctaLabel: "Book a demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F7F7",
    elevated: "#F2EFE9",
    border: "#DDDCD9",
    ink: "#1B1C1E",
    muted: "#575653",
    accent: "#FFC11E",
    accentFg: "#1B1C1E"
  },
  dark: {
    canvas: "#111214",
    surface: "#1B1C1E",
    elevated: "#25272B",
    border: "#34373D",
    ink: "#F7F7F7",
    muted: "#A0A3AB",
    accent: "#FFC11E",
    accentFg: "#111214"
  },
  rules: [
    "Ground pages in clean #FFFFFF and #F7F7F7 surfaces framed by warm 1px #DDDCD9 borders (`border-radius: 16px`), reserving soft cream-amber washes (`#FFF8E6`) strictly for policy diagram stages.",
    "Set centered 44px–60px geometric sans headlines (`Plus Jakarta Sans` 600 fallback, 1.07 line-height) in #1B1C1E charcoal ink above concise 2-line value statements.",
    "Pair 8px-radius #1B1C1E solid primary buttons (#FFFFFF ink, `height: 48px`) on main heroes with 999px #FFC11E amber pill CTAs (#1B1C1E dark ink, 11.6:1 contrast) inside pricing tier cards.",
    "Visualize complex RBAC/ABAC/MCP authorization flows as symmetrical hub-and-spoke diagrams anchored by the #FFC11E Cerbos shield node with green `Allow` and coral `Deny` badges."
  ],
  rulesZh: [
    "全站以 #FFFFFF 纯白与 #F7F7F7 浅灰为基底，卡片统一采用 1px #DDDCD9 暖石色细描边与 16px 圆角，仅在架构图舞台铺设柔和奶黄暖晕。",
    "44px～60px 几何无衬线大标题居中排布（开源平替 Plus Jakarta Sans 600 字重，行高 1.07），使用 #1B1C1E 炭黑墨色。",
    "首屏与转化区采用 8px 圆角 #1B1C1E 深炭黑主按钮配白字（高 48px），定价套餐卡内部采用 999px #FFC11E 琥珀黄胶囊按钮配深黑字。",
    "将抽象的 RBAC、ABAC 与 AI 代理权限解耦绘制成左右对称辐射拓扑图，中央锚定琥珀黄守护兽盾标，辅以红绿放行拦截胶囊。"
  ],
  antiAiRulesEn: [
    "NEVER use gloomy dark-navy cyber-matrix clichés; Cerbos wins enterprise trust through daylight clarity, warm #DDDCD9 borders, and legible architecture diagrams.",
    "NEVER put white text on #FFC11E amber buttons or badges; always use #1B1C1E dark charcoal foreground ink for crisp contrast.",
    "NEVER leave authorization claims abstract; show concrete `Show salaries` policy gates, `< 1ms` PDP latency badges, and real audit decision logs.",
    "NEVER crowd cards with heavy drop shadows; rely on 1px #DDDCD9 hairline strokes and generous 96px vertical section breathing room."
  ],
  antiAiRulesZh: [
    "严禁套用阴暗压抑的黑客帝国蓝绿光效，企业级授权信任感来自通透白底、#DDDCD9 暖灰描边与一图读懂的架构框图。",
    "严禁在 #FFC11E 琥珀黄按钮或徽章上叠印白字，暖黄底色必须搭配 #1B1C1E 深炭黑文字以确保高对比度。",
    "严禁空谈抽象安全口号，必须呈现具体的数据库字段拦截示意、小于 1 毫秒决策徽章与真实审计日志表格。",
    "严禁给白色卡片叠加脏污弥散大阴影，层次分割统一依靠 1px 暖灰细线与充裕的上下留白。"
  ],
  scraped: cerbosScrapedData
};
