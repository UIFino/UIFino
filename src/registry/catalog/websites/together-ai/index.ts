import type { CatalogBrandSpec } from "@/core/design-md";
import { togetherAiScrapedData } from "./scraped";

export const togetherAiSpec: CatalogBrandSpec = {
  id: "together-ai",
  slug: "together.ai",
  siteUrl: "https://www.together.ai",
  name: "Together AI",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/together-ai/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 26" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M26.0946 3.36759C24.2311 0.14917 20.1033 -0.95347 16.8756 0.904425C14.799 2.09984 13.6008 4.21357 13.5065 6.43765L20.2512 6.44623L20.2504 7.02289H13.5061C13.5496 8.07403 13.841 9.1215 14.405 10.0958C16.2685 13.3142 20.3963 14.4169 23.6244 12.5586C26.8525 10.7007 27.9584 6.58518 26.0946 3.36677V3.36759Z" fill="#EF2CC1"/><path d="M0.905194 3.36551C-0.958275 6.58393 0.147673 10.699 3.37534 12.5573C5.45196 13.7527 7.88726 13.7302 9.86632 12.6999L6.50175 6.87205L7.00308 6.58434L10.375 12.4073C11.2662 11.8441 12.0307 11.0689 12.5947 10.0946C14.4582 6.87614 13.3522 2.76106 10.1246 0.902757C6.89609 -0.955546 2.76866 0.147094 0.905194 3.36551Z" fill="#CAAEF5"/><path d="M13.4985 25.1174C17.2258 25.1174 20.2473 22.105 20.2473 18.3888C20.2473 15.998 19.0102 13.9067 17.1258 12.7129L13.7457 18.5322L13.2452 18.2433L16.6171 12.4203C15.6825 11.9323 14.6266 11.6602 13.4981 11.6602C9.77074 11.6602 6.74927 14.6726 6.74927 18.3888C6.74927 22.105 9.77074 25.1174 13.4981 25.1174H13.4985Z" fill="#FC4C02"/></svg>',
  platformLabel: "Web · AI Native Cloud",
  category: "AI & LLM",
  tags: ["ai", "light", "clean", "geometric", "cyan"],
  shortTagsZh: ["桌面网站", "人工智能", "浅色主调", "三彩几何标"],
  shortTagsEn: ["Website", "AI & LLM", "Light-First", "Tricolor Petal"],
  goodForZh: ["推理云官网", "算力定价表", "模型广场页", "研究发布站"],
  goodForEn: ["Inference Clouds", "GPU Pricing", "Model Hubs", "AI Research Sites"],
  notForZh: ["暗黑游戏站", "复古纸媒风", "重图电商网"],
  notForEn: ["Dark Gaming Portals", "Vintage Print Blogs", "Photo-Heavy Retail"],
  summaryZh:
    "以 97% 极致纯白工程画布（#FFFFFF）承载高饱和洋红（#EF2CC1）、淡紫（#CAAEF5）与炽橙（#FC4C02）三色几何花瓣视觉，辅以冰青行动条（#70E9F0 配纯黑字）、64px The Future 紧凑标题与纯黑科研暗带，兼具学术锋芒与开放云亲和力。",
  summaryEn:
    "Crisp 97%-white engineering canvas punctuated by vibrant magenta (#EF2CC1), lavender (#CAAEF5), and vermilion (#FC4C02) geometric petals, #70E9F0 cyan highlights (with pure black ink), tight 64px display type, and deep research bands.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "The Future",
    body: "The Future",
    mono: "monospace",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["8px", "10px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "ai-native-cloud-light",
  ctaLabel: "Start building",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F7F9",
    elevated: "#EFEFF4",
    border: "#E5E5EA",
    ink: "#000000",
    muted: "#575760",
    accent: "#70E9F0",
    accentFg: "#000000"
  },
  dark: {
    canvas: "#0B0B10",
    surface: "#14141C",
    elevated: "#1E1E2A",
    border: "#2B2B38",
    ink: "#FFFFFF",
    muted: "#A4A4B2",
    accent: "#70E9F0",
    accentFg: "#000000"
  },
  rules: [
    "Ground >= 90% of the canvas in pure #FFFFFF white and crisp #000000 typography so the tri-petal brand accents (#EF2CC1 / #CAAEF5 / #FC4C02) pop without clutter.",
    "Always pair bright #70E9F0 cyan accent fills with #000000 pure black ink for razor-sharp WCAG contrast.",
    "Contrast white model galleries and hairline pricing tables with one deliberate dark SDK code playground and one deep-indigo research band.",
    "Collapse expansive GPU and per-token pricing tables into clean accordion groups on mobile instead of shrinking unreadable columns."
  ],
  rulesZh: [
    "保持 90% 以上面积为纯白 #FFFFFF 画布配纯黑 #000000 字体，让洋红/淡紫/炽橙三彩花瓣徽标成为视觉唯一焦点。",
    "所有亮冰青色（#70E9F0）强调按钮与标签必须配纯黑 #000000 前景字，严禁叠放白字融底。",
    "在通透白底模型广场与细线价格表之间，穿插纯黑 SDK 代码窗与深靛紫前沿研究暗带，拉开视觉纵深。",
    "移动端算力与推理定价表须折叠为清爽手风琴分组，杜绝横向挤压难读的微型数字列。"
  ],
  antiAiRulesEn: [
    "NEVER drown Together AI's crisp white canvas in dark smoky neon blurs or generic purple-only SaaS gradients.",
    "NEVER place white text over bright #70E9F0 cyan buttons.",
    "NEVER turn the clean tabular GPU pricing page into heavy bordered dark pricing cards.",
    "NEVER drop the signature tri-color geometric petal motif or oversized muted watermark footer."
  ],
  antiAiRulesZh: [
    "严禁把 Together AI 的通透纯白工程画布改造成暗沉烟雾霓虹风或单调全紫 AI 渐变。",
    "严禁在亮冰青色（#70E9F0）按钮上放置白色文字导致无法辨识。",
    "严禁将清晰的算力与推理价格矩阵做成沉重暗色发光卡片。",
    "严禁丢弃标志性的三色几何花瓣视觉与通栏浅灰水印字标页脚。"
  ],
  scraped: togetherAiScrapedData
};
