import type { CatalogBrandSpec } from "@/core/design-md";
import { heartbeatChatScrapedData } from "./scraped";

export const heartbeatChatSpec: CatalogBrandSpec = {
  id: "heartbeat-chat",
  slug: "heartbeat.chat",
  siteUrl: "https://www.heartbeat.chat",
  name: "Heartbeat",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/heartbeat-chat/cover.webp",
  logoUrl: "/catalog/heartbeat-chat/logo.png",
  platformLabel: "Web · Community",
  category: "Content & Community",
  tags: ["light", "editorial", "community", "monochrome", "portraits"],
  shortTagsZh: ["桌面网站", "内容社区", "暖米黑白", "双模交替"],
  shortTagsEn: ["Website", "Community", "Warm Ivory", "High Contrast"],
  goodForZh: ["会员社区站", "创作者课程", "教练官网页", "品牌叙事页"],
  goodForEn: ["Membership Hub", "Creator Course", "Coaching Site", "Brand Story"],
  notForZh: ["促销电商", "重型仪表盘", "游戏门户"],
  notForEn: ["Flash Sales", "Dense BI Apps", "Gaming Sites"],
  summaryZh:
    "以温润暖米白（#FBFAF7）与深曜石黑（#0A0D12）交替构建高对比杂志节奏，Inter 300 优雅轻字重标题搭配真实创作者人像与底部巨幅粉心 Heartbeat 字标。",
  summaryEn:
    "Alternates warm ivory (#FBFAF7) and deep obsidian (#0A0D12) editorial chapters, pairing poised 300-weight Inter headlines with real community leader portraits and a giant pink-heart footer wordmark.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-saas",
  ctaLabel: "Start building",
  light: {
    canvas: "#FBFAF7",
    surface: "#FFFFFF",
    elevated: "#F4F3F0",
    border: "#E9EAEB",
    ink: "#0A0D12",
    muted: "#4B505C",
    accent: "#0A0D12",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0D12",
    surface: "#111419",
    elevated: "#1A1F27",
    border: "#2A303A",
    ink: "#FFFFFF",
    muted: "#A6ACB8",
    accent: "#FF6B9E",
    accentFg: "#1A0A11"
  },
  rules: [
    "Alternate warm-ivory editorial sections (#FBFAF7) with bold obsidian bands (#0A0D12) to sustain rhythm across long membership tours.",
    "Pair light 300-weight Inter hero headlines (52px, -0.019em tracking) with crisper 600-weight section titles (44px) for editorial contrast.",
    "Reserve Heartbeat pink strictly for brand mark accents and the oversized closing footer heart, keeping UI controls strictly monochrome.",
    "Feature real community hosts inside upright crisp portrait cards framed by subtle #E9EAEB hairlines."
  ],
  rulesZh: [
    "长滚动页面交替铺设暖米白（#FBFAF7）与深曜石黑（#0A0D12）章节，建立杂志级明暗节奏。",
    "首屏主标题选用优雅 300 轻字重 Inter（52px），次级章节切换至干练 600 字重（44px）形成层级反差。",
    "品牌粉仅克制点缀在标志与底部巨幅 Heartbeat 爱心字标中，功能控件维持纯黑白中性。",
    "采用真实主理人竖版肖像卡片并配浅灰细线边框，突出真实社区归属感。"
  ],
  antiAiRulesEn: [
    "NEVER wash neutral ivory and black chapters in loud pink-to-purple gradients.",
    "NEVER replace crisp 8px dark bevel CTAs with glowing neon pills.",
    "NEVER drop authentic community host photography for generic stock icons.",
    "NEVER shrink footer wordmark contrast so low it disappears against #0A0D12."
  ],
  antiAiRulesZh: [
    "严禁在黑白杂志节奏中滥用粉紫发光渐变背景。",
    "严禁把 8px 克制深炭主按钮替换成廉价霓虹发光胶囊。",
    "严禁用抽象矢量小图替换真实社区主理人肖像。",
    "严禁让底部巨幅品牌字标对比度过低导致难以辨识。"
  ],
  scraped: heartbeatChatScrapedData
};
