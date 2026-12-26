import type { CatalogBrandSpec } from "@/core/design-md";
import { pangramPangramScrapedData } from "./scraped";

export const pangramPangramSpec: CatalogBrandSpec = {
  id: "pangram-pangram",
  slug: "pangrampangram.com",
  siteUrl: "https://pangrampangram.com",
  name: "Pangram Pangram",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/pangram-pangram/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" fill="none"><rect width="1000" height="1000" rx="100" fill="#EDEDED"/><path d="M275.988 286H370.788L533.988 715H433.188L402.588 620.2H243.588L212.988 715H113.987L275.988 286ZM380.388 548.2L323.988 371.2H322.788L266.388 548.2H380.388ZM668.758 724C638.358 724 614.158 716 596.158 700C578.558 683.6 569.758 662 569.758 635.2C569.758 614 574.758 596.8 584.758 583.6C595.158 570 609.158 559.4 626.758 551.8C644.358 544.2 665.958 537.8 691.558 532.6C694.758 531.8 699.358 531 705.358 530.2C720.558 527 732.358 524 740.758 521.2C749.158 518.4 756.158 514.6 761.758 509.8C767.758 504.6 770.758 497.8 770.758 489.4C770.758 479 766.958 471 759.358 465.4C751.758 459.4 739.758 456.4 723.358 456.4C709.758 456.4 698.558 458.2 689.758 461.8C680.958 465 674.358 470.4 669.958 478C665.958 485.2 663.358 494.6 662.158 506.2H582.958C584.558 474.2 597.158 448.2 620.758 428.2C644.758 408.2 680.158 398.2 726.958 398.2C766.958 398.2 797.558 407.6 818.758 426.4C839.958 444.8 850.558 475.2 850.558 517.6V644.8C850.558 654.4 851.358 661.4 852.958 665.8C854.958 669.8 858.358 671.8 863.158 671.8C865.958 671.4 868.558 671.2 870.958 671.2V713.2C854.558 716.4 839.758 718 826.558 718C809.358 718 796.558 714.6 788.158 707.8C779.758 701 774.558 690.2 772.558 675.4H771.358C760.158 690.6 745.758 702.6 728.158 711.4C710.558 719.8 690.758 724 668.758 724ZM698.758 665.2C713.158 665.2 725.758 662.2 736.558 656.2C747.758 649.8 756.158 641.2 761.758 630.4C767.758 619.2 770.758 606.6 770.758 592.6V560.2C765.558 563 757.958 565.8 747.958 568.6C737.958 571.4 726.358 574.4 713.158 577.6C698.758 580.4 687.358 584.2 678.958 589C670.558 593.4 664.358 598.8 660.358 605.2C656.358 611.2 654.358 618.6 654.358 627.4C654.358 639.8 657.958 649.2 665.158 655.6C672.758 662 683.958 665.2 698.758 665.2Z" fill="#000000"/></svg>',
  platformLabel: "Web · Type Foundry",
  category: "Design",
  tags: ["design", "type-foundry", "typography", "editorial", "specimen"],
  shortTagsZh: ["桌面网站", "设计创意", "字体标本风", "杂志排印流"],
  shortTagsEn: ["Website", "Design", "Type Foundry", "Specimen Grid"],
  goodForZh: ["字体工作室", "创意作品集", "设计电商站", "出版画册页"],
  goodForEn: ["Type Foundries", "Portfolios", "Design Shops", "Editorial Sites"],
  notForZh: ["金融对账后台", "运维监控台", "政务表单网"],
  notForEn: ["Ledger Admin", "Ops Consoles", "Gov Forms"],
  summaryZh:
    "国际知名独立字体厂 Pangram Pangram 的杂志级样张官网：以温润纸白（#FAFAFA）与浅灰（#EDEDED）铺陈四列 Aa 字体橱窗，首屏叠放三幅满幅新字体海报，仅用克制朱红（#FF2F00）与纯黑对比收束。",
  summaryEn:
    "Contemporary foundry Pangram Pangram pairs warm #FAFAFA and #EDEDED neutral shelves with stacked full-bleed release posters (Stylo, Altera, Facet), a clean 4-column Aa specimen grid, and crisp #FF2F00 vermilion highlights.",
  openFontAlt: "DM Sans + Newsreader + JetBrains Mono",
  fonts: {
    display: "Neue Montreal",
    body: "Neue Montreal",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "16px", "20px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-type-specimen-foundry",
  ctaLabel: "Explore font",
  light: {
    canvas: "#FAFAFA",
    surface: "#EDEDED",
    elevated: "#FFFFFF",
    border: "#D4D4D4",
    ink: "#000000",
    muted: "#525252",
    accent: "#C82300",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#171717",
    elevated: "#242424",
    border: "#363636",
    ink: "#FAFAFA",
    muted: "#A3A3A3",
    accent: "#FF5630",
    accentFg: "#0A0A0A"
  },
  rules: [
    "Keep the specimen shelf neutral (#FAFAFA canvas, #EDEDED surfaces, pure #000000 ink) so individual typeface posters supply all emotional color.",
    "Stack full-bleed release posters back-to-back with giant centered display names (120px+) and compact pill explore buttons.",
    "Organize the font catalog as a disciplined 4-column Aa specimen matrix with consistent uppercase metadata labels and zero drop shadows.",
    "Reserve vermilion red (#FF2F00 / #C82300) for micro accents, badges, and editorial callouts rather than broad section fills."
  ],
  rulesZh: [
    "字体橱窗严格保持纸白（#FAFAFA）与浅灰（#EDEDED）中性底色，让每款字体的主视觉海报独立承载情绪色彩。",
    "首屏连续叠放满幅新字海报，居中 120px+ 巨大字体名搭配轻巧胶囊探索按钮。",
    "字体目录采用严谨四列 Aa 样张矩阵，统一元数据字阶且全程零多余投影。",
    "朱红色（#FF2F00 / #C82300）仅克制点缀于角标与编辑强调处，避免大面积铺色喧宾夺主。"
  ],
  antiAiRulesEn: [
    "NEVER smother crisp Aa specimen cards in blurred SaaS shadows or glowing neon borders.",
    "NEVER shrink release hero posters into cramped split-column marketing templates.",
    "NEVER replace disciplined monochrome #000000/#FAFAFA typography with muddy low-contrast greys.",
    "NEVER mix decorative stock icons into a typographic showcase where letterforms are the hero."
  ],
  antiAiRulesZh: [
    "严禁给清爽 Aa 字体样张卡套上厚重投影或发光霓虹描边。",
    "严禁把满幅新字海报缩水成千篇一律的左右分栏 SaaS 首屏。",
    "严禁用发灰低对比文字替代利落的纯黑/纸白字厂排版。",
    "严禁在字形即主角的页面里堆砌无关装饰插画图标。"
  ],
  scraped: pangramPangramScrapedData
};
