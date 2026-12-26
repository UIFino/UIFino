import type { CatalogBrandSpec } from "@/core/design-md";
import { examineScrapedData } from "./scraped";

export const examineSpec: CatalogBrandSpec = {
  id: "examine",
  slug: "examine.com",
  siteUrl: "https://examine.com",
  name: "Examine",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/examine/cover.webp",
  logoUrl: "/catalog/examine/logo.png",
  platformLabel: "Web · Evidence-Based Nutrition & Health Research",
  category: "Health",
  tags: ["research", "light", "plum", "serif", "editorial", "health"],
  shortTagsZh: ["循证医学", "梅紫衬线", "浅薰衣草", "学术索引"],
  shortTagsEn: ["Evidence Lab", "Plum Serif", "Lilac Bands", "Research Grid"],
  goodForZh: ["医学科研站", "知识百科库", "专业订阅站", "健康出版页"],
  goodForEn: ["Research Hubs", "Medical Wikis", "Knowledge Bases", "Health Journals"],
  notForZh: ["潮玩电商页", "炫彩娱乐站", "赛博游戏风"],
  notForEn: ["Toy Commerce", "Pop Media", "Gaming UI"],
  summaryZh:
    "浅云灰（#F6F8FA）、纯净白（#FFFFFF）与柔和薰衣草带（#F6F2FA）构建沉着客观的循证营养研究平台，以深梅紫（#562E69 / #5E3B76）统一品牌头尾与胶囊强调，搭配 64px 常规字重 Lora 衬线主标与清爽 Inter 正文，打造零夸张学术权威感。",
  summaryEn:
    "Calm cloud white (#F6F8FA), pure white (#FFFFFF), and soft lilac bands (#F6F2FA) anchor an evidence-based nutrition encyclopedia framed by deep plum (#562E69 / #5E3B76), regular-weight 64px Lora serif headlines, and crisp Inter UI copy.",
  openFontAlt: "Lora + Inter + JetBrains Mono",
  fonts: {
    display: "Lora",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: true
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 36, 56, 84],
  archetype: "plum-editorial-evidence-library",
  ctaLabel: "Explore database",
  light: {
    canvas: "#F6F8FA",
    surface: "#FFFFFF",
    elevated: "#F6F2FA",
    border: "#E2D9EA",
    ink: "#212529",
    muted: "#535B63",
    accent: "#5E3B76",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#191121",
    surface: "#241930",
    elevated: "#312340",
    border: "#4A3660",
    ink: "#F6F2FA",
    muted: "#C4B4D4",
    accent: "#C59BE0",
    accentFg: "#191121"
  },
  rules: [
    "Pair regular-weight (400) Lora serif display headlines with crisp Inter body text to project calm scholarly trustworthiness.",
    "Alternate #F6F8FA cloud gray, #FFFFFF pure white, and #F6F2FA soft lilac chapters separated by #E2D9EA hairlines rather than drop shadows.",
    "Anchor institutional gravitas with deep plum (#562E69) subpage banners and the comprehensive closing sitemap footer.",
    "Limit tertiary accents strictly to clinical teal (#2F6F78) and evidence-grade amber (#FFC107) inside research metadata."
  ],
  rulesZh: [
    "大标题坚持 400 常规字重 Lora 衬线字体，正文搭配清晰 Inter 无衬线，营造客观沉稳的科研信任感。",
    "用云灰（#F6F8FA）、纯白（#FFFFFF）与浅薰衣草（#F6F2FA）配合 #E2D9EA 细线分层，杜绝浮夸阴影。",
    "子页横幅与全站目录页脚统一锚定深梅紫（#562E69），强化严谨专业的研究机构气质。",
    "辅助强调色严格限定于科研青绿（#2F6F78）和证据等级琥珀黄（#FFC107）等语义数据标签。"
  ],
  antiAiRulesEn: [
    "NEVER swap the disciplined muted plum (#5E3B76) palette for flashy neon magenta or startup indigo gradients.",
    "NEVER shout claims in heavy 800-weight uppercase sans-serif; scientific credibility requires refined 400-weight serif poise.",
    "NEVER cram promotional countdown popups or flashy sales ribbons inside research guide grids.",
    "NEVER drop lilac-tinted pill borders below readable contrast against white headers."
  ],
  antiAiRulesZh: [
    "严禁把克制沉稳的深梅紫（#5E3B76）替换成刺眼的霓虹洋红或泛滥的靛蓝渐变。",
    "严禁堆砌 800 超粗全大写标题，循证医学权威感来自优雅克制的 400 字重衬线排印。",
    "严禁在科普指南网格里穿插促销倒计时弹窗或花哨折扣红标。",
    "严禁让浅薰衣草胶囊按钮边框与文字丢失清晰可读对比度。"
  ],
  scraped: examineScrapedData
};
