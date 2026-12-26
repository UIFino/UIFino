import type { CatalogBrandSpec } from "@/core/design-md";
import { brunoScrapedData } from "./scraped";

export const brunoSpec: CatalogBrandSpec = {
  id: "bruno",
  slug: "usebruno.com",
  siteUrl: "https://www.usebruno.com",
  name: "Bruno",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/bruno/cover.webp",
  logoUrl: "/catalog/bruno/logo.png",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "api-client", "git-native", "amber", "geist"],
  shortTagsZh: ["接口调试器", "浅灰配琥珀", "极简无衬线", "暗窗对比"],
  shortTagsEn: ["API Client", "Warm Amber", "Clean Geist", "Dark Frame"],
  goodForZh: ["开发者客户端", "API工具站", "开源产品页", "定价对比页"],
  goodForEn: ["Dev Client", "API Tooling", "OSS Landing", "Pricing Page"],
  notForZh: ["霓虹潮流站", "奢品画报网", "重影暗黑风"],
  notForEn: ["Neon Trend", "Luxury Zine", "Heavy Glow"],
  summaryZh:
    "克制清爽的本地优先开发者工具官网：以 61.5% 柔灰（#F5F5F5）与 34.4% 纯白（#FFFFFF）承载轻字重 Geist 紧排版，配深炭黑（#0D1117）API 客户端窗口与一抹温暖克制的琥珀金（#F4AA41）。",
  summaryEn:
    "A calm local-first developer website balancing 61.5% soft #F5F5F5 canvas and 34.4% #FFFFFF surfaces with regular-weight tight Geist headings, a dark #0D1117 client showcase, and rare warm amber (#F4AA41) CTAs.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "tight",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "soft-gray-amber-local-first-api-client",
  ctaLabel: "Download",
  light: {
    canvas: "#F5F5F5",
    surface: "#FFFFFF",
    elevated: "#FFFFFF",
    border: "#E1E8ED",
    ink: "#222222",
    muted: "#536471",
    accent: "#F4AA41",
    accentFg: "#1A1205"
  },
  dark: {
    canvas: "#0D1117",
    surface: "#161B22",
    elevated: "#21262D",
    border: "#30363D",
    ink: "#F0F6FC",
    muted: "#8B949E",
    accent: "#F4AA41",
    accentFg: "#1A1205"
  },
  rules: [
    "Anchor the light canvas in calm #F5F5F5 soft gray framing #FFFFFF cards edged by delicate 1px #E1E8ED hairlines.",
    "Reserve warm amber (#F4AA41) exclusively for primary download buttons paired with crisp espresso-black #1A1205 text.",
    "Use light-to-regular Geist 400 weight for oversized tight-tracked headings (72px H1 / -1.7px) to feel airy and refined.",
    "Frame actual product UI inside dark #0D1117 rounded windows (12px) for immediate developer comprehension."
  ],
  rulesZh: [
    "浅色全局底采用柔和浅灰（#F5F5F5），以 1px #E1E8ED 细线勾勒纯白（#FFFFFF）内容卡。",
    "温暖琥珀金（#F4AA41）严格限定于主下载按钮，并配深咖黑字（#1A1205）保证高可读对比度。",
    "大标题采用轻盈常规字重 Geist 400 搭配紧字距（72px H1 / -1.7px），拒绝笨重粗黑感。",
    "产品真实界面封装在 12px 圆角深炭（#0D1117）窗口内，形成清爽明暗反差。"
  ],
  antiAiRulesEn: [
    "NEVER put white text directly atop warm amber #F4AA41 CTAs — always use crisp #1A1205 dark ink.",
    "NEVER drown Bruno's calm #F5F5F5 minimalism in loud neon gradients or floating 3D shapes.",
    "NEVER swap airy regular-weight Geist 400 headlines for chunky ultra-bold display fonts.",
    "NEVER attach heavy blurry drop shadows beneath flat #FFFFFF documentation cards."
  ],
  antiAiRulesZh: [
    "严禁在暖琥珀（#F4AA41）按钮上使用白字，必须搭配深咖黑字 #1A1205 确保 AA 对比度。",
    "严禁用浮夸霓虹渐变或漂浮 3D 球体破坏 #F5F5F5 的清爽安静气质。",
    "严禁用笨重 800/900 粗黑字体替代轻盈克制的 Geist 400 大标题。",
    "严禁给纯白卡片添加模糊厚重的外阴影。"
  ],
  scraped: brunoScrapedData
};
