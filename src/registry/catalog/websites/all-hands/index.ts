import type { CatalogBrandSpec } from "@/core/design-md";
import { allHandsScrapedData } from "./scraped";

export const allHandsSpec: CatalogBrandSpec = {
  id: "all-hands",
  slug: "openhands-openhands-index.hf.space",
  siteUrl: "https://openhands-openhands-index.hf.space/home",
  name: "OpenHands Index",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/all-hands/cover.jpg",
  logoUrl: "/catalog/all-hands/mark.svg",
  platformLabel: "Web · Public benchmark",
  category: "AI & LLM",
  tags: [
    "benchmark leaderboard",
    "scatter plots",
    "accuracy and cost",
    "evaluation methodology"
  ],
  shortTagsZh: [
    "散点图表",
    "评测排行榜",
    "方法说明",
    "横滚表格"
  ],
  shortTagsEn: [
    "Scatter plots",
    "Benchmark leaderboard",
    "Methodology",
    "Scrollable table"
  ],
  goodForZh: [
    "公开评测",
    "数据对照",
    "方法说明"
  ],
  goodForEn: [
    "Public benchmarks",
    "Comparative data",
    "Methodology notes"
  ],
  notForZh: [
    "聊天界面",
    "云控制台",
    "营销首页"
  ],
  notForEn: [
    "Chat interfaces",
    "Cloud consoles",
    "Marketing sites"
  ],
  summaryZh: "OpenHands Index 把一个问题拆成两张图：准确率相近时，哪个智能体花钱少，哪个更快？总榜往下可以逐行核对，方法页解释样本量与平均分。这里是公开评测站的界面记录，不是云端聊天产品；排名仅代表采集时页面，暗色为 UIFino 配色适配。出处与许可：https://uifino.com/catalog/all-hands/ATTRIBUTION.txt",
  summaryEn: "The OpenHands Index pairs accuracy with cost and then runtime, so similarly scoring agents can be compared on two different tradeoffs. A table offers a line-by-line check; the methods page explains sample sizes and the average. This records a public benchmark, not the cloud chat product. Rankings are a snapshot; the dark tokens are a UIFino adaptation. Sources and licenses: https://uifino.com/catalog/all-hands/ATTRIBUTION.txt",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Arial",
    body: "Arial",
    mono: "monospace",
    tracking: "normal",
    serif: false
  },
  radiusScale: [
    "0px",
    "4px"
  ],
  defaultRadius: "4px",
  spacingScale: [
    4,
    8,
    12,
    16,
    32
  ],
  archetype: "public-benchmark-workbench",
  ctaLabel: "Explore the index",
  light: {
    canvas: "#F7F8FB",
    surface: "#FFFFFF",
    elevated: "#EBEDF3",
    border: "#B1B9D3",
    ink: "#0D0D0F",
    muted: "#454954",
    accent: "#FFFF8B",
    accentFg: "#18191C"
  },
  dark: {
    canvas: "#18191C",
    surface: "#22242A",
    elevated: "#2F3137",
    border: "#505669",
    ink: "#F7F8FB",
    muted: "#BFC4D5",
    accent: "#FFFF8B",
    accentFg: "#18191C"
  },
  rulesZh: [
    "桌面 1280px 外框内用 1216px 放图和宽表；方法说明收进 800px 外框的 752px 正文。",
    "排行榜章节标题 22px、行高 28.6px；正文导语 16px、行高 28.8px，表头 14px 等宽字。",
    "在成本和耗时两个散点图上复用准确率维度，不让不同单位共用一个横轴。",
    "手机在 390px 宽度下保留 32px 总榜正文边距；让导航与宽表局部横滚而非拉宽整页。"
  ],
  rules: [
    "Keep the charts and data table 1216px wide in a 1280px desktop shell. The 800px methods wrapper has a 752px text column.",
    "Pair a 22px section title with 28.6px leading; the 16px introduction has 28.8px leading and table headers use 14px monospace.",
    "Retain accuracy across the cost and runtime scatter plots instead of putting incompatible units on a shared horizontal axis.",
    "At 390px, retain 32px outer margins in the overview. Allow local tab and table scrolling, not document overflow."
  ],
  antiAiRulesZh: [
    "不要把真实历史快照冒充实时排行榜。",
    "不要把每个数据点改成巨大的品牌卡片。",
    "不要把评测方法藏进看不见的脚注，也不要将缺失数据当成零。",
    "不要把评测界面伪装成可以执行模型的聊天产品或官方合作。"
  ],
  antiAiRulesEn: [
    "Do not claim that a captured ranking updates live.",
    "Do not turn scatter markers into giant vendor cards.",
    "Do not bury the methodology in invisible footnotes or treat missing values as zero.",
    "Do not imply this reference runs models or that UIFino is endorsed by the project."
  ],
  scraped: allHandsScrapedData,
};
