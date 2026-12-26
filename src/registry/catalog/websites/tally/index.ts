import type { CatalogBrandSpec } from "@/core/design-md";
import { tallyScrapedData } from "./scraped";

export const tallySpec: CatalogBrandSpec = {
  id: "tally",
  slug: "tally.so",
  siteUrl: "https://tally.so",
  name: "Tally",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/tally/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 128 124" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M79.9335 17.1445C79.9335 24.2262 77.3191 33.969 73.4647 47.0615L70.7069 57.1173L79.4337 51.4172C96.022 39.7688 106.04 35.397 112.67 35.397C120.212 35.397 128 40.7864 128 51.5052C128 65.1402 113.443 69.0136 85.3379 69.4912L74.8298 69.9849L83.1169 76.5821C102.791 91.747 109.612 99.1764 109.612 108.59C109.612 115.999 102.727 123.715 94.1897 123.715C81.3632 123.715 75.5655 110.387 67.7502 87.7575L63.7662 77.922L60.0183 87.7575C51.2591 113.46 44.5174 123.479 33.343 123.479C24.334 123.479 17.9208 115.289 17.9208 108.354C17.9208 97.9942 27.3369 89.3825 44.6517 76.5821L52.9388 69.9849L42.6666 69.4912C12.8171 69.2501 0 64.957 0 51.2688C0 40.55 8.02804 35.1605 15.4268 35.1605C24.3617 35.1605 34.1064 41.1875 48.5708 51.4172L57.2976 57.1173L54.5398 47.0615C50.3616 33.2597 48.3996 23.1344 48.3996 17.1445C48.3996 7.76783 53.6838 0 64.0023 0C74.5567 1.03096e-07 79.9335 7.76783 79.9335 17.1445Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Doc-Style Form Builder",
  category: "Content & Community",
  tags: ["light", "minimal", "notion-style", "forms", "hand-drawn", "blue"],
  shortTagsZh: ["桌面网站", "内容社区", "极简白底", "手绘点缀"],
  shortTagsEn: ["Website", "Community", "Doc-Style UI", "Sketch Accent"],
  goodForZh: ["表单工具站", "知识文档页", "轻量软件页", "极简定价页"],
  goodForEn: ["Form Builders", "Doc Workspaces", "Indie SaaS", "Clean Pricing"],
  notForZh: ["暗黑电竞站", "数据监控盘", "奢品画报"],
  notForEn: ["Esports Portals", "NOC Dashboards", "Luxury Lookbooks"],
  summaryZh:
    "如写普通文档般轻盈的表单工具官网：纯白纸面底板（#FFFFFF）搭配暖墨黑（#37352F）文字、9% 透明极细描边卡片、紧凑 64px Inter 大标题与克制粉蓝手绘强调笔触。",
  summaryEn:
    "Effortless Notion-inspired form builder uniting pure #FFFFFF paper surfaces, warm #37352F ink, 9%-ink 1px hairlines, tight 64px Inter headlines, and playful pink/blue hand-drawn underline accents.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.031em",
    serif: false
  },
  radiusScale: ["6px", "7px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "doc-style-minimal-form-builder",
  ctaLabel: "Create form",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F6F3",
    elevated: "#EFECE6",
    border: "#E3E2DF",
    ink: "#37352F",
    muted: "#5F5E5A",
    accent: "#0070D7",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#191918",
    surface: "#232321",
    elevated: "#2E2E2B",
    border: "#3D3C38",
    ink: "#F4F3F0",
    muted: "#A6A49D",
    accent: "#4DA3F5",
    accentFg: "#0A1420"
  },
  rules: [
    "Anchor > 90% of the page on pure #FFFFFF paper with warm charcoal #37352F ink and #5F5E5A captions, confining the container width to a calm 976px editorial measure.",
    "Use 1px `rgba(55, 53, 47, 0.09)` hairlines for interactive form mockups, comparison tables, and FAQ dividers instead of heavy colored boxes or thick shadows.",
    "Reserve #0070D7 action blue strictly for compact primary CTAs (`height: 28px`, `border-radius: 7px`) and let playful pink/blue hand-drawn underlines carry brand warmth.",
    "Set hero headlines in bold 64px Inter with tight `-2px` (`-0.031em`) tracking and 1.00 line-height, transitioning smoothly down to crisp 36px section titles."
  ],
  rulesZh: [
    "全站 90% 以上面积铺设纯白纸面（#FFFFFF），配合暖墨黑（#37352F）主字与 #5F5E5A 说明灰，主内容收束于 976px 克制阅读栏宽。",
    "表单演示框、定价对比表与 FAQ 分割线统一使用 1px rgba(55,53,47,0.09) 极细微边，杜绝厚重外阴影与大色块堆砌。",
    "#0070D7 清晰蓝仅用于精致紧凑的 7px 圆角主按钮（高 28px），搭配少量粉红/天蓝手绘圈线传递轻盈亲和的品牌性格。",
    "首屏主标题采用 64px 700 字重 Inter（字距 -2px、行高 1.00），章节标题利落收束至 36px 保持流畅扫描节奏。"
  ],
  antiAiRulesEn: [
    "NEVER drown Tally's airy white paper canvas in glowing gradient mesh backgrounds or floating 3D blobs.",
    "NEVER replace the crisp 7px utility blue CTAs with oversized neon gradient pill buttons.",
    "NEVER widen the core reading/demo column past 1100px; Tally's charm depends on calm Notion-like focus.",
    "NEVER fill pricing tiers with loud dark promo ribbons; communicate free-first generosity through clean copy and hairline dividers."
  ],
  antiAiRulesZh: [
    "严禁在纯白纸面画布背后涂抹彩色雾气渐变或添加 3D 装饰球体。",
    "严禁把精巧利落的 7px 蓝色功能按钮换成臃肿的发光渐变大胶囊。",
    "严禁把核心演示与文字栏拉宽超过 1100px，失去文档级专注呼吸感。",
    "严禁在定价区滥用深黑促销丝带或红黄爆款角标，保持平实透明的细线排版。"
  ],
  scraped: tallyScrapedData
};
