import type { CatalogBrandSpec } from "@/core/design-md";
import { pangramPangramScrapedData } from "./scraped";

export const pangramPangramSpec: CatalogBrandSpec = {
  id: "pangram-pangram",
  slug: "pangrampangram.com",
  siteUrl: "https://pangrampangram.com",
  name: "Pangram Pangram",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/pangram-pangram/cover.jpg",
  logoSvg: "<svg width=\"1000\" height=\"1000\" viewBox=\"0 0 1000 1000\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"> <rect width=\"1000\" height=\"1000\" rx=\"100\" fill=\"#EDEDED\"/> <path d=\"M275.988 286H370.788L533.988 715H433.188L402.588 620.2H243.588L212.988 715H113.987L275.988 286ZM380.388 548.2L323.988 371.2H322.788L266.388 548.2H380.388ZM668.758 724C638.358 724 614.158 716 596.158 700C578.558 683.6 569.758 662 569.758 635.2C569.758 614 574.758 596.8 584.758 583.6C595.158 570 609.158 559.4 626.758 551.8C644.358 544.2 665.958 537.8 691.558 532.6C694.758 531.8 699.358 531 705.358 530.2C720.558 527 732.358 524 740.758 521.2C749.158 518.4 756.158 514.6 761.758 509.8C767.758 504.6 770.758 497.8 770.758 489.4C770.758 479 766.958 471 759.358 465.4C751.758 459.4 739.758 456.4 723.358 456.4C709.758 456.4 698.558 458.2 689.758 461.8C680.958 465 674.358 470.4 669.958 478C665.958 485.2 663.358 494.6 662.158 506.2H582.958C584.558 474.2 597.158 448.2 620.758 428.2C644.758 408.2 680.158 398.2 726.958 398.2C766.958 398.2 797.558 407.6 818.758 426.4C839.958 444.8 850.558 475.2 850.558 517.6V644.8C850.558 654.4 851.358 661.4 852.958 665.8C854.958 669.8 858.358 671.8 863.158 671.8C865.958 671.4 868.558 671.2 870.958 671.2V713.2C854.558 716.4 839.758 718 826.558 718C809.358 718 796.558 714.6 788.158 707.8C779.758 701 774.558 690.2 772.558 675.4H771.358C760.158 690.6 745.758 702.6 728.158 711.4C710.558 719.8 690.758 724 668.758 724ZM698.758 665.2C713.158 665.2 725.758 662.2 736.558 656.2C747.758 649.8 756.158 641.2 761.758 630.4C767.758 619.2 770.758 606.6 770.758 592.6V560.2C765.558 563 757.958 565.8 747.958 568.6C737.958 571.4 726.358 574.4 713.158 577.6C698.758 580.4 687.358 584.2 678.958 589C670.558 593.4 664.358 598.8 660.358 605.2C656.358 611.2 654.358 618.6 654.358 627.4C654.358 639.8 657.958 649.2 665.158 655.6C672.758 662 683.958 665.2 698.758 665.2Z\" fill=\"black\"/> </svg>",
  platformLabel: "Web · Type Foundry",
  category: "Design",
  tags: ["type foundry", "font sampler", "specimen", "variable type", "type design", "editorial"],
  shortTagsZh: ["字体铸造", "大字海报", "在线试字", "字形网格"],
  shortTagsEn: ["Type foundry", "Type posters", "Live specimens", "Glyph grid"],
  goodForZh: ["字体商店", "样张目录", "创作工具"],
  goodForEn: ["Font shops", "Specimen libraries", "Creative tools"],
  notForZh: ["监控后台", "财务表单", "长文阅读"],
  notForEn: ["Monitoring consoles", "Finance forms", "Long-form reading"],
  summaryZh: "卖的是字体，首屏就让字自己演示：同一套控件前面，Stylo 用圆厚的字面，Altera 换成锐利的衬线。点进 Neue Montreal，能从整套字重一路试到单个字形。官网为浅底，深色是图鉴适配。 出处与使用范围：https://uifino.com/catalog/pangram-pangram/ATTRIBUTION.txt",
  summaryEn: "The type is the demonstration: Stylo and Altera set their own names, while the surrounding controls stay put. The Neue Montreal specimen moves from its style list to an editable sampler, variable tester and glyph table. The dark palette is a catalog adaptation. Sources and usage notes: https://uifino.com/catalog/pangram-pangram/ATTRIBUTION.txt",
  openFontAlt: "DM Sans + IBM Plex Mono",
  fonts: {display: "Stylo Black", body: "Neue Montreal", mono: "monospace", tracking: "normal", serif: false},
  radiusScale: ["0px", "20px", "999px"],
  defaultRadius: "20px",
  spacingScale: [4, 8, 12, 16, 24, 32],
  archetype: "specimen-led-type-foundry",
  ctaLabel: "Explore font",
  light: {canvas: "#FAFAFA", surface: "#EDEDED", elevated: "#FFFFFF", border: "#CCCCCC", ink: "#000000", muted: "#666666", accent: "#FF2F00", accentFg: "#000000"},
  dark: {canvas: "#151515", surface: "#212121", elevated: "#2C2C2C", border: "#4A4A4A", ink: "#FAFAFA", muted: "#B8B8B8", accent: "#FF5430", accentFg: "#111111"},
  rules: [
    "Keep the specimen banner inside the same wrapper as the navigation: at 1440px it is 1260px wide; at 390px it is about 359px wide.",
    "Set the Stylo headline in its own black cut, about 121px on desktop and 53px on mobile. Altera uses a different face rather than a different colour of the same heading.",
    "Keep the featured posters horizontal on desktop (1260 × 519px) and nearly square on mobile (359 × 359px), with 20px corners and the action row inside the artwork.",
    "Featured desktop cards on the home page show the face name, a sentence and a large letter pair in four columns; the single-column mobile cards keep the face name and letter pair without the sentence.",
    "Reserve #FF2F00 for the New badge, the active catalogue mode and navigation hover. The navigation changes from black to orange-red over 100ms."
  ],
  rulesZh: [
    "导航和海报沿同一条边线：1440px 桌面上内容宽 1260px，390px 手机上约 359px。",
    "Stylo 标题用它自己的黑体字款，桌面约 121px、手机 53px。Altera 换自己的字面，不是给同一个标题换颜色。",
    "主海报在桌面横铺至 1260 × 519px，在手机变成约 359 × 359px 的方幅；保留 20px 圆角，按钮组仍放在作品内部。",
    "首页推荐区在桌面分四列，卡上同时放名字、短句与放大的字形对照；手机改为单列，只留字族名、元数据和大字形，不硬塞整段样文。",
    "用 #FF2F00 点出新品、选中的目录视图和导航悬停；导航文字在 100ms 内由黑色变为橙红。"
  ],
  antiAiRulesEn: [
    "Do not use the foundry’s navigation font for every poster: it would erase the differences between the products.",
    "Do not invent illustrations for the catalogue cards. The sentence and large glyph pair are the product preview.",
    "Do not tint every panel orange-red; the canvas is #FAFAFA, and photographs, lettering and specimen artwork own their colours.",
    "Do not flatten the font detail to a buy button. Keep the style list, type sampler, variable tester and glyph set before licensing."
  ],
  antiAiRulesZh: [
    "不要用导航字体代排全部海报，那会抹掉产品之间最重要的字形差异。",
    "不要给目录卡编配插画；短句与放大的字形本来就是产品预览。",
    "不要把整页都刷成橙红；画布是 #FAFAFA，各幅海报和应用案例保留自己的颜色。",
    "不要把字体详情压成购买按钮；授权入口以前先保留字款清单、试排、可变字重和字符集。"
  ],
  scraped: pangramPangramScrapedData
};
