import type { CatalogBrandSpec } from "@/core/design-md";
import { betterstackScrapedData } from "./scraped";

export const betterstackSpec: CatalogBrandSpec = {
  id: "betterstack",
  slug: "betterstack.com",
  siteUrl: "https://betterstack.com",
  name: "Better Stack",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/betterstack/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="m.7792 10.7479-.7654 6.6384a2.0957 2.0957 0 0 0 .696 1.8122l1.8965 1.672c.6494.5725 1.658.0145 1.5185-.84L2.6039 10.705c-.1723-1.056-1.7022-1.02-1.8247.0429Zm12.3733 8.714L8.63 6.431c-.5023-1.4472-2.6082-1.3845-3.0203.0898l-1.376 4.9234c-.156.559-.216.8822.0005 1.4212h.5225l1.8993 6.0694c.294.7324.9017 1.3009 1.6611 1.5538l2.8315.9435c1.2417.4137 2.4268-.7513 2.004-1.97zm10.6297-1.0332L15.7907 3.4433c-.6971-1.3072-2.5779-1.2727-3.227.0589l-1.9652 3.9555c-.2375.487-.1274.6608.07.9435.1585.2268.526.2447.6758.012.147-.2287.488-.2076.6058.0375l5.1379 10.687a2.735 2.735 0 0 0 2.1416 1.6016l2.7183.3476c1.4628.1924 2.5299-1.3539 1.8343-2.6582z"/></svg>',
  platformLabel: "Web · Observability & Cloud",
  category: "Infra",
  tags: ["infra", "dark-hero", "observability", "indigo", "slate"],
  shortTagsZh: ["桌面网站", "数据基建", "暗首亮身", "深蓝靛紫"],
  shortTagsEn: ["Website", "Infra", "Dark Hero", "Navy & Indigo"],
  goodForZh: ["可观测平台", "日志监控", "云算力平台", "告警系统"],
  goodForEn: ["Observability Suites", "Log Management", "Cloud Compute", "Incident Response"],
  notForZh: ["复古印刷", "儿童应用", "重摄影站"],
  notForEn: ["Vintage Print", "Kids Consumer Apps", "Photo Galleries"],
  summaryZh:
    "极具张力的「暗夜首屏 + 纯白高密正文」双段式工程美学：#0B0C14 深空首屏配 64px 紧凑白字与靛蓝（#5B63D3）胶囊，顺滑切入 #FFFFFF / #F8F9FC 冷灰细框云算力与可观测控制台。",
  summaryEn:
    "High-contrast dual-stage engineering aesthetic opening on a #0B0C14 midnight hero with 64px tight-tracked white type and #5B63D3 indigo pills, transitioning cleanly into crisp #FFFFFF / #F8F9FC observability panels.",
  openFontAlt: "Plus Jakarta Sans + Inter + Geist Mono",
  fonts: {
    display: "KMR Apparat",
    body: "Inter",
    mono: "Geist Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "observability-cloud",
  ctaLabel: "Sign up",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F9FC",
    elevated: "#EEF0F4",
    border: "#DFE3EA",
    ink: "#121826",
    muted: "#646E87",
    accent: "#4F56C2",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B0C14",
    surface: "#121521",
    elevated: "#1B1F30",
    border: "#293040",
    ink: "#FFFFFF",
    muted: "#939DB8",
    accent: "#5B63D3",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Pair a dramatic #0B0C14 midnight-navy hero band cleanly with bright #FFFFFF and cool-mist #F8F9FC documentation and feature modules below the fold.",
    "Reserve indigo (#5B63D3 / #4F56C2) strictly for compact 9999px-radius primary pill CTAs and active selection states so the interface stays ultra-crisp.",
    "Set display titles in KMR Apparat (Plus Jakarta Sans alt) at 500 weight with tight -0.025em tracking, anchored by 16px Inter body copy and Geist Mono telemetry labels.",
    "Separate light-mode observability cards with flat 1px #DFE3EA hairline borders rather than heavy outer drop-shadows."
  ],
  rulesZh: [
    "采用极具辨识度的「暗夜深空首屏（#0B0C14）+ 纯白冷灰正文（#FFFFFF / #F8F9FC）」双段节奏兼顾视觉冲击与文档易读性。",
    "品牌靛蓝（#5B63D3 / #4F56C2）仅克制用于紧凑全圆角主胶囊按钮与激活态，避免大面积染色稀释专业感。",
    "大标题采用 KMR Apparat（开源平替 Plus Jakarta Sans）500 字重配 -0.025em 紧字距，正文用 16px Inter，遥测微标配 Geist Mono。",
    "浅色可观测模块卡片统一使用 1px #DFE3EA 冷灰细线分隔，摒弃厚重弥散阴影。"
  ],
  antiAiRulesEn: [
    "NEVER drown Better Stack's disciplined #0B0C14 hero in rainbow neon-purple gradients; keep the glow deep navy and minimal.",
    "NEVER replace crisp white #FFFFFF observability consoles with unreadable dark-on-dark low-contrast charts.",
    "NEVER inflate the compact 30px navbar Sign up pill into chunky 56px rounded consumer buttons.",
    "NEVER swap authentic log streams, SQL tables, and incident timelines for generic abstract shield clipart."
  ],
  antiAiRulesZh: [
    "严禁在 #0B0C14 深空首屏堆砌浮夸紫粉霓虹渐变，保持深海蓝曜石的冷静克制光感。",
    "严禁将浅色高密度监控仪表盘强行改为低对比暗黑图表，牺牲日志与指标扫读效率。",
    "严禁把精致紧凑的 30px 顶栏胶囊按钮放大成笨重的消费级圆角大按钮。",
    "严禁用抽象卡通盾牌插画替代真实日志流、告警时间线与算力配置面板。"
  ],
  scraped: betterstackScrapedData
};
