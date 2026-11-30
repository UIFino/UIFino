import type { CatalogBrandSpec } from "@/core/design-md";
import { betterstackScrapedData } from "./scraped";

export const betterstackSpec: CatalogBrandSpec = {
  id: "betterstack",
  slug: "betterstack.com",
  siteUrl: "https://betterstack.com",
  name: "Better Stack",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/betterstack/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 18L9.5 11L13.5 16L18 9L23 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  platformLabel: "Web · AI SRE & Observability Platform",
  category: "Infra",
  tags: ["infra", "dark", "periwinkle", "observability", "console"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "星夜靛蓝"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Midnight & Periwinkle"],
  goodForZh: ["运维监控官网", "告警状态页产品", "精致暗黑控制台", "开发者可观测站"],
  goodForEn: ["Observability Sites", "Incident & Status Tools", "Refined Dark Consoles", "SRE SaaS Landings"],
  notForZh: ["暖纸文艺博客", "高亮明黄粗野风", "消费级电商主页"],
  notForEn: ["Warm Editorial Blogs", "Bright Neo-Brutalist Sites", "Consumer Retail"],
  summaryZh:
    "以细腻深渊蓝黑 #0B0C14 / #0F101A 为夜空画布，将 53px Helvetica Now Display 500 标题、内联邮箱直启表单与 #6B75F2 长春花紫蓝按钮置于左侧，右侧以微妙 3D 透视切入高密度暗黑日志流看板，搭配 #939DB8 / #C9D3EE 冷星蓝灰阶构建极高完成度的 SRE 暗黑标杆。",
  summaryEn:
    "Refined abyssal midnight (#0B0C14 / #0F101A) canvas pairing 53px Helvetica Now Display 500 headlines, inline email capture, and #6B75F2 periwinkle CTAs with a subtle angled Telemetry log console.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Helvetica Now Display",
    body: "Helvetica Now Text",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "14px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 52],
  archetype: "sre-midnight-console-dark",
  ctaLabel: "Start for free",
  light: {
    canvas: "#F5F7FB",
    surface: "#FFFFFF",
    elevated: "#EBEEF6",
    border: "#D4DAE8",
    ink: "#0B0C14",
    muted: "#5A637A",
    accent: "#5A64E8",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B0C14",
    surface: "#0F101A",
    elevated: "#171926",
    border: "#2F3547",
    ink: "#FFFFFF",
    muted: "#939DB8",
    accent: "#6B75F2",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Layer three calibrated midnight-blue blacks (#0B0C14 canvas, #0F101A band surface, #171926 elevated card) instead of flat pure #000000 black.",
    "Use #6B75F2 periwinkle-indigo selectively for primary conversion CTAs and active telemetry bars while keeping secondary explorer buttons in #171926 pills with #C9D3EE labels.",
    "Tint secondary typography in cool starlight grays (#C9D3EE and #939DB8) so dense log tables and alerts stay calm during nocturnal incident response.",
    "Present real high-density product UI (logs, flamegraphs, uptime bars) subtly recessed in perspective rather than relying on abstract 3D orbs."
  ],
  rulesZh: [
    "精细划分三层带微蓝倾向的暗色阶（#0B0C14 画布、#0F101A 区块面、#171926 抬升卡），避免生硬的死黑块面。",
    "将 #6B75F2 长春花紫蓝克制地用于主行动键与核心柱状遥测条，次级探索按钮回归 #171926 深蓝灰胶囊与 #C9D3EE 星光文字。",
    "辅助文案与表格元数据统一使用带蓝调的 #939DB8 / #C9D3EE 冷灰阶，保证夜间值班高密度阅读不刺眼。",
    "以低亮度透视嵌入真实日志流与状态页产品界面，杜绝空洞的装饰性抽象几何球。"
  ],
  antiAiRulesEn: [
    "NEVER swap Better Stack's calibrated #0B0C14 blue-tinted obsidian for warm brownish dark grays.",
    "NEVER drown the angled Telemetry console preview in bright neon magenta/cyan borders.",
    "NEVER replace the calm 500-weight Helvetica Display hero typography with shouted 800 uppercase headlines.",
    "NEVER clutter the 52px navbar with stacked promo banners or oversized search boxes."
  ],
  antiAiRulesZh: [
    "严禁把 #0B0C14 精密星夜蓝黑换成偏暖或发浑的深灰底色。",
    "严禁在透视产品大盘外围加上廉价霓虹发光描边。",
    "严禁把优雅克制的 500 字重标题拉成刺眼的 800 粗体全大写口号。",
    "严禁在 52px 精致顶栏上堆叠花哨的促销条与臃肿搜索框。"
  ],
  scraped: betterstackScrapedData
};
