import type { CatalogBrandSpec } from "@/core/design-md";
import { layersScrapedData } from "./scraped";

export const layersSpec: CatalogBrandSpec = {
  id: "layers",
  slug: "layers",
  siteUrl: "https://layers.to",
  name: "Layers",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/layers/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M5 6.5 12 3l7 3.5v4.2L12 14.2 5 10.7V6.5Z\" fill=\"currentColor\"/><path d=\"M5 13.3 12 16.8l7-3.5v4.2L12 21l-7-3.5v-4.2Z\" fill=\"currentColor\" fill-opacity=\"0.55\"/></svg>",
  platformLabel: "Designer Portfolio & Shot Community",
  category: "Content & Community",
  tags: [
    "Design Community",
    "Masonry Feed",
    "Minimal Light",
    "Sidebar Rail",
    "Shots"
  ],
  shortTagsZh: [
    "纯白瀑布流",
    "左侧导航轨",
    "柔灰筛选项",
    "炭黑极简钮"
  ],
  shortTagsEn: [
    "Pure Shot Wall",
    "Slim Left Rail",
    "Soft Filter Strip",
    "Monochrome CTA"
  ],
  goodForZh: [
    "设计作品集",
    "灵感信息流",
    "模板市场",
    "创意社区"
  ],
  goodForEn: [
    "Design Portfolios",
    "Inspiration Feeds",
    "Asset Markets",
    "Shot Communities"
  ],
  notForZh: [
    "营销长页",
    "重彩游戏",
    "长文杂志"
  ],
  notForEn: [
    "Storytelling LPs",
    "Neon Gaming",
    "Long Journals"
  ],
  summaryZh: "Layers 官网采用 79.2% 纯白画布 (#FFFFFF) 与极简左侧固定导航栏，顶部横置 #F3F4F6 软圆角分类筛选条，主体以三列无边框高密设计作品卡片瀑布流配右侧极简岗位卡片构成，全站仅用纯黑 (#030712) 与中性灰阶让设计师作品成为唯一主角。",
  summaryEn: "Layers pairs a 79.2% pure white canvas (#FFFFFF) with a slim fixed left navigation rail, a horizontal #F3F4F6 category tag strip, and a crisp 3-column design-shot masonry grid plus compact job cards—using strictly monochrome #030712 chrome so creator shots carry 100% of the visual color.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.015em",
    serif: false
  },
  radiusScale: [
    "10px",
    "6px",
    "8px"
  ],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 20, 24, 36, 64],
  archetype: "community-feed",
  ctaLabel: "Join for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F4F6",
    elevated: "#FFFFFF",
    border: "#E5E7EB",
    ink: "#030712",
    muted: "#6B7280",
    accent: "#030712",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B0D11",
    surface: "#14171F",
    elevated: "#1C202B",
    border: "#272C3A",
    ink: "#F9FAFB",
    muted: "#9CA3AF",
    accent: "#FFFFFF",
    accentFg: "#030712"
  },
  rules: [
    "Keep chrome strictly monochrome (#FFFFFF canvas, #F3F4F6 filter chips, #030712 primary button) so community artwork supplies all color.",
    "Anchor navigation in a quiet 200px left sidebar rail with a compact search input, section links, and bottom-pinned auth buttons.",
    "Present shots in a tight 3-column grid with crisp 10px corners, 1px #E5E7EB hairlines, and tiny corner creator avatars—zero bulky footers under cards.",
    "Use subtle 6px-radius #F3F4F6 category filter tags across the top bar instead of oversized colorful pills."
  ],
  rulesZh: [
    "界面骨架严守黑白中性灰阶（#FFFFFF 画布、#F3F4F6 筛选项、#030712 单主按钮），将全部色彩表达权让渡给设计师作品图。",
    "左侧采用约 200px 纤细固定导航轨，内置搜索框、轻字重导航项与底部对齐的登录/注册操作区。",
    "主体三列高密作品卡片保持 10px 利落圆角与 1px #E5E7EB 细描边，仅在左下角叠放迷你创作者头像，省去冗余卡片底栏。",
    "顶部筛选条使用 6px 轻圆角 #F3F4F6 浅灰标签块，杜绝高饱和彩色胶囊堆叠。"
  ],
  antiAiRulesEn: [
    "Do not introduce colorful brand gradients or accent ribbons in the sidebar—neutral chrome is essential for design critique.",
    "Avoid large padded card footers with 5+ social icons under every thumbnail.",
    "Do not center-align a giant hero banner above the feed; surface real design shots immediately at y=0.",
    "NEVER break the 3-column shot density with wide unaligned full-bleed promotional interruptions."
  ],
  antiAiRulesZh: [
    "禁止在侧边栏或顶部加入彩色品牌渐变条，以免干扰作品图本身的色彩判断。",
    "不要在每张作品缩略图下方堆砌点赞、收藏、浏览量等冗长底栏，保持极简纯图展示。",
    "避免在社区信息流上方强插巨型营销 Hero，首屏 y=0 即刻进入真实作品浏览态。",
    "严禁在三列密集作品墙中横插宽幅营销横幅打断浏览节奏。"
  ],
  scraped: layersScrapedData
};
