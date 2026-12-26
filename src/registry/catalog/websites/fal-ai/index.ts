import type { CatalogBrandSpec } from "@/core/design-md";
import { falAiScrapedData } from "./scraped";

export const falAiSpec: CatalogBrandSpec = {
  id: "fal-ai",
  slug: "fal.ai",
  siteUrl: "https://fal.ai",
  name: "fal.ai",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/fal-ai/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 47 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M30.1572 0.740234C30.9673 0.740234 31.6167 1.39887 31.6943 2.20508C32.3852 9.39826 38.1101 15.1235 45.3037 15.8145C46.1101 15.8919 46.7693 16.5406 46.7695 17.3506V30.8955C46.7695 31.7057 46.1102 32.3552 45.3037 32.4326C38.1102 33.1235 32.3853 38.848 31.6943 46.041C31.6169 46.8474 30.9674 47.5068 30.1572 47.5068H16.6123C15.8021 47.5068 15.1526 46.8474 15.0752 46.041C14.3842 38.8479 8.6585 33.1234 1.46484 32.4326C0.658559 32.355 0 31.7055 0 30.8955V17.3506C0.000233303 16.5408 0.658715 15.8921 1.46484 15.8145C8.65857 15.1236 14.3843 9.39832 15.0752 2.20508C15.1529 1.39888 15.8023 0.740234 16.6123 0.740234H30.1572ZM23.4648 9.99512C15.6919 9.99512 9.39062 16.3029 9.39062 24.084C9.39072 31.865 15.692 38.1729 23.4648 38.1729C31.2375 38.1726 37.538 31.8649 37.5381 24.084C37.5381 16.303 31.2375 9.99535 23.4648 9.99512Z"/></svg>',
  platformLabel: "Web · Generative Media Infra",
  category: "AI & LLM",
  tags: ["ai", "dark", "acid-lime", "olive", "editorial"],
  shortTagsZh: ["桌面网站", "人工智能", "橄榄暗首", "酸绿撞色"],
  shortTagsEn: ["Website", "AI & LLM", "Olive Hero", "Acid Lime"],
  goodForZh: ["媒体推理站", "模型市场页", "算力定价表", "创意基建站"],
  goodForEn: ["Media Inference", "Model Marketplaces", "GPU Rate Tables", "Creative Infra"],
  notForZh: ["传统银行页", "低饱和政务", "极简白医疗"],
  notForEn: ["Legacy Banking", "Muted Gov Portals", "Clinical Health Sites"],
  summaryZh:
    "以大胆的 #403700 深橄榄首屏撞色 #99EDFF 冰青 81px 紧压标题与 2px 锐角 #ADFF00 荧光酸绿按钮（深棕 #403700 字），中段切入纯白细线 1500+ 模型画廊与纯黑企业规模带，并以标志性粉红巨标页脚强势收尾。",
  summaryEn:
    "Audacious editorial pairing: #403700 deep-olive hero with 81px #99EDFF cyan headlines and 2px #ADFF00 acid-lime CTAs (#403700 ink), balanced by crisp white 1,500+ model galleries, black enterprise bands, and a bold pink footer.",
  openFontAlt: "Bricolage Grotesque + Inter + Space Mono",
  fonts: {
    display: "Focal Web",
    body: "Focal Text",
    mono: "Hal Timezone Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px", "8px"],
  defaultRadius: "2px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "editorial-acid-media-ai",
  ctaLabel: "Sign Up",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F8F7",
    elevated: "#E5ECE7",
    border: "#D8DFDA",
    ink: "#000000",
    muted: "#4A4A52",
    accent: "#ADFF00",
    accentFg: "#403700"
  },
  dark: {
    canvas: "#141204",
    surface: "#403700",
    elevated: "#24210A",
    border: "#594D0A",
    ink: "#FFFFFF",
    muted: "#D4CEB0",
    accent: "#ADFF00",
    accentFg: "#403700"
  },
  rules: [
    "Pair high-energy #ADFF00 acid-lime 2px-sharp buttons strictly with #403700 deep-olive ink so contrast stays razor clear.",
    "Anchor the dark hero in #403700 olive with 81px tight-tracked #99EDFF cyan display copy (0.90 line-height), then breathe into crisp #FFFFFF model galleries below.",
    "Balance playful pastel accents (#99EDFF cyan, #D5BBFF lilac, #C5E9FF sky, pink footer) with strict 1px neutral hairlines and monospace rate tables.",
    "Use sharp 0px–4px radii globally across CTAs, cards, and media thumbnails rather than soft consumer pills."
  ],
  rulesZh: [
    "高能量荧光酸绿（#ADFF00）2px 锐角主按钮必须搭配 #403700 深橄榄黑字，保持极致清晰对比。",
    "首屏以 #403700 深橄榄暗底托起 81px 紧压 #99EDFF 冰青标题（0.90 行高），随后舒展过渡至纯白模型画廊。",
    "用克制的 1px 中性细线与等宽价格表格收束高饱和粉彩（冰青 / 丁香紫 / 天蓝 / 粉红页脚），活泼而不凌乱。",
    "全局坚持 0px–4px 锐利微圆角，保留先锋独立设计实验室气息，避免平庸大圆角。"
  ],
  antiAiRulesEn: [
    "NEVER put white text on #ADFF00 acid-lime buttons — always lock foreground text to #403700 or #000000.",
    "NEVER flatten fal.ai's bold olive/cyan/acid-lime/pink editorial palette into generic dark-blue SaaS gradients.",
    "NEVER replace the dense 1,500+ generative media thumbnail strip with empty abstract 3D blobs.",
    "NEVER round fal.ai's crisp 2px sharp buttons into bubbly 9999px pills."
  ],
  antiAiRulesZh: [
    "严禁在 #ADFF00 荧光酸绿按钮上放置白色字，前景字必须锁定为 #403700 深橄榄黑或纯黑。",
    "严禁把标志性的橄榄绿 / 冰青 / 酸绿 / 粉红编辑撞色弱化成平庸深蓝紫 SaaS 渐变。",
    "严禁用空洞抽象 3D 球体替代真实高密度生成式模型静帧画廊。",
    "严禁把 2px 锐角锋利按钮改成圆滚滚的 9999px 常规胶囊。"
  ],
  scraped: falAiScrapedData
};
