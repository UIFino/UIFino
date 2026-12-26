import type { CatalogBrandSpec } from "@/core/design-md";
import { poolsideScrapedData } from "./scraped";

export const poolsideSpec: CatalogBrandSpec = {
  id: "poolside",
  slug: "poolside.ai",
  siteUrl: "https://poolside.ai",
  name: "Poolside",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/poolside/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.41712 9.86302C6.80654 2.91367 15.1874 0.0275226 22.1368 3.41673C29.0863 6.80621 31.9726 15.188 28.5831 22.1374C25.1936 29.0867 16.8118 31.9722 9.86243 28.5827C4.66204 26.0461 1.73968 20.7158 2.01477 15.2849L2.05188 14.7595L2.07239 14.6081C2.21562 13.8614 2.90513 13.3305 3.67884 13.3992C4.45222 13.468 5.03641 14.1117 5.04602 14.8718L5.04016 15.0251L5.01087 15.4382C4.81888 19.2309 6.61285 22.9542 9.87512 25.1355L13.9933 16.6902L4.10755 11.8689C3.40938 11.5284 3.09379 10.7172 3.35657 10.0036L3.41712 9.86302ZM12.5714 26.4499C17.2445 27.9897 22.4003 26.2141 25.1349 22.1238L16.6896 18.0056L12.5714 26.4499ZM23.7208 8.16575C23.7497 8.57599 23.771 9.00755 23.7794 9.45579C23.8234 11.8115 23.5514 14.7561 22.5206 17.5115L26.4493 19.4275C27.7704 15.4172 26.6506 11.0524 23.7208 8.16575ZM20.5333 6.70384C19.8869 7.05321 19.0593 7.56983 18.1691 8.239C16.5266 9.47362 14.7653 11.1474 13.504 13.114L19.8097 16.1892C20.5828 13.9845 20.8187 11.5667 20.7804 9.51243C20.7596 8.39857 20.656 7.42837 20.5333 6.70384ZM17.4181 5.09153C13.3401 4.56091 9.21077 6.36601 6.86438 9.87571L10.7941 11.7917C12.3304 9.28322 14.4831 7.25617 16.3663 5.84056C16.7246 5.57129 17.0771 5.32128 17.4181 5.09153Z" fill="#4137FF"/></svg>',
  platformLabel: "Web · Open-Weight Agentic Coding",
  category: "AI & LLM",
  tags: ["ai", "light", "minimal", "cream", "indigo", "mono"],
  shortTagsZh: ["桌面网站", "人工智能", "暖纸奶油底", "锐角极客风"],
  shortTagsEn: ["Website", "AI & LLM", "Warm Cream", "Sharp Mono"],
  goodForZh: ["编程模型站", "开源研究页", "开发工具站", "极客实验室"],
  goodForEn: ["Coding Models", "AI Research", "Dev Tool Labs", "Open Weights"],
  notForZh: ["消费电商页", "娱乐门户站", "圆润卡通风"],
  notForEn: ["Retail Shops", "Media Portals", "Playful Apps"],
  summaryZh:
    "以温润米白画布（#FBFAF6 / #F7F6EF）搭配 0px 锋利直角按钮、克制的 Untitled Sans 标题（32px / -1.28px）、12px JetBrains Mono 终端代码标签，并以电光靛蓝（#4337FF）与品红（#B900FD）点亮双模型系列标识。",
  summaryEn:
    "Warm archival-cream canvas (#FBFAF6/#F7F6EF) paired with razor-sharp 0px square CTAs, understated 32px Untitled Sans headlines, 12px JetBrains Mono terminal labels, and twin #4337FF indigo / #B900FD magenta model tokens.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Untitled Sans",
    body: "Untitled Sans",
    mono: "JetBrains Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["0px", "2px", "6px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "archival-cream-agentic-lab",
  ctaLabel: "Get the weights",
  light: {
    canvas: "#FBFAF6",
    surface: "#F7F6EF",
    elevated: "#EFECE3",
    border: "#DCDAD0",
    ink: "#121110",
    muted: "#5E5B56",
    accent: "#4337FF",
    accentFg: "#FBFAF6"
  },
  dark: {
    canvas: "#141413",
    surface: "#1C1C1A",
    elevated: "#262522",
    border: "#383631",
    ink: "#FBFAF6",
    muted: "#A6A39B",
    accent: "#8B82FF",
    accentFg: "#100E24"
  },
  rules: [
    "Build the entire canvas from warm archival paper neutrals (#FBFAF6 / #F7F6EF) separated by ultra-light 8% warm-ink hairlines.",
    "Enforce crisp 0px square corners on primary action buttons and compact rectangular model tags — zero rounded SaaS pills.",
    "Keep hero typography modest and calm (32px regular-weight Inter fallback, -1.28px tracking) so terminal code previews lead the visual hierarchy.",
    "Assign exactly two high-voltage micro-accents — electric indigo (#4337FF) and magenta (#B900FD) — solely to code model highlights and primary CTAs."
  ],
  rulesZh: [
    "全站以温润档案纸米白（#FBFAF6 / #F7F6EF）铺底，仅凭 8% 透明暖墨细线切分版块，不加阴影。",
    "主按钮与模型角标坚持 0px 锋利直角几何，彻底摒弃臃肿的胶囊按钮与圆润卡片。",
    "首屏主标题克制收敛（32px 常规体，-1.28px 紧字距），把视觉重心让渡给终端演示与开源权重指标。",
    "电光靛蓝（#4337FF）与品红（#B900FD）仅克制用于双模型名标签与主 CTA 按钮，形成极高辨识度。"
  ],
  antiAiRulesEn: [
    "NEVER inflate Poolside's calm 32px research headlines into shouting 80px landing-page hero banners.",
    "NEVER round its crisp 0px buttons into generic 12px or pill-shaped SaaS CTAs.",
    "NEVER bury the airy #FBFAF6 cream canvas under dark neon cyberpunk backdrops.",
    "NEVER spread #4337FF or #B900FD across huge gradient section backgrounds; keep them laser-scoped to tokens and links."
  ],
  antiAiRulesZh: [
    "严禁把克制冷静的 32px 科研导语标题放大成喧闹的 80px 营销大字报。",
    "严禁把利落的 0px 直角按钮改成俗套圆角胶囊按钮。",
    "严禁把通透的 #FBFAF6 暖纸米白画布替换成厚重暗黑霓虹底色。",
    "严禁把电光蓝与品红铺满大面积渐变背景，必须严格限定在标签、链接与主按钮上。"
  ],
  scraped: poolsideScrapedData
};
