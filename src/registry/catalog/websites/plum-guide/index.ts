import type { CatalogBrandSpec } from "@/core/design-md";
import { plumGuideScrapedData } from "./scraped";

export const plumGuideSpec: CatalogBrandSpec = {
  id: "plum-guide",
  slug: "plumguide.com",
  siteUrl: "https://www.plumguide.com",
  name: "Plum Guide",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/plum-guide/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="16" height="16" fill="#FDBB30" rx="8"/><path fill="#0A0B09" fill-rule="evenodd" d="M13.477 10.16a.28.28 0 0 1-.23-.13.63.63 0 0 1-.087-.353V7.844a.5.5 0 0 1 .088-.308q.084-.122.216-.122h.033v-.23h-3.126v.23s.136.011.253.016c.393.016 1.205.028 1.437.142.146.072.224.226.224.4V9.83c0 .29-.126.527-.373.702q-.38.27-1.007.27c-.641 0-1.134-.25-1.465-.74-.333-.493-.502-1.227-.502-2.181 0-.935.163-1.657.484-2.146.319-.484.787-.73 1.39-.73q.608 0 1.105.375c.331.249.596.603.789 1.054l.008.02.19.01.245-1.075-.02-.013a5 5 0 0 0-1.057-.532 3.1 3.1 0 0 0-2.145.028q-.538.205-.93.582c-.339.328-.6.713-.775 1.143s-.263.9-.263 1.4c0 .405.06.794.178 1.155.119.363.289.678.505.937.285.347.605.607.95.773.343.165.738.25 1.172.25.411 0 .847-.065 1.295-.193a8 8 0 0 0 1.436-.585l.02-.01-.007-.162zM6.51 6.513c0 .503-.163.884-.487 1.132-.326.25-.828.376-1.494.376q-.21 0-.383-.015a3 3 0 0 1-.302-.039V5.591q0-.37.188-.486.198-.121.74-.122c.557 0 .99.135 1.29.399.297.263.448.644.448 1.13m.182-1.354c-.521-.327-1.254-.492-2.18-.492-.076 0-.195.002-.372.008-.164.006-.35.015-.55.026l-1.104.06v.238L2.52 5q.193.007.276.165.089.168.089.583v4.436c0 .264-.03.457-.09.57a.29.29 0 0 1-.274.166l-.035.001v.238h1.757v-.238h-.035q-.194-.004-.275-.162-.09-.168-.09-.575V8.283q.211.03.425.048.234.02.47.02c.871 0 1.554-.159 2.027-.472.479-.315.721-.77.721-1.349 0-.58-.267-1.04-.794-1.371" clip-rule="evenodd"/></svg>',
  platformLabel: "Web · Consumer & Travel",
  category: "Consumer & Travel",
  tags: ["light", "travel", "luxury-stays", "editorial-serif", "alabaster", "gold"],
  shortTagsZh: ["桌面网站", "生活出行", "奢华民宿", "杂志画报"],
  shortTagsEn: ["Website", "Travel", "Luxury Stays", "Editorial Serif"],
  goodForZh: ["精品旅宿网", "酒店预订页", "建筑画报站", "高端出行端"],
  goodForEn: ["Boutique Stays", "Luxury Hotels", "Architecture Guides", "Curated Travel"],
  notForZh: ["高频行情盘", "极客控制台", "促销拼团网"],
  notForEn: ["Trading Desks", "Developer Consoles", "Discount Aggregators"],
  summaryZh:
    "以温润雪花石米白（#F9F6F2）铺陈 70% 以上画布，穿插暖杏色（#FFD8BC）合作品牌带与全幅豪宅建筑实拍引语，配 Domaine Display Narrow 修长斜体混排衬线与克制万寿菊金（#FDBB30）检索主钮，树立杂志级精品旅宿标杆。",
  summaryEn:
    "Warm alabaster canvas (#F9F6F2 at 70%+) punctuated by soft apricot (#FFD8BC) promo strips and full-bleed architectural press quotes, pairing narrow Domaine Display serif italics with sharp marigold gold (#FDBB30) search actions.",
  openFontAlt: "Playfair Display + DM Sans + IBM Plex Mono",
  fonts: {
    display: "DomaineDisplayNarrow",
    body: "HalyardDisplay",
    mono: "IBM Plex Mono",
    tracking: "0.007em",
    serif: true
  },
  radiusScale: ["0px", "2px", "8px", "32px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "alabaster-magazine-luxury-villa-curation",
  ctaLabel: "Search",
  light: {
    canvas: "#F9F6F2",
    surface: "#FFFFFF",
    elevated: "#F0EAE2",
    border: "#E5DDD3",
    ink: "#1D1D1D",
    muted: "#5E5B57",
    accent: "#FDBB30",
    accentFg: "#1D1D1D"
  },
  dark: {
    canvas: "#141311",
    surface: "#1E1C19",
    elevated: "#292622",
    border: "#3D3831",
    ink: "#F9F6F2",
    muted: "#B5AEA5",
    accent: "#FDBB30",
    accentFg: "#141311"
  },
  rules: [
    "Anchor editorial grids on warm #F9F6F2 alabaster stone rather than sterile pure white, alternating with full-bleed sunlit villa photography and soft #FFD8BC apricot interludes.",
    "Set hero and chapter titles in tall, narrow editorial serif (DomaineDisplayNarrow / Playfair Display 400 weight, 64px–72px) mixing italic emphasis words ('average', 'hard work') for print-magazine cadence.",
    "Keep architectural photography sharp-cornered (0px radius, zero drop shadow) with tracked uppercase labels and understated underlined text links underneath.",
    "Reserve signature marigold gold (#FDBB30 with #1D1D1D charcoal ink) strictly for the hero Search trigger and brand monogram badge."
  ],
  rulesZh: [
    "以温润雪花石米白 #F9F6F2 替代刺眼纯白铺底，穿插满出血自然光建筑摄影与暖杏 #FFD8BC 合作横幅形成杂志翻页节奏。",
    "主标采用修长优雅的窄体衬线（开源平替 Playfair Display 400 字重，64px～72px），善用局部斜体词（average、hard work）制造纸媒叙事张力。",
    "所有豪宅与目的地实拍卡保持 0px 利落直角与零阴影，下方仅保留大写眉标与纤细下划线文字链接。",
    "将标志性万寿菊金（#FDBB30 配 #1D1D1D 深炭字）严格克制于首屏搜索主钮与圆形 PG 品牌章，杜绝大面积刺眼铺底。"
  ],
  antiAiRulesEn: [
    "NEVER round luxury editorial villa photographs into bubbly 24px cards or float flashy red discount tags over architecture.",
    "NEVER swap the delicate 400-weight italic-mixed serif display titles for heavy geometric sans-serif headings.",
    "NEVER clutter full-bleed press quote bands (Harper's Bazaar / NYT) with opaque dark cards, star widgets, or CTA buttons.",
    "NEVER wash entire navigation bars or page backgrounds in saturated #FDBB30 gold; keep gold surgical and high-contrast."
  ],
  antiAiRulesZh: [
    "严禁给高奢建筑摄影卡片套用 24px 臃肿大圆角，或叠印红色促销折扣角标。",
    "严禁将纤秀的 400 字重斜体混排衬线标题替换为笨重粗黑无衬线大字。",
    "严禁在满屏媒评引语区叠加半透明弹窗卡片、星级挂件或多余转化按钮。",
    "严禁将万寿菊金 #FDBB30 大面积铺满顶栏或整屏背景，保持克制点睛与高对比度。"
  ],
  scraped: plumGuideScrapedData
};
