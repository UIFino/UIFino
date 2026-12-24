import type { CatalogBrandSpec } from "@/core/design-md";
import { scienceArtScrapedData } from "./scraped";
export const scienceArtSpec: CatalogBrandSpec = {
  id: "science-art",
  slug: "hyfaust.xyz/science-art",
  name: "Science Art",
  kind: "website",
  defaultTheme: "dark",
  siteUrl: "https://hyfaust.xyz/science-art/",
  coverImg: "/catalog/science-art/cover.jpg",
  logoUrl: "/catalog/science-art/science-art-mark.svg",
  platformLabel: "Web · Interactive science learning",
  category: "Education",
  tags: [
    "Scientific visualization",
    "STEM learning",
    "Canvas controls",
    "Responsive module directory"
  ],
  shortTagsZh: [
    "科学可视化",
    "互动学习",
    "模块目录",
    "参数实验"
  ],
  shortTagsEn: [
    "Science tools",
    "Interactive learning",
    "Module directory",
    "Parameter lab"
  ],
  goodForZh: [
    "科普工具",
    "课程实验",
    "算法演示"
  ],
  goodForEn: [
    "Science tools",
    "Course experiments",
    "Algorithm demos"
  ],
  notForZh: [
    "商品营销",
    "结算支付",
    "真实监测"
  ],
  notForEn: [
    "Product marketing",
    "Payment checkout",
    "Live telemetry"
  ],
  summaryZh: "31 张原生中文科学互动入口，深黑底、四色以上学科点缀、图标与短说明，桌面四列到手机单列。贝塞尔工具保留参数与可拖动曲线，生命游戏保留预设、世代统计和方格画布；截图为官方免费客户端模拟的真实状态，非科学精度检测。来源/GPLv3及字体说明：https://uifino.com/catalog/science-art/ATTRIBUTION.txt",
  summaryEn: "Thirty-one native Chinese science-tool entries use a deep-black canvas, category accents, pictograms and concise captions; four columns become one on phones. The Bézier editor retains its parametric curve and handles, while Game of Life retains the preset selector, generation counts and square grid. Genuine snapshots of free client-side simulations, not a scientific accuracy test. Source, GPLv3 and fonts: https://uifino.com/catalog/science-art/ATTRIBUTION.txt",
  openFontAlt: "Inter + IBM Plex Mono",
  fonts: {
    display: "Segoe UI, Microsoft YaHei, sans-serif (computed; actual Latin Liberation Sans)",
    body: "Segoe UI, Microsoft YaHei, sans-serif (computed; actual CJK Noto Sans CJK SC)",
    mono: "Not observed on selected screens",
    tracking: "8px for directory H1; 2px subtitle; normal on tool labels",
    serif: false
  },
  radiusScale: [
    "4px",
    "6px",
    "8px",
    "12px",
    "25px"
  ],
  defaultRadius: "12px",
  spacingScale: [
    4,
    6,
    8,
    10,
    12,
    14,
    15,
    16,
    20,
    24,
    30,
    40,
    60
  ],
  archetype: "science-module-directory-and-canvas-labs",
  ctaLabel: "Explore modules",
  light: {
    canvas: "#F7F8FC",
    surface: "#FFFFFF",
    elevated: "#EDF0FA",
    border: "#CDD4E4",
    ink: "#1A1A2E",
    muted: "#596378",
    accent: "#2B6CB0",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0A0F",
    surface: "#1A1A2E",
    elevated: "#12121A",
    border: "#2A2A3E",
    ink: "#E0E0E0",
    muted: "#A0A0A0",
    accent: "#4A9EFF",
    accentFg: "#0A0A0F"
  },
  rulesZh: [
    "目录主视觉仅保留 48px/300 英文标题与 8px 字距、17.6px 副标题与 2px 字距；390px 视口标题缩为32px，依旧留 60px 上内距。",
    "中部网格限宽1400px，桌面实际四列320px 卡、20px 间距；手机20px外边、350px单列、15px 间距；卡片统一12px圆角及30px×20px内距。",
    "七枚学科筛选胶囊25px圆角、10px 间距，桌面一行84px、手机三行190px，固定在主视觉之后，不把筛选塞进汉堡菜单。",
    "贝塞尔工具将返回、18px/600 标题、阶数、100px 滑块及动作放同一工具条，桌面55px 手机147px并自然换行；曲线画布宽1440/390px，显示真实四个控制点与 t=0.50。",
    "生命游戏将30px/700标题、操作与滑块、六枚预设、24px间距的两项统计放画布前，网格实际为660×660px和300×300px，不缩放桌面截图；预设为0代、5活细胞的原站状态。"
  ],
  rules: [
    "Use the 48px/300 directory title with 8px tracking and 17.6px subtitle with 2px tracking; the 390px viewport uses a 32px title and keeps the 60px top padding.",
    "Cap the directory grid at 1400px. Desktop uses four 320px cards with 20px gaps; phones use one 350px column, 20px side padding and 15px gaps. Preserve 12px radii and 30px by 20px card padding.",
    "Keep seven category pills after the hero, using 25px radii and 10px gaps. The 84px desktop row naturally wraps into three rows spanning 190px on phones; do not hide them in a hamburger.",
    "Put the Bézier back link, 18px/600 heading, degree, 100px slider and actions in the same responsive control group: 55px on desktop and 147px on phones. Preserve the actual 1440/390px canvas width, four handles and t=0.50.",
    "For Game of Life, keep the 30px/700 title, actions/sliders, six presets and two counts separated by 24px before the canvas. The actual square is 660px on desktop and 300px on phones. The shown source preset has generation 0 and 5 live cells."
  ],
  antiAiRulesZh: [
    "不要把 31 个入口变为通用 SaaS 营销便当盒或插入长文，原站卡使用48px原生 emoji、17.6px 标题和13.6px/20.4px说明。",
    "不把 190px 手机筛选区误当网站顶栏，也不缩小桌面图冒充移动端；保留七项标签全部和31卡原顺序。",
    "不要替换数学曲线为生成插图或把生命游戏网格变成随机填充效果；保留原站画布和本地选中预设的真实状态。",
    "不叠加通用玻璃层、漫射背景或悬浮广告。目录梯度仅在主视觉与标题；卡片基底同一深色，学科色用于 hover/工具控制。",
    "保留实拍原站蓝底白字的客观证据，但导出交互方案按对比度采用深色强调前景；浅色板是UIFino适配，不伪称原站浅色截图。"
  ],
  antiAiRulesEn: [
    "Do not turn the 31 tool entries into generic SaaS bento benefits or add marketing copy. The originals use 48px native emoji, 17.6px titles and 13.6px descriptions on 20.4px lines.",
    "Do not mislabel the 190px mobile filter region as a global navbar or shrink the desktop screenshot to phone width. Keep all seven labels and all 31 cards in source order.",
    "Do not replace a mathematical curve with generated artwork or fill the Life grid with invented cells. Keep the native canvas and the selected local preset state.",
    "Do not add glass panels, diffuse glow or floating ads. The directory gradient belongs to the hero/title; cards share one dark base, with discipline colors reserved for hover and tool controls.",
    "Preserve the screenshot of the source white-on-blue pill honestly, but use a dark accent foreground in reusable tokens for contrast. The light tokens are a UIFino adaptation, not a measured source light theme."
  ]
,
  scraped: scienceArtScrapedData
};
