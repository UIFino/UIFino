import type { CatalogBrandSpec } from "@/core/design-md";
import { unfoldCoScrapedData } from "./scraped";

export const unfoldCoSpec: CatalogBrandSpec = {
  id: "unfold-co",
  slug: "unfold.co",
  siteUrl: "https://unfold.co",
  name: "Unfold",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/unfold-co/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 750 158" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M224.717 45.2051C224.717 107.103 174.413 157.28 112.359 157.28C50.3042 157.28 0 107.103 0 45.2051H224.717Z" fill="currentColor"></path><path d="M347.952 121.592H373.599V45.0051H347.952V93.325C343.362 98.3782 338.77 100.905 333.863 100.905C325.155 100.905 319.773 95.3786 319.773 84.7978V45.0051H294.127V88.746C294.127 99.6422 297.134 108.169 303.151 114.487C309.167 120.802 317.082 123.961 326.897 123.961C334.497 123.961 341.463 121.433 347.952 116.539V121.592Z" fill="currentColor"></path><path d="M467.219 77.8511C467.219 67.1126 464.213 58.5854 458.196 52.2682C452.18 45.7934 444.265 42.636 434.608 42.636C427.008 42.636 420.044 45.1627 413.553 50.0569V45.005H387.748V121.592H413.553V73.4285C417.985 68.3753 422.576 65.8499 427.485 65.8499C436.348 65.8499 441.572 71.3762 441.572 81.9557V121.592H467.219V77.8511Z" fill="currentColor"></path><path d="M532.711 45.0049V66.9548H505.641V121.592H479.994V35.8444C479.994 24.9496 483.16 16.2647 489.335 9.78985C495.667 3.31627 503.742 0 513.716 0C520.047 0 526.854 0.947322 534.136 2.84197L530.652 24.1599C526.063 23.2126 522.263 22.7396 518.938 22.7396C510.865 22.7396 505.641 27.6339 505.641 35.2137V45.0049H532.711Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M618.908 83.2191C618.908 71.6923 614.951 62.0588 607.192 54.6379C599.435 47.0568 589.462 43.2675 577.431 43.2675C565.241 43.2675 555.267 47.0568 547.352 54.6379C539.594 62.0588 535.637 71.6923 535.637 83.2191C535.637 94.9049 539.594 104.695 547.352 112.434C555.267 120.171 565.241 123.96 577.431 123.96C589.462 123.96 599.435 120.171 607.192 112.434C614.951 104.695 618.908 94.9049 618.908 83.2191ZM594.687 83.3768C594.687 73.2716 587.563 65.3751 577.431 65.3751C567.14 65.3751 560.016 73.2716 560.016 83.3768C560.016 93.9576 567.14 101.853 577.431 101.853C587.563 101.853 594.687 93.9576 594.687 83.3768Z" fill="currentColor"></path><path d="M655.046 121.592H629.243V9.47489H655.046V121.592Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M749.999 121.592H724.353V117.644C718.178 121.592 711.213 123.486 703.298 123.486C692.849 123.486 683.826 119.697 676.385 111.96C668.945 104.221 665.145 94.7463 665.145 83.3772C665.145 72.1657 668.945 62.6899 676.385 55.1113C683.826 47.3738 692.849 43.5845 703.298 43.5845C711.213 43.5845 718.178 45.4792 724.353 49.4261V9.47451H749.999V121.592ZM708.522 102.484C698.232 102.484 690.317 94.1156 690.317 83.3772C690.317 78.1663 692.057 73.5861 695.54 69.9544C699.024 66.3215 703.298 64.4269 708.522 64.4269C733.695 64.4269 732.755 102.484 708.522 102.484Z" fill="currentColor"></path></svg>',
  platformLabel: "Web · Brand & Product Design Studio",
  category: "Design",
  tags: ["design", "agency", "monochrome", "dark", "editorial", "sharp"],
  shortTagsZh: ["设计事务所", "建筑炭黑底", "零圆角秩序", "纤细巨标"],
  shortTagsEn: ["Design Firm", "Charcoal Ink", "0px Gallery", "Ultra Light"],
  goodForZh: ["品牌工作室", "作品集官网", "创意机构页", "艺术策展站"],
  goodForEn: ["Brand Studios", "Agency Sites", "Portfolios", "Art Exhibits"],
  notForZh: ["儿童教育页", "高频表格台", "促销电商网"],
  notForEn: ["Kids EdTech", "Data Tables", "Flash Shops"],
  summaryZh:
    "当代建筑级品牌设计事务所典范：零彩色铬件的单色炭黑（#1A1A1A）与浅石白（#F0F0F0）画廊交替铺陈，138px 超细 FK Grotesk 巨标与 0px 锐利直角容器彻底清空界面噪音，让精选客户案例摄影散发画册级高级感。",
  summaryEn:
    "Architectural brand-studio benchmark alternating zero-chrome #1A1A1A charcoal and #F0F0F0 stone galleries, using ultra-light 138px grotesque typography and razor-sharp 0px frames so client craft takes total visual command.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "FK Grotesk",
    body: "FK Grotesk",
    mono: "JetBrains Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["0px", "2px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "architectural-monochrome-design-gallery",
  ctaLabel: "View Project",
  light: {
    canvas: "#F0F0F0",
    surface: "#FFFFFF",
    elevated: "#E4E4E4",
    border: "#CCCCCC",
    ink: "#1A1A1A",
    muted: "#575757",
    accent: "#1A1A1A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1A1A1A",
    surface: "#242424",
    elevated: "#2E2E2E",
    border: "#444444",
    ink: "#E6E6E6",
    muted: "#A3A3A3",
    accent: "#F0F0F0",
    accentFg: "#1A1A1A"
  },
  rules: [
    "Alternate stark #1A1A1A charcoal bands with gallery-stone #F0F0F0 sections while keeping UI chrome strictly monochrome.",
    "Maintain razor-sharp 0px corners on buttons, media containers, and capability dividers to project architectural restraint.",
    "Contrast oversized ultra-light display headings (-0.04em tracking, 0.82–0.90 line-height) with crisp small body notes.",
    "Let full-color client case studies carry 100% of the chromatic weight inside the monochrome gallery frame."
  ],
  rulesZh: [
    "以建筑炭黑（#1A1A1A）与浅石白（#F0F0F0）交替铺陈，全站控件保持纯粹单色零杂色。",
    "按钮、图片容器与能力分割线严守 0px 锐利直角，营造画册级建筑秩序。",
    "用负字距（-0.04em）超细巨型标题搭配紧凑小号说明，拉满艺术空间张力。",
    "让全彩客户品牌案例承担全部色彩重量，拒绝框架 UI 抢戏。"
  ],
  antiAiRulesEn: [
    "NEVER inject bright electric purple or teal SaaS accent buttons into this monochrome gallery.",
    "NEVER round portfolio frames into soft 16px consumer cards.",
    "NEVER add heavy drop shadows to flat stone-and-charcoal sections.",
    "NEVER replace airy ultra-light display hierarchy with chunky bold marketing slogans."
  ],
  antiAiRulesZh: [
    "严禁在纯粹黑白画廊中塞入刺眼的紫青 SaaS 强调色按钮。",
    "严禁把 0px 直角作品框圆角化成 16px 消费级卡片。",
    "严禁给平面炭黑与石白区块叠加厚重阴影。",
    "严禁把优雅纤细巨型标题改成臃肿粗黑口号。"
  ],
  scraped: unfoldCoScrapedData
};
