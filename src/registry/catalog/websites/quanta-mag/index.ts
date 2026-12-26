import type { CatalogBrandSpec } from "@/core/design-md";
import { quantaMagScrapedData } from "./scraped";

export const quantaMagSpec: CatalogBrandSpec = {
  id: "quanta-mag",
  slug: "quantamagazine.org",
  siteUrl: "https://www.quantamagazine.org",
  name: "Quanta Magazine",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/quanta-mag/cover.webp",
  logoUrl: "/catalog/quanta-mag/logo.png",
  platformLabel: "Web · Science & Math Journalism",
  category: "Media",
  tags: ["media", "journalism", "science", "editorial", "orange", "serif"],
  shortTagsZh: ["科学期刊", "量子橘标", "锋锐直角", "衬线大标"],
  shortTagsEn: ["Science Mag", "Quanta Orange", "Sharp Grid", "Editorial"],
  goodForZh: ["深度杂志网", "科研科普刊", "思想评论站", "专题出版页"],
  goodForEn: ["Digital Magazines", "Science Press", "Essay Journals", "Research Hubs"],
  notForZh: ["圆润社交网", "中后台系统", "萌趣消费页"],
  notForEn: ["Soft Social", "SaaS Consoles", "Playful Shops"],
  summaryZh:
    "国际顶级科学与数学科普期刊典范：以零圆角锋锐印刷网格、纯净 #FFFFFF 报道纸面与 #1A1A1A 炭黑视频放映厅构筑强戏剧张力，醒目的量子橘（#FF8600）仅作 1px 栏目分割线与高对比品牌徽记，搭配 Playfair Display 高对比衬线大标尽显严肃新闻权威。",
  summaryEn:
    "Flagship science-journalism magazine combining zero-radius print grids, crisp #FFFFFF reading pages, and a dramatic #1A1A1A video cinema band, punctuated with surgical #FF8600 orange rules and sharp high-contrast Playfair Display headlines.",
  openFontAlt: "Playfair Display + DM Sans + JetBrains Mono",
  fonts: {
    display: "Noe Display",
    body: "Pangram",
    mono: "JetBrains Mono",
    tracking: "0em",
    serif: true
  },
  radiusScale: ["0px", "2px", "4px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "sharp-orange-ruled-science-journal",
  ctaLabel: "Subscribe",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F9",
    elevated: "#E8E9FE",
    border: "#D5D6DC",
    ink: "#1A1A1A",
    muted: "#595959",
    accent: "#FF8600",
    accentFg: "#1A1A1A"
  },
  dark: {
    canvas: "#121212",
    surface: "#1A1A1A",
    elevated: "#262626",
    border: "#3D3D3D",
    ink: "#F5F5F5",
    muted: "#A6A6A6",
    accent: "#FF8600",
    accentFg: "#1A1A1A"
  },
  rules: [
    "Enforce crisp 0px editorial corners across imagery, video frames, and newsletter forms to echo authoritative print journalism.",
    "Use #FF8600 Quanta orange surgically for 1px kicker rules, category tags, and solid buttons paired exclusively with #1A1A1A ink (7.2:1 AAA).",
    "Contrast dramatic high-contrast serif headlines (Playfair Display fallback for Noe Display) with disciplined DM Sans kickers and metadata.",
    "Break long #FFFFFF article runs with a full-bleed #1A1A1A charcoal cinema band so multimedia features feel event-worthy."
  ],
  rulesZh: [
    "全站配图、视频框与订阅表单严守 0px 锐利直角，传承严肃纸媒杂志的建筑级网格秩序。",
    "量子橘（#FF8600）精准用于 1px 栏目分割线、角标与主按钮，且按钮文字必须使用高对比炭黑 #1A1A1A（7.2:1 AAA）。",
    "用高对比度优雅衬线大标（Playfair Display 平替 Noe Display）对话干练 DM Sans 栏目导语与元信息。",
    "在长篇纯白报道之间切入全幅 #1A1A1A 炭黑精选视频区，营造杂志跨页般的高潮与节奏转换。"
  ],
  antiAiRulesEn: [
    "NEVER place white text over #FF8600 orange buttons; always pair orange fills with #1A1A1A ink.",
    "NEVER round editorial thumbnails or cards into bubbly 16px+ consumer SaaS boxes.",
    "NEVER substitute generic blue stock tech photos for bespoke scientific illustration.",
    "NEVER sprinkle drop shadows onto flat hairline-ruled magazine columns."
  ],
  antiAiRulesZh: [
    "严禁在 #FF8600 量子橘按钮上使用白字，必须配深炭黑 #1A1A1A 文字确保高可读。",
    "严禁将严肃期刊文章配图圆角化成 16px 以上的消费级气泡卡片。",
    "严禁用千篇一律的蓝色科技素材图替代富有想象力的定制科学插画。",
    "严禁给平面细线分栏的杂志排版叠加多余阴影。"
  ],
  scraped: quantaMagScrapedData
};
