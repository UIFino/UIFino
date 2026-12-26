import type { CatalogBrandSpec } from "@/core/design-md";
import { lemonSqueezyScrapedData } from "./scraped";

export const lemonSqueezySpec: CatalogBrandSpec = {
  id: "lemon-squeezy",
  slug: "lemonsqueezy.com",
  siteUrl: "https://www.lemonsqueezy.com",
  name: "Lemon Squeezy",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/lemon-squeezy/cover.webp",
  logoSvg: "<svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 13.5C12 13.5 7 11 5.5 7C9.5 6.5 12 9.5 12 13.5Z\" fill=\"#FFC233\"/><path d=\"M12 13.5C12 13.5 17 11 18.5 7C14.5 6.5 12 9.5 12 13.5Z\" fill=\"#FF6B9D\"/><path d=\"M12 13.5C12 17.5 9 19.5 6.5 18.5C7 15 9.5 13.5 12 13.5Z\" fill=\"#5423E7\"/><circle cx=\"12\" cy=\"13.5\" r=\"2.2\" fill=\"#FFC233\"/></svg>",
  platformLabel: "Web · Digital Commerce & MoR",
  category: "Fintech",
  tags: [
    "fintech",
    "electric-purple",
    "amber-yellow",
    "pill-cta",
    "digital-products"
  ],
  shortTagsZh: [
    "电光紫调",
    "柠檬公告",
    "彩虹细线",
    "号序问答"
  ],
  shortTagsEn: [
    "Electric Violet",
    "Lemon Banner",
    "Spectrum Line",
    "Numbered FAQ"
  ],
  goodForZh: [
    "数字商品",
    "独立收款",
    "税务托管",
    "订阅结算"
  ],
  goodForEn: [
    "Digital Goods",
    "Indie SaaS Checkout",
    "Merchant of Record",
    "Creator Billing"
  ],
  notForZh: [
    "极简黑白",
    "传统银行",
    "重工业终端"
  ],
  notForEn: [
    "Monochrome Finance",
    "Legacy Banking",
    "Industrial Ops"
  ],
  summaryZh: "高饱和电光紫首屏舞台（#5423E7 占 61.1%）配明快柠檬黄顶条（#FFC233）、80px 紧字距（-3.2px）Circular 几何无衬线大标题与纯白 40px 胶囊行动钮，下方以彩虹细线无缝过渡到极简编号 FAQ 白底阅读区。",
  summaryEn: "Vivid electric-violet hero stage (#5423E7 at 61.1%) topped by a warm lemon-amber bar (#FFC233), tight 80px Circular geometric headlines (-3.2px tracking), stark white 40px pill CTAs, and a crisp rainbow-divided white FAQ section.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "Circular Pro",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: [
    "8px",
    "12px",
    "24px",
    "40px"
  ],
  defaultRadius: "40px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    64,
    96
  ],
  archetype: "enterprise-fintech",
  ctaLabel: "Explore Managed Payments",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F5FF",
    elevated: "#EFEAFF",
    border: "#E5E2F2",
    ink: "#121217",
    muted: "#5B586E",
    accent: "#5423E7",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121217",
    surface: "#1E1A30",
    elevated: "#2B2447",
    border: "#3B3166",
    ink: "#FFFFFF",
    muted: "#B9B2D9",
    accent: "#FFC233",
    accentFg: "#121217"
  },
  rules: [
    "Pair saturated #5423E7 electric-violet hero blocks with crisp #FFFFFF full-pill 40px buttons and #121217 dark ink.",
    "Use warm lemon-amber #FFC233 strictly for top notification bars and subtle brand emblem accents.",
    "Set Circular Pro (or Plus Jakarta Sans) display headings at 400 regular weight with bold negative tracking (-3.2px on 80px H1, -1.68px on 56px H2).",
    "Separate high-energy violet heroes from clean white FAQ/documentation bands with a thin multi-hue segmented spectrum hairline."
  ],
  rulesZh: [
    "首屏大面积电光紫（#5423E7）上放置纯白 40px 全圆角大胶囊按钮配 #121217 炭黑文字，形成极强视觉聚焦。",
    "柠檬明黄（#FFC233）克制用于顶部公告条与品牌花瓣标识，避免整页刺眼。",
    "主标题采用 400 常规字重但极紧字距（80px H1 配 -3.2px，56px H2 配 -1.68px），兼具亲和圆润与大字冲击力。",
    "用 4px 彩色分段横线将高饱和紫色首屏与清爽白底编号折叠问答区利落切分。"
  ],
  antiAiRulesEn: [
    "NEVER blur #5423E7 into dark-mode neon purple glows—Lemon Squeezy uses flat, confident solid color blocking.",
    "NEVER use heavy 800 bold uppercase headings; keep friendly 400-weight sentence-case geometry.",
    "NEVER remove the high-contrast numbered index (01, 02, 03...) on light FAQ accordion rows.",
    "NEVER strip the top amber announcement banner or rounded white header CTA pill that anchor hierarchy."
  ],
  antiAiRulesZh: [
    "严禁把平涂高饱和电光紫（#5423E7）做成暗黑发光雾气渐变。",
    "严禁改成全大写超粗黑体，保留友好圆润的 400 常规字重与句首大写。",
    "严禁在白底问答列表去掉淡紫等宽序号（01 / 02 / 03）与右侧极简加号。",
    "严禁删掉顶部柠檬黄公告横幅或右上角纯白全圆角起步胶囊按钮。"
  ],
  scraped: lemonSqueezyScrapedData
};
