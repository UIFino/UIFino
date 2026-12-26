import type { CatalogBrandSpec } from "@/core/design-md";
import { tanstackScrapedData } from "./scraped";

export const tanstackSpec: CatalogBrandSpec = {
  id: "tanstack",
  slug: "tanstack.com",
  siteUrl: "https://tanstack.com",
  name: "TanStack",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/tanstack/cover.webp",
  logoUrl: "/catalog/tanstack/logo.png",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "open-source", "warm-paper", "bricolage", "ocean-teal"],
  shortTagsZh: ["开发工具", "开源工具栈", "暖纸留白", "海青蓝点睛"],
  shortTagsEn: ["DevTools", "OSS Stack", "Warm Paper", "Ocean Teal"],
  goodForZh: ["开源全家桶", "开发工具站", "框架宣传页", "技术社区站"],
  goodForEn: ["OSS Suites", "Dev Toolkits", "Framework Hubs", "Dev Communities"],
  notForZh: ["暗黑控制台", "券商交易盘", "奢华暗夜风"],
  notForEn: ["Dark Consoles", "Trading Desks", "Noir Luxury"],
  summaryZh:
    "以晴朗棕榈天空实景彻底打破暗黑极客模板套路，正文铺陈微暖宣白（#FDFDFD / #FAFAFA）与暖沙细线（#AEA691），搭配极具个性张力的 Bricolage Grotesque 标题与克制海青蓝（#288DAD）强调。",
  summaryEn:
    "Subverts dark developer clichés with a sunlit palm sky hero leading into warm paper (#FDFDFD / #FAFAFA) sections, #AEA691 stone hairlines, playful Bricolage Grotesque display type, and #288DAD ocean-teal accents.",
  openFontAlt: "Bricolage Grotesque + Inter + IBM Plex Mono",
  fonts: {
    display: "Bricolage Grotesque",
    body: "Inter",
    mono: "IBM Plex Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "9999px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "sunlit-warm-paper-bricolage-oss-stack",
  ctaLabel: "Browse the Stack",
  light: {
    canvas: "#FDFDFD",
    surface: "#FAFAFA",
    elevated: "#FFFFFF",
    border: "#AEA691",
    ink: "#111111",
    muted: "#5A5042",
    accent: "#1F728D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C0C0C",
    surface: "#171717",
    elevated: "#222222",
    border: "#383530",
    ink: "#F7F5F0",
    muted: "#B5ADA0",
    accent: "#5BC2E0",
    accentFg: "#0C0C0C"
  },
  rules: [
    "Break generic dark developer aesthetics with bright sunlit outdoor photography and crisp #FDFDFD warm-paper spacing.",
    "Pair expressive 800-weight Bricolage Grotesque display headings with clean Inter body copy and IBM Plex Mono release labels.",
    "Use subtle #AEA691 warm-stone 1px hairlines and solid #111111 full-pill CTAs with crisp 1px top inner specular highlights.",
    "Deploy ocean teal (#1F728D / #288DAD) sparingly inside manifesto headlines and hover highlights rather than flooding full sections."
  ],
  rulesZh: [
    "以晴朗户外实拍首屏与微暖宣白（#FDFDFD）大留白跳出千篇一律的暗黑极客模板。",
    "用充满生命力的 800 重磅 Bricolage Grotesque 标题搭配理性 Inter 正文与 IBM Plex Mono 版本角标。",
    "采用暖沙石（#AEA691）1px 细线界定模块，主按钮坚持纯黑全圆角配极细顶部高光描边。",
    "海青蓝（#1F728D / #288DAD）仅点睛于核心宣言关键词与悬停反馈，绝不铺满整屏。"
  ],
  antiAiRulesEn: [
    "NEVER overwrite TanStack's bright warm-paper optimism with generic obsidian-purple AI templates.",
    "NEVER swap Bricolage Grotesque's characterful curves for bland default system sans headings.",
    "NEVER weigh down sponsor or library grids with heavy black drop shadows or neon border glows.",
    "NEVER replace crisp monochrome globe visualizations with glossy 3D metallic stock renders."
  ],
  antiAiRulesZh: [
    "严禁用千篇一律的暗黑紫蓝 AI 渐变覆盖明朗松弛的暖纸开源气质。",
    "严禁把极具辨识度的 Bricolage Grotesque 标题退化成平庸系统默认字体。",
    "严禁给合作伙伴墙与库目录卡叠加厚重黑影或刺眼霓虹发光边框。",
    "严禁将克制的暖灰地球可视化换成廉价油腻的 3D 金属素材。"
  ],
  scraped: tanstackScrapedData
};
