import type { CatalogBrandSpec } from "@/core/design-md";
import { shadcnUiScrapedData } from "./scraped";

export const shadcnUiSpec: CatalogBrandSpec = {
  id: "shadcn-ui",
  slug: "ui.shadcn.com",
  siteUrl: "https://ui.shadcn.com",
  name: "shadcn/ui",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/shadcn-ui/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M208 128L128 208" stroke="currentColor" stroke-width="32" stroke-linecap="round" stroke-linejoin="round"/><path d="M192 40L40 192" stroke="currentColor" stroke-width="32" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "minimal", "monochrome", "design-system", "geist", "hairline"],
  shortTagsZh: ["桌面网站", "开发工具", "纯净黑白", "1px 细框"],
  shortTagsEn: ["Website", "DevTools", "Monochrome", "1px Hairline"],
  goodForZh: ["设计系统站", "中后台界面", "数据仪表盘", "技术文档站"],
  goodForEn: ["Design Systems", "Admin Dashboards", "SaaS Workbenches", "Component Docs"],
  notForZh: ["节日促销页", "卡通游戏站", "重彩艺术展"],
  notForEn: ["Festive Promos", "Cartoon Games", "Maximalist Art Sites"],
  summaryZh:
    "彻底剥离品牌彩色的纯黑白中性灰阶体系（#FFFFFF / #F5F5F5 / #0A0A0A），零阴影 1px #E5E5E5 描边容器直接平铺高密度真实表单、账单、滑块与仪表盘原语。",
  summaryEn:
    "Zero-hue neutral monochrome system (#FFFFFF, #F5F5F5, #0A0A0A) showcasing dense, live-rendered forms, ledgers, and dashboards inside shadowless 1px #E5E5E5 containers.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.05em",
    serif: false
  },
  radiusScale: ["6px", "10px", "16px", "9999px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "monochrome-component-registry",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAFAFA",
    elevated: "#F5F5F5",
    border: "#E5E5E5",
    ink: "#0A0A0A",
    muted: "#525252",
    accent: "#171717",
    accentFg: "#FAFAFA"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#121212",
    elevated: "#171717",
    border: "#262626",
    ink: "#FAFAFA",
    muted: "#A3A3A3",
    accent: "#FAFAFA",
    accentFg: "#171717"
  },
  rules: [
    "Restrict 99% of UI chrome to pure achromatic neutrals (`#FFFFFF` canvas, `#F5F5F5` muted fills, `#E5E5E5` 1px borders, `#0A0A0A` ink), using `#171717` solid black pills for primary actions.",
    "Set display titles in Geist 600 semi-bold at 48px (`line-height: 1.10`, `-0.05em` tracking) and dense card controls at 13px–14px with crisp tabular numbers.",
    "Eliminate decorative hero illustrations; fill the viewport immediately below the CTA with a 4-column bento of real interactive-grade UI cards (forms, bar charts, payout sliders, QR pairing).",
    "Pair every block preview (`/blocks`) with a top toolbar containing `Preview / Code` tabs, viewport-width toggles, and a one-line `npx shadcn add` CLI pill in `Geist Mono`."
  ],
  rulesZh: [
    "全站 99% 面积严守零色相黑白灰阶（#FFFFFF 画布、#F5F5F5 控件浅底、#E5E5E5 单像素细框、#0A0A0A 墨黑字），主操作按钮直接用 #171717 纯黑胶囊。",
    "大标题采用 48px Geist 600 半粗体（行高 1.10、字距 -0.05em），卡片内金融数字与表单标签采用紧凑 13px～14px 字阶并开启等宽数字。",
    "砍掉一切概念插画与营销口号堆砌，首屏双按钮下方直接平铺四列高信息密度真实业务组件墙（柱状图、结算滑块、账户安全、扫码绑定）。",
    "每个整页积木预览框顶部统一配备 Preview/Code 切换器、响应式视口按钮与 Geist Mono 等宽 `npx shadcn add` 复制指令条。"
  ],
  antiAiRulesEn: [
    "NEVER introduce indigo, purple, or neon gradients into shadcn/ui's core shell; keep the base aesthetic strictly achromatic black, white, and neutral gray.",
    "NEVER float cards with heavy `0 20px 50px` drop shadows; separate surfaces cleanly with `1px solid #E5E5E5` borders and `#F5F5F5` input fills.",
    "NEVER leave huge empty padding around 3-word marketing slogans; pack specimen cards with realistic domain copy (`$1,211.29`, `Minimum Payout Amount`, `S&P 500 VOO`).",
    "NEVER mix inconsistent border radii inside one card group; pair `16px` outer card shells cleanly with `10px` inputs and full-pill (`9999px`) action buttons."
  ],
  antiAiRulesZh: [
    "严禁往基础框架里塞入蓝紫渐变或霓虹高光，保持纯粹克制的无彩色黑白灰阶视觉基因。",
    "严禁用浓重悬浮投影区隔卡片，统一依靠 1px #E5E5E5 细描边与 #F5F5F5 浅灰输入槽建立层次。",
    "严禁做空洞无物的三行大字卡片，演示容器内必须填入真实的金额报表、表单项与状态徽标。",
    "严禁在同一组件组内混用杂乱圆角，外框保持 16px 柔和圆角、内部输入框 10px、胶囊按钮 9999px 秩序井然。"
  ],
  scraped: shadcnUiScrapedData
};
