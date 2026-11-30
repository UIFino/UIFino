import type { CatalogBrandSpec } from "@/core/design-md";
import { zeaburScrapedData } from "./scraped";

export const zeaburSpec: CatalogBrandSpec = {
  id: "zeabur",
  slug: "zeabur.com",
  siteUrl: "https://zeabur.com",
  name: "Zeabur",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/zeabur/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 7H23V11.5H13.5L23 16.5V21H5V16.5H14.5L5 11.5V7Z" fill="currentColor"/></svg>',
  platformLabel: "Web · AI DevOps PaaS",
  category: "Infra",
  tags: ["infra", "dark", "violet", "gridlines", "geist"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "锌黑电光紫"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Zinc & Violet"],
  goodForZh: ["一键部署 PaaS", "AI DevOps 代理", "亚太云托管", "开发者计费表"],
  goodForEn: ["One-Click PaaS", "AI DevOps Agents", "Managed Cloud", "Developer Pricing"],
  notForZh: ["浅色刊物博客", "暖色调电商品牌", "重拟物卡片界面"],
  notForEn: ["Light Editorial Blogs", "Warm Retail Brands", "Skeuomorphic Cards"],
  summaryZh:
    "深锌黑画布（#18181B）铺陈极淡垂直结构网格线，搭配 64px Geist Sans 居中主标题、带 3px 立体暗紫底边（#5A24A8）的 4px 微圆角电光紫主按钮（#7D36EC）与零圆角 #322D3C 细框能力矩阵。",
  summaryEn:
    "Deep #18181B zinc canvas overlaid with subtle vertical gridlines, 64px Geist Sans typography, tactile bevel-bottomed #7D36EC 4px violet CTAs, and zero-radius #322D3C hairline cards.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "GeistSans",
    body: "GeistSans",
    mono: "Geist Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "4px", "6px", "8px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "ai-paas-dark",
  ctaLabel: "Ask Zeabur Agent",
  light: {
    canvas: "#FAFAFB",
    surface: "#FFFFFF",
    elevated: "#F2F0F7",
    border: "#E4E0EE",
    ink: "#18181B",
    muted: "#5E5B6B",
    accent: "#7D36EC",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#18181B",
    surface: "#1A1A1A",
    elevated: "#212125",
    border: "#322D3C",
    ink: "#FFFFFF",
    muted: "#A0A0A0",
    accent: "#7D36EC",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Anchor >= 90% of viewport space in #18181B deep zinc and #1A1A1A flat surfaces framed by 1px #322D3C muted-violet hairlines.",
    "Style primary CTAs with sharp 4px radius, #7D36EC electric violet fill, and a tactile 3px inset bottom edge (#5A24A8).",
    "Maintain 0px square corners on infrastructure feature cards and vertical blueprint gridlines across the dark hero.",
    "Pair 64px Geist Sans 500 display copy with compact 14px #A0A0A0 secondary descriptions and a bottom prompt input dock."
  ],
  rulesZh: [
    "保持 90% 以上界面为 #18181B 深锌黑与 #1A1A1A 扁平炭灰表面，以 1px #322D3C 暗紫灰细框划分结构。",
    "主行动按钮采用 4px 微圆角 #7D36EC 电光紫实心填充，底部保留 3px 深紫内阴影（#5A24A8）增加机械按键手感。",
    "基础架构能力卡片坚持 0px 直角贴合，首屏背景仅铺极淡竖向参考线，不堆叠发光光团。",
    "64px Geist Sans 500 主标题搭配紧凑 14px #A0A0A0 辅助说明与底部 AI 代理指令栏。"
  ],
  antiAiRulesEn: [
    "NEVER drown #18181B zinc surfaces in neon radial fog; keep purple strictly concentrated inside #7D36EC buttons and #322D3C 1px card hairlines.",
    "NEVER round Zeabur's crisp 0px cards into 20px consumer bubbles; preserve the architectural square grid feel.",
    "NEVER drop the tactile inset bottom edge on primary violet buttons, which distinguishes Zeabur from flat generic Tailwind buttons.",
    "NEVER inflate body text beyond 14–15px inside technical comparison grids; density and scannability come first."
  ],
  antiAiRulesZh: [
    "严禁用浓雾状霓虹紫光晕覆盖 #18181B 深锌黑底板，紫色仅收敛于 #7D36EC 动作键与 #322D3C 细框。",
    "严禁把 0px 直角能力卡片改成 20px 大圆角气泡，需维持干脆利落的机械网格秩序。",
    "严禁去掉主按钮底部 3px 深紫立体内边（#5A24A8），它是区别于普通扁平按钮的触感细节。",
    "严禁在套餐对账与特性区放大字号稀释密度，坚持 14px 精炼信息排版。"
  ],
  scraped: zeaburScrapedData
};
