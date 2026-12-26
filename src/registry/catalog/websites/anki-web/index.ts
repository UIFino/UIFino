import type { CatalogBrandSpec } from "@/core/design-md";
import { ankiWebScrapedData } from "./scraped";

export const ankiWebSpec: CatalogBrandSpec = {
  id: "anki-web",
  slug: "apps.ankiweb.net",
  siteUrl: "https://apps.ankiweb.net",
  name: "Anki",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/anki-web/cover.webp",
  logoUrl: "/catalog/anki-web/logo.png",
  platformLabel: "Web · Spaced-Repetition App",
  category: "Education",
  tags: ["education", "flashcards", "spaced-repetition", "open-source", "blue"],
  shortTagsZh: ["桌面网站", "在线教育", "极简白蓝风", "间隔重复卡"],
  shortTagsEn: ["Website", "Education", "Minimal Blue", "Flashcard Tool"],
  goodForZh: ["开源软件站", "学习工具页", "知识图解页", "下载引导页"],
  goodForEn: ["OSS Apps", "Study Tools", "Concept Docs", "Download Pages"],
  notForZh: ["时尚潮牌站", "影游宣传页", "重阴影拟物"],
  notForEn: ["Fashion Ads", "Game Promos", "Heavy Skueo"],
  summaryZh:
    "经典开源间隔重复记忆工具 Anki 官网：100% 纯白极简画布（#FFFFFF）搭配清爽 Hanken Grotesk 字体、轻薄细线概念图解（Deck / Review）与克制天蓝（#1F6EB5 / #4291D7），专注传达高效学习的本质。",
  summaryEn:
    "Iconic open-source flashcard tool Anki relies on a pure 100% #FFFFFF canvas, expressive Hanken Grotesk typography, hairline concept diagrams, and restrained #1F6EB5 / #4291D7 sky-blue links.",
  openFontAlt: "DM Sans + JetBrains Mono",
  fonts: {
    display: "Hanken Grotesk Variable",
    body: "Hanken Grotesk Variable",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "minimal-open-flashcard-guide",
  ctaLabel: "Download Anki",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F7FA",
    elevated: "#FFFFFF",
    border: "#E1E5EA",
    ink: "#1E1E24",
    muted: "#555353",
    accent: "#1F6EB5",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#12151B",
    surface: "#1B1F28",
    elevated: "#242A36",
    border: "#343B4A",
    ink: "#F4F6FA",
    muted: "#A6B0C2",
    accent: "#60AEEF",
    accentFg: "#12151B"
  },
  rules: [
    "Embrace a distraction-free 100% #FFFFFF canvas constrained to a calm 986px reading column.",
    "Use crisp translucent dark hairline frames (12%–13% opacity) around instructional deck and review diagrams.",
    "Reserve Anki blue (#1F6EB5 / #4291D7) strictly for the primary download button, active tabs, and OS mirror links.",
    "Structure long-form education landing copy with clear lowercase H2 anchors, open 3-column feature lists, and scannable download matrices."
  ],
  rulesZh: [
    "坚持零干扰的纯白（#FFFFFF）画布，正文收束在舒适的 986px 单列阅读宽度内。",
    "用轻薄深灰透明细框（12%–13% 透明度）装裱牌组与复习概念示意图。",
    "Anki 蓝（#1F6EB5 / #4291D7）严格收敛于下载主按钮、活跃标签与各平台安装链接。",
    "以醒目的二级标题分节，搭配宽松三栏优势清单与整齐的跨平台下载矩阵。"
  ],
  antiAiRulesEn: [
    "NEVER decorate this calm study-tool layout with gamified confetti, neon gradients, or streak popups.",
    "NEVER wrap plain text feature lists in heavy shadowed SaaS pricing cards.",
    "NEVER place white text over pale #4291D7 sky blue; darken to #1F6EB5 for crisp AA contrast.",
    "NEVER substitute generic sparkle graphics for Anki's signature star emblem and UI diagrams."
  ],
  antiAiRulesZh: [
    "严禁给克制的学术记忆工具加上浮夸霓虹渐变、彩带或游戏化弹窗。",
    "严禁把简洁三栏优势文本强行塞进厚重阴影卡片。",
    "严禁在浅蓝 #4291D7 底色上放白字，需加深至 #1F6EB5 满足清晰对比度。",
    "严禁用泛滥星光图标替代经典的 Anki 蓝星徽标与界面线框图。"
  ],
  scraped: ankiWebScrapedData
};
