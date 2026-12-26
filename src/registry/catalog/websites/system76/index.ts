import type { CatalogBrandSpec } from "@/core/design-md";
import { system76ScrapedData } from "./scraped";

export const system76Spec: CatalogBrandSpec = {
  id: "system76",
  slug: "system76.com",
  siteUrl: "https://system76.com",
  name: "System76",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/system76/cover.webp",
  logoUrl: "/catalog/system76/logo.png",
  platformLabel: "Web · Hardware",
  category: "Hardware",
  tags: ["light", "hardware", "linux", "open-source", "workstations", "warm"],
  shortTagsZh: ["桌面网站", "智能硬件", "开源主机", "暖灰工造"],
  shortTagsEn: ["Website", "Hardware", "Linux PCs", "Open Source"],
  goodForZh: ["工作站官网", "开源硬件站", "极客设备店", "开发者商城"],
  goodForEn: ["Workstation Stores", "Open Hardware", "Linux Ecosystems", "Developer Gear"],
  notForZh: ["高端奢侈品", "美妆时尚店", "社交娱乐网"],
  notForEn: ["Luxury Fashion", "Beauty Boutiques", "Social Feeds"],
  summaryZh:
    "以温润 #FFFFFF 与 #F5F5F5 纸感画布及 #574F4A 暖灰棕工程字色打破冰冷极客刻板印象，融合粗衬线版式（Roboto Slab / Fraunces）、Pop!_OS 湖青 #48B9C7、琥珀黄 #FFAD00 与深红促销视觉，呈现美国手工开源 Linux 主机美学。",
  summaryEn:
    "Warm #FFFFFF and #F5F5F5 editorial canvas anchored by #574F4A espresso-taupe typography, slab-serif headings (Roboto Slab / Fraunces), crisp Pop!_OS teal #48B9C7, amber #FFAD00 CTAs, and festive crimson banners celebrating US-built open-source Linux hardware.",
  openFontAlt: "Fraunces + Inter + JetBrains Mono",
  fonts: {
    display: "Roboto Slab",
    body: "Fira Sans",
    mono: "JetBrains Mono",
    tracking: "0.01em",
    serif: true
  },
  radiusScale: ["4px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "warm-open-source-linux-workstation-storefront",
  ctaLabel: "LEARN MORE",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#FAFAFA",
    border: "#DCDAD8",
    ink: "#554742",
    muted: "#6B615C",
    accent: "#48B9C7",
    accentFg: "#0E282B"
  },
  dark: {
    canvas: "#231F1D",
    surface: "#2E2926",
    elevated: "#3A3430",
    border: "#524A45",
    ink: "#F5F5F5",
    muted: "#C4BCB7",
    accent: "#FFAD00",
    accentFg: "#1F1908"
  },
  rules: [
    "Trade harsh pure-black cyber aesthetics for warm espresso-taupe ink (#554742 / #574F4A) over crisp #FFFFFF and #F5F5F5 surfaces to reflect handcrafted Colorado manufacturing.",
    "Pair warm slab-serif display headlines (`Roboto Slab` / `Fraunces` at 32–64px) with crisp humanist body type (`Fira Sans` / `Inter`) across hardware cards and engineering blogs.",
    "Balance dual top hero cards (`#A0252B` crimson vs. `#48B9C7` Pop!_OS teal) with #FFAD00 amber primary `LEARN MORE` buttons and calm teal `SHOP` buttons on the 3-column workstation shelf.",
    "Highlight trust through concrete open-source proof strips (`The System76 Difference`), real engineering blog cards, and a solid #574F4A warm-taupe directory footer."
  ],
  rulesZh: [
    "摒弃冰冷纯黑赛博风，采用 #554742 暖浓缩咖啡灰棕主字色铺陈于 #FFFFFF 与 #F5F5F5 画布，凸显手工匠造质感。",
    "展示标题搭配温厚粗衬线字体（开源平替 Fraunces 32–64px），正文与参数采用利落人文无衬线字体（Inter）。",
    "双列首屏以朱红与湖青色块对比配 #FFAD00 琥珀黄按钮，三列工作站精选货架则切换克制 #48B9C7 湖青 SHOP 按钮。",
    "通过四列工艺差异说明条、技术博客动态与 #574F4A 暖灰棕多列页脚扎实传达开源信赖感。"
  ],
  antiAiRulesEn: [
    "NEVER drown open-source Linux hardware in dark neon Matrix green or glowing terminal purple.",
    "NEVER put unreadable white text over bright #FFAD00 amber or #48B9C7 teal buttons; keep dark ink.",
    "NEVER replace crisp chassis cutouts of Thelio wood-accent desktops with generic isometric server icons.",
    "NEVER discard the warm slab-serif typographic voice for sterile generic SaaS grotesques."
  ],
  antiAiRulesZh: [
    "严禁把开源 Linux 主机包装成俗套黑绿黑客代码雨或紫光赛博风。",
    "严禁在 #FFAD00 琥珀黄与 #48B9C7 湖青亮钮上误用白字，必须保持深色高对比文字。",
    "严禁用泛化服务器等距插画替代 Thelio 木质饰板工作站真实机身抠图。",
    "严禁丢失标志性粗衬线标题气质，滑向千篇一律的无个性 SaaS 模板。"
  ],
  scraped: system76ScrapedData
};
