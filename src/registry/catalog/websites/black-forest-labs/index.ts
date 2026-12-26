import type { CatalogBrandSpec } from "@/core/design-md";
import { blackForestLabsScrapedData } from "./scraped";

export const blackForestLabsSpec: CatalogBrandSpec = {
  id: "black-forest-labs",
  slug: "bfl.ai",
  siteUrl: "https://bfl.ai",
  name: "Black Forest Labs",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/black-forest-labs/cover.webp",
  logoSvg:
    '<svg viewBox="24 52 212 156" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M172.047 119.966H172.045V149.393L148.793 182.239V199.317H94.7969L94.7959 199.318H73.9072L73.9082 199.317H32L130.27 60.9777L172.047 119.966ZM228.407 199.316H195.431V182.303L172.047 149.393V119.965L228.407 199.316ZM65.1064 182.238H86.0381L130.268 119.966H151.156L106.927 182.238H127.917L172.044 119.966H151.158L130.27 90.5373L65.1064 182.238Z"/></svg>',
  platformLabel: "Web · FLUX Foundation Models",
  category: "AI & LLM",
  tags: ["ai", "dark", "minimal", "forest", "flux", "robotics"],
  shortTagsZh: ["桌面网站", "人工智能", "深林暗调", "冷峻极简"],
  shortTagsEn: ["Website", "AI & LLM", "Forest Dark", "Monochrome Grid"],
  goodForZh: ["基础模型站", "视觉生成网", "具身智能页", "研究实验室"],
  goodForEn: ["Model Labs", "Visual AI", "Robotics Sites", "API Platforms"],
  notForZh: ["萌系消费站", "电商促销页", "高彩娱乐网"],
  notForEn: ["Playful Apps", "Flash Sales", "Neon Gaming"],
  summaryZh:
    "深林墨绿（#07130E）与纯黑画布（#000000）构筑克制的欧洲研究实验室气质，搭配紧凑负字距 Instrument Sans 标题、11px IBM Plex Mono 技术标签与锐利 3px 微圆角纯白按钮，横跨创意影像与具身智能两大叙事。",
  summaryEn:
    "Deep pine-black surfaces (#07130E) on a pure #000000 canvas establish an understated European research aesthetic, combining tight-tracked Instrument Sans headings, 11px IBM Plex Mono labels, and razor-sharp 3px white CTAs.",
  openFontAlt: "Instrument Sans + IBM Plex Mono",
  fonts: {
    display: "Instrument Sans",
    body: "Instrument Sans",
    mono: "IBM Plex Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["0px", "3px", "6px"],
  defaultRadius: "3px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "monochrome-forest-research-lab",
  ctaLabel: "Explore Creative",
  light: {
    canvas: "#F5F6F5",
    surface: "#FFFFFF",
    elevated: "#E9ECEA",
    border: "#CDD4CF",
    ink: "#07130E",
    muted: "#4E5B53",
    accent: "#07130E",
    accentFg: "#F5F5F5"
  },
  dark: {
    canvas: "#000000",
    surface: "#0E1210",
    elevated: "#181D1A",
    border: "#2C3530",
    ink: "#F5F5F5",
    muted: "#9BA69F",
    accent: "#F5F5F5",
    accentFg: "#07130E"
  },
  rules: [
    "Anchor primary dark bands in pure #000000 with whisper-deep forest green (#07130E) atmospheric accents and hairline 10%–30% white dividers.",
    "Use crisp 3px corner radii on buttons and sharp 0px–6px framing on photographic editorial plates — never puffy SaaS pills.",
    "Pair 500-weight Instrument Sans display headings (-2.66px tracking at 66.56px) with 11px uppercase IBM Plex Mono metadata labels.",
    "Let photography and moody factory robotics plates carry all color energy while keeping chrome strictly monochrome (#F5F5F5 / #07130E)."
  ],
  rulesZh: [
    "主暗场坚定使用 #000000 纯黑底板，叠加极暗森林墨绿（#07130E）页脚纹理与 10%–30% 透明白细线划分网格。",
    "行动按钮采用锋利的 3px 微圆角，摄影图板保持利落直切边缘，绝不使用膨胀的大圆角泡泡按钮。",
    "大标题采用 500 字重 Instrument Sans（66.56px 配 -2.66px 紧字距），角标与分类统一使用 11px 大写 IBM Plex Mono。",
    "所有界面控件维持严格黑白单色秩序（#F5F5F5 / #07130E），把全部色彩表现力让渡给 FLUX 影像与机器人摄影。"
  ],
  antiAiRulesEn: [
    "NEVER inject purple-cyan AI gradients into Black Forest Labs' austere forest-black monochrome canvas.",
    "NEVER round primary buttons past 4px; pill-shaped CTAs shatter the disciplined Swiss-German hardware aesthetic.",
    "NEVER add glowing neon green borders around the #07130E dark pine footer or metric blocks.",
    "NEVER inflate body font sizes into noisy promo blocks; keep metadata disciplined in compact 11px mono tags."
  ],
  antiAiRulesZh: [
    "严禁在冷峻的森林黑单色画布上混入俗套紫青渐变光晕。",
    "严禁把主按钮圆角拉大超过 4px，胶囊圆角会直接破坏德系精密工业感。",
    "严禁给 #07130E 深林页脚或指标数据区添加荧光绿发光描边。",
    "严禁把标签和注释做得喧宾夺主，必须维持 11px 等宽微标的严谨节奏。"
  ],
  scraped: blackForestLabsScrapedData
};
