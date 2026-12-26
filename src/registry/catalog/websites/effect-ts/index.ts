import type { CatalogBrandSpec } from "@/core/design-md";
import { effectTsScrapedData } from "./scraped";

export const effectTsSpec: CatalogBrandSpec = {
  id: "effect-ts",
  slug: "effect.website",
  siteUrl: "https://effect.website",
  name: "Effect",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/effect-ts/cover.webp",
  logoUrl: "/catalog/effect-ts/logo.svg",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["dark", "devtools", "typescript", "monochrome", "zero-radius", "docs"],
  shortTagsZh: ["开发工具", "类型系统", "零圆角黑", "极简文档"],
  shortTagsEn: ["DevTools", "TypeScript", "Zero Radius", "Monochrome"],
  goodForZh: ["底层库官网", "极客文档站", "开发者工具", "工程案例页"],
  goodForEn: ["Core Libraries", "Dark Docs", "Dev Tooling", "Case Studies"],
  notForZh: ["暖调生活站", "儿童教育页", "美妆画册网"],
  notForEn: ["Warm Lifestyle", "Kids EdTech", "Beauty Sites"],
  summaryZh:
    "堪称单色零圆角工程美学的教科书：85.5% 曜石黑（#09090B）与深锌灰（#18181B / #27272A）全程仅以 1px #3F3F47 锐角细线分割，配 Inter 与 JetBrains Mono，无一丝多余霓虹光效。",
  summaryEn:
    "A textbook study in monochrome zero-radius engineering: 85.5% obsidian (#09090B) and dark zinc (#18181B) grids sliced purely by 1px #3F3F47 hairlines, pairing Inter with JetBrains Mono and zero neon clutter.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "normal",
    serif: false
  },
  radiusScale: ["0px", "0px", "2px", "4px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "stark-monochrome-zero-radius-typescript-runtime",
  ctaLabel: "Read Docs",
  light: {
    canvas: "#FAFAFA",
    surface: "#F4F4F5",
    elevated: "#FFFFFF",
    border: "#D4D4D8",
    ink: "#09090B",
    muted: "#52525C",
    accent: "#18181B",
    accentFg: "#FAFAFA"
  },
  dark: {
    canvas: "#09090B",
    surface: "#18181B",
    elevated: "#27272A",
    border: "#3F3F47",
    ink: "#FAFAFA",
    muted: "#9F9FA9",
    accent: "#FAFAFA",
    accentFg: "#09090B"
  },
  rules: [
    "Enforce disciplined 0px corners across buttons, code panels, tabs, and case cards to evoke surgical software precision.",
    "Rely solely on tonal zinc steps (#09090B, #18181B, #27272A) and 1px #3F3F47 hairlines rather than drop shadows or saturated gradients.",
    "Pair crisp #FAFAFA Inter display headings with muted #9F9FA9 body copy and JetBrains Mono type signatures (Effect<A, E, R>).",
    "Ground reliability claims directly in named production teams and interactive real-code previews."
  ],
  rulesZh: [
    "按钮、代码窗、切换标签与案例卡全面执行 0px 直角规范，呈现手术刀般的软件精密感。",
    "层级仅靠曜石黑与锌灰阶（#09090B / #18181B / #27272A）及 1px #3F3F47 细线区隔，零投影零炫彩渐变。",
    "亮白 Inter 标题配合冷静 #9F9FA9 副文与 JetBrains Mono 类型签名（Effect<A, E, R>），阅读零噪点。",
    "以具名生产团队实证与可交互真实代码直接建立工程信任。"
  ],
  antiAiRulesEn: [
    "NEVER inject glowing purple, cyan, or rainbow SaaS gradients into Effect's stark monochrome zinc palette.",
    "NEVER round Effect's crisp 0px architectural panels into fluffy 16px–999px cards.",
    "NEVER decorate technical code grids with heavy gray box shadows or glassmorphic blurs.",
    "NEVER replace real TypeScript error-channel snippets with vague abstract 3D spheres."
  ],
  antiAiRulesZh: [
    "严禁向纯粹的单色曜石锌灰体系强塞紫青彩虹 AI 渐变。",
    "严禁把利落的 0px 建筑感方格圆角化成松散臃肿的 16px+ 大圆角卡片。",
    "严禁给代码演示网叠加厚重投影或毛玻璃发光框。",
    "严禁用空洞抽象的 3D 球体素材替代真实的 TypeScript 错误通道代码。"
  ],
  scraped: effectTsScrapedData
};
