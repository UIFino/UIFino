import type { CatalogBrandSpec } from "@/core/design-md";
import { trpcScrapedData } from "./scraped";

export const trpcSpec: CatalogBrandSpec = {
  id: "trpc",
  slug: "trpc.io",
  siteUrl: "https://trpc.io",
  name: "tRPC",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/trpc/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg"><rect fill="#398CCB" height="512" rx="150" width="512"></rect><path clip-rule="evenodd" d="M255.446 75L326.523 116.008V138.556L412.554 188.238V273.224L435.631 286.546V368.608L364.6 409.615L333.065 391.378L256.392 435.646L180.178 391.634L149.085 409.615L78.0538 368.538V286.546L100.231 273.743V188.238L184.415 139.638L184.462 139.636V116.008L255.446 75ZM326.523 159.879V198.023L255.492 239.031L184.462 198.023V160.936L184.415 160.938L118.692 198.9V263.084L149.085 245.538L220.115 286.546V368.538L198.626 380.965L256.392 414.323L314.618 380.712L293.569 368.538V286.546L364.6 245.538L394.092 262.565V198.9L326.523 159.879ZM312.031 357.969V307.915L355.369 332.931V382.985L312.031 357.969ZM417.169 307.846L373.831 332.862V382.985L417.169 357.9V307.846ZM96.5154 357.9V307.846L139.854 332.862V382.915L96.5154 357.9ZM201.654 307.846L158.315 332.862V382.915L201.654 357.9V307.846ZM321.262 291.923L364.6 266.908L407.938 291.923L364.6 316.962L321.262 291.923ZM149.085 266.838L105.746 291.923L149.085 316.892L192.423 291.923L149.085 266.838ZM202.923 187.362V137.308L246.215 162.346V212.377L202.923 187.362ZM308.015 137.308L264.723 162.346V212.354L308.015 187.362V137.308ZM212.154 121.338L255.446 96.3231L298.785 121.338L255.446 146.354L212.154 121.338Z" fill="#FFFFFF" fill-rule="evenodd"></path></svg>',
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "typescript", "docs", "steel-blue", "minimal"],
  shortTagsZh: ["开发工具", "开源框架", "极简纯白", "钢蓝主色"],
  shortTagsEn: ["DevTools", "TypeScript", "Pure White", "Steel Blue"],
  goodForZh: ["开源文档站", "接口框架站", "SDK接入页", "技术教程页"],
  goodForEn: ["OSS Docs", "API Frameworks", "SDK Guides", "Code Demos"],
  notForZh: ["时尚杂志页", "奢侈品官网", "餐饮订座站"],
  notForEn: ["Fashion Zines", "Luxury Goods", "Dining Guides"],
  summaryZh:
    "以极致纯净的 #FFFFFF 锌白画布与 1px #E4E4E7 发丝框承载高信噪比 TypeScript 代码演示，唯一品牌主色钢蓝（#398CCB / #256EA8）精准落于立方体图标、主按钮与焦点描边。",
  summaryEn:
    "Showcases end-to-end TypeScript inference across a razor-clean #FFFFFF zinc canvas framed by 1px #E4E4E7 hairlines, reserving steel blue (#398CCB / #256EA8) strictly for the cube mark, CTAs, and active docs links.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "8px", "10px", "12px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "pure-zinc-white-steel-blue-typescript-docs",
  ctaLabel: "Quickstart",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F4F5",
    elevated: "#FFFFFF",
    border: "#E4E4E7",
    ink: "#18181B",
    muted: "#52525B",
    accent: "#256EA8",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0D1014",
    surface: "#161B22",
    elevated: "#20262F",
    border: "#303844",
    ink: "#F4F4F5",
    muted: "#A1A1AA",
    accent: "#5AAEEB",
    accentFg: "#0D1014"
  },
  rules: [
    "Keep backgrounds overwhelmingly pure #FFFFFF with quiet #F4F4F5 surfaces and crisp 1px #E4E4E7 borders so syntax-highlighted code stays legible.",
    "Reserve steel blue (#256EA8 / #398CCB) exclusively for primary Quickstart actions, active documentation anchors, and the iconic isometric cube badge.",
    "Set hero headings in heavy 800-weight Inter with tight -0.025em tracking paired with JetBrains Mono badges and inline code tokens.",
    "Structure onboarding directly as numbered real-code steps (1 Define, 2 Serve, 3 Call) rather than abstract marketing illustrations."
  ],
  rulesZh: [
    "保持极高纯白画布占比（#FFFFFF）与 1px #E4E4E7 细锌灰框，让代码语法高亮成为第一阅读焦点。",
    "钢蓝品牌色（#256EA8 / #398CCB）严格限定于主行动按钮、文档激活态与等轴立方体标识。",
    "主标题采用 800 重磅字重配合 -0.025em 紧字距，行内版本号与代码片段统一使用 JetBrains Mono。",
    "直接以编号代码步骤（定义/挂载/调用）完成首屏价值论证，杜绝空洞营销插画。"
  ],
  antiAiRulesEn: [
    "NEVER drown tRPC's clean zinc-white engineering docs in purple neon AI mesh backgrounds.",
    "NEVER replace real autocompleting TypeScript code snippets with generic abstract cube illustrations.",
    "NEVER wrap documentation cards in heavy gray drop shadows or glossy glass frames.",
    "NEVER place low-contrast light text on bright #398CCB buttons below WCAG AA."
  ],
  antiAiRulesZh: [
    "严禁用浮夸的紫粉霓虹 AI 渐变破坏纯粹的锌白开源文档质感。",
    "严禁用空洞抽象的几何插画替代真实可运行的类型安全代码片段。",
    "严禁给文档翻页卡与代码框添加沉重灰影或浮夸毛玻璃边框。",
    "严禁在未压暗的亮钢蓝按钮上铺设低对比度浅色小字。"
  ],
  scraped: trpcScrapedData
};
