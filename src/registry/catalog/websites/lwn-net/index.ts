import type { CatalogBrandSpec } from "@/core/design-md";
import { lwnNetScrapedData } from "./scraped";

export const lwnNetSpec: CatalogBrandSpec = {
  id: "lwn-net",
  slug: "lwn.net",
  siteUrl: "https://lwn.net",
  name: "LWN.net",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/lwn-net/cover.webp",
  logoUrl: "/catalog/lwn-net/logo.png",
  platformLabel: "Web · Linux & Kernel Journal",
  category: "Media",
  tags: ["media", "linux", "journalism", "editorial", "classic-web"],
  shortTagsZh: ["桌面网站", "内容媒体", "复古报纸风", "极简高密度"],
  shortTagsEn: ["Website", "Media", "Brutalist Print", "Kernel News"],
  goodForZh: ["技术周刊站", "开源新闻页", "深度长文站", "高密信息流"],
  goodForEn: ["Tech Journals", "OSS Newsrooms", "Essay Feeds", "Dense Indexes"],
  notForZh: ["时尚画报站", "3D交互展厅", "消费电商页"],
  notForEn: ["Fashion Ads", "3D Showcases", "Retail Shops"],
  summaryZh:
    "享誉开源圈的资深 Linux 内核周刊 LWN.net：近九成纯白纸面（#FFFFFF）搭配标志性浅杏橘文章题栏（#FFCC99）、中性灰边栏（#F0F0F0）与深藏蓝超链接（#00008B），极致诠释零噪声硬核新闻排版。",
  summaryEn:
    "Venerable Linux and kernel journal LWN.net champions zero-bloat brutalist publishing: 89.1% crisp #FFFFFF paper, iconic #FFCC99 peach article headers, #F0F0F0 left rails, and deep #00008B links.",
  openFontAlt: "Newsreader + JetBrains Mono",
  fonts: {
    display: "Times New Roman",
    body: "Times New Roman",
    mono: "JetBrains Mono",
    tracking: "0em",
    serif: true
  },
  radiusScale: ["0px", "2px", "4px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32],
  archetype: "brutalist-peach-kernel-journal",
  ctaLabel: "Subscribe",
  light: {
    canvas: "#FFFFFF",
    surface: "#F0F0F0",
    elevated: "#FFCC99",
    border: "#CCCCCC",
    ink: "#000000",
    muted: "#4A4A4A",
    accent: "#00008B",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141417",
    surface: "#1E1E24",
    elevated: "#2A241E",
    border: "#3B3B45",
    ink: "#F5F5F5",
    muted: "#B4B4BE",
    accent: "#FFB366",
    accentFg: "#141417"
  },
  rules: [
    "Preserve the iconic zero-radius newspaper hierarchy: crisp #FFFFFF reading ground framed by #F0F0F0 navigation rails.",
    "Use signature warm peach (#FFCC99) title strips strictly as structural separators between deep-dive articles.",
    "Rely on classic serif typography and high-contrast #00008B underlines rather than cards, drop shadows, or decorative icons.",
    "Keep article metadata compact with inline [$] subscriber indicators and chronological news briefs."
  ],
  rulesZh: [
    "保留标志性零圆角报纸层级：纯白（#FFFFFF）主阅读面配合浅灰（#F0F0F0）左侧索引栏。",
    "标志性浅杏橘（#FFCC99）底条仅用于切分每篇深度技术文章的标题头。",
    "完全依靠经典衬线字号层级与深藏蓝（#00008B）下划线链接建立秩序，零卡片零阴影。",
    "紧凑标注发布时间与 [$] 订阅专享徽标，最大化单屏信息阅读密度。"
  ],
  antiAiRulesEn: [
    "NEVER modernize this iconic journal into glossy rounded bento cards with purple gradients.",
    "NEVER strip away the unmistakable #FFCC99 peach article headers or classic hyperlink blue.",
    "NEVER pad headlines with giant hero photography that buries the actual journalism.",
    "NEVER introduce floating cookie modals, sticky mega-headers, or animated hover bounces."
  ],
  antiAiRulesZh: [
    "严禁把经典开源周刊魔改成圆角玻璃拟态卡片与紫蓝渐变风。",
    "严禁抹除标志性的浅杏橘（#FFCC99）文章标题带与经典深蓝超链接。",
    "严禁塞入硕大装饰主图挤压真正的深度技术新闻正文。",
    "严禁添加漂浮弹窗、臃肿吸顶导航或浮夸弹跳悬停动效。"
  ],
  scraped: lwnNetScrapedData
};
