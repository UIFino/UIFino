import type { CatalogBrandSpec } from "@/core/design-md";
import { biomeScrapedData } from "./scraped";

export const biomeSpec: CatalogBrandSpec = {
  id: "biome",
  slug: "biomejs.dev",
  siteUrl: "https://biomejs.dev",
  name: "Biome",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/biome/cover.webp",
  logoUrl: "/catalog/biome/logo.svg",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "linter", "formatter", "starlight", "cobalt"],
  shortTagsZh: ["前端工具链", "冷静蓝白", "文档型官网", "极简无衬线"],
  shortTagsEn: ["Web Toolchain", "Cobalt White", "Starlight Docs", "Geist Type"],
  goodForZh: ["开源工具站", "技术文档页", "CLI官网", "基准评测页"],
  goodForEn: ["OSS Tooling", "Tech Docs", "CLI Site", "Benchmarks"],
  notForZh: ["暗黑游戏站", "奢品杂志页", "暖调食品网"],
  notForEn: ["Dark Gaming", "Luxury Zine", "Warm Food"],
  summaryZh:
    "务实冷静的 Astro Starlight 工程官网：以 79% 纯白画布（#FFFFFF）搭配冷灰顶栏（#F5F6F8）与 #ECEEF2/#C0C2C7 细边容器，全局采用 Geist 字体体系，仅以 1.3% 工程钴蓝（#0065DA）点亮主按钮与关键链接。",
  summaryEn:
    "A pragmatic Astro Starlight engineering website anchored by 79% crisp #FFFFFF whitespace, #F5F6F8 header tint, hairline #ECEEF2/#C0C2C7 borders, clean Geist typography, and a focused 1.3% cobalt accent (#0065DA).",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "normal",
    serif: false
  },
  radiusScale: ["0px", "4px", "6px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "pragmatic-starlight-cobalt-web-toolchain",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F6F8",
    elevated: "#FFFFFF",
    border: "#C0C2C7",
    ink: "#17181C",
    muted: "#565B68",
    accent: "#0065DA",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#17181C",
    surface: "#20232A",
    elevated: "#2A2E38",
    border: "#3B404C",
    ink: "#F5F6F8",
    muted: "#A6ABB8",
    accent: "#60A5FA",
    accentFg: "#0F1218"
  },
  rules: [
    "Maintain a high-clarity #FFFFFF documentation canvas complemented by #F5F6F8 topbars and crisp 1px #C0C2C7/#ECEEF2 borders.",
    "Reserve cobalt blue (#0065DA) strictly for the Get Started CTA, active navigation states, and key documentation links (~1.3% share).",
    "Use Geist across UI headings and prose (64px H1 / 600, 16px body / 400) paired with Geist Mono for code diagnostics and key shortcuts.",
    "Keep button and card radii crisp and understated (4px–6px) with zero ambient drop shadows."
  ],
  rulesZh: [
    "以高可读纯白（#FFFFFF）为主画布，配合浅冷灰顶栏（#F5F6F8）与 1px #C0C2C7/#ECEEF2 清晰细边。",
    "工程钴蓝（#0065DA）面积严格控制在约 1.3%，仅用于主行动按钮、激活状态与重点链接。",
    "全站采用 Geist 统一字族（64px H1 / 600、16px 正文 / 400），代码块与快捷键搭配 Geist Mono。",
    "按钮与卡片统一使用克制的 4px–6px 锐利小圆角，保持扁平零投影。"
  ],
  antiAiRulesEn: [
    "NEVER inflate Biome's quiet documentation shell with loud neon gradients or giant 3D blobs.",
    "NEVER swamp cards in saturated #0065DA cobalt fills — keep the canvas overwhelmingly neutral white.",
    "NEVER replace crisp 4px–6px engineering corners with oversized rounded pills or thick drop shadows.",
    "NEVER drop white text on light sky-blue #60A5FA in dark mode — always pair dark #0F1218 ink."
  ],
  antiAiRulesZh: [
    "严禁在冷静文档型官网上叠加浮夸霓虹渐变或巨大 3D 装饰球。",
    "严禁大面积铺满钴蓝 #0065DA 背景，画布必须保持高比例中性纸白。",
    "严禁用臃肿大圆角胶囊与厚重黑影破坏 4px–6px 利落工具感。",
    "严禁在暗色模式亮蓝（#60A5FA）按钮上放白字，必须配深黑 #0F1218 前景字。"
  ],
  scraped: biomeScrapedData
};
