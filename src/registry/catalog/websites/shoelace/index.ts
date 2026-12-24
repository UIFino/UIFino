import type { CatalogBrandSpec } from "@/core/design-md";
import { shoelaceScrapedData } from "./scraped";
export const shoelaceSpec: CatalogBrandSpec = {
  id: "shoelace",
  slug: "shoelace.style",
  siteUrl: "https://shoelace.style/components/split-panel",
  name: "Shoelace · Layout components",
  kind: "website",
  defaultTheme: "light",
  category: "Design",
  platformLabel: "Web · Interactive component reference",
  coverImg: "/catalog/shoelace/cover.jpg",
  logoUrl: "/catalog/shoelace/mark.svg",
  tags: ["Resizable layout", "Tree navigation", "Web components", "Example reference"],
  shortTagsZh: ["布局分割", "树形导航", "真实演示", "组件文档"],
  shortTagsEn: ["Split layout", "Tree navigation", "Live demos", "Component docs"],
  goodForZh: ["分屏工作台", "文件树导航", "组件使用教程"],
  goodForEn: ["Split workspaces", "File tree navigation", "Component tutorials"],
  notForZh: ["营销落地页", "手机图库", "真实文件操作"],
  notForEn: ["Marketing pages", "Mobile galleries", "Real file operations"],
  summaryZh:
    "Shoelace 2.20.1 已停止开发的官方开放文档，两页真实分割面板与树组件示例（13/6）。原生键盘分隔线50%→51%→50%，树节点真实展开。390px手机所有示例完整，宽API表与单行代码采用原站独立横滚；长图呈左端初态，实测最大表横滚1172px/755px到末列可读再复位。迁移广告通过原生“No, thanks”关闭。MIT原文档与标识归属：https://uifino.com/catalog/shoelace/ATTRIBUTION.txt",
  summaryEn:
    "Archived Shoelace 2.20.1 official open component reference, with 13 split-panel and six tree examples. Native keyboard divider moved 50%→51%→50%; the real tree node was expanded. Demos fit a 390px phone. Wide API tables and long code use actual internal horizontal scrolling; static captures show their left initial position. Native tests reached the right end at 1172px and 755px and returned to zero. Migration dialog dismissed with its native No, thanks button. MIT documentation and mark attribution: https://uifino.com/catalog/shoelace/ATTRIBUTION.txt",
  fonts: {
    display: "system sans-serif",
    body: "system sans-serif",
    mono: "monospace",
    tracking: "normal",
    serif: false
  },
  openFontAlt: "Inter + IBM Plex Mono",
  radiusScale: ["0px", "3px", "8px", "9999px"],
  defaultRadius: "3px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "interactive-component-docs-with-contained-examples",
  ctaLabel: "Source",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9F9F9",
    elevated: "#F4F4F5",
    border: "#E4E4E7",
    ink: "#18181B",
    muted: "#71717A",
    accent: "#0369A1",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#18181B",
    surface: "#27272A",
    elevated: "#3F3F46",
    border: "#52525B",
    ink: "#FAFAFA",
    muted: "#D4D4D8",
    accent: "#38BDF8",
    accentFg: "#10212C"
  },
  rulesZh: [
    "1440px桌面保持320px左导航、760px正文与260px章导航；390px手机正文358px、菜单加顶层工具，目录自然水平滚动。",
    "正文16px/28.8px常规系统字，主标题40px/72px中等500、二级30px、三级26px；导航链接#18181B悬停至#0369A1。",
    "演示外壳3px圆角、细#E4E4E7边线，底部42px源码/HTML/React操作带，而非营销卡片；手机演示实测356px且无自身横溢。",
    "API宽表和长代码在原生独立滚动容器中，静态长图呈左端初态，宽358px的最大表实测横滚1172px/755px至末列再复位。"
  ],
  rules: [
    "At 1440px retain the 320px rail, 760px article and 260px contents rail. At 390px the article is 358px with menu, utility controls and native scrolling contents.",
    "Use 16px/28.8px system body text, medium-weight 40px/72px titles, 30px sections and 26px subheads. Rail links move from #18181B to #0369A1 on hover.",
    "Example shell has 3px radius, fine #E4E4E7 divider and 42px source/HTML/React controls; not a promotional card. All mobile demos measure 356px with no internal overflow.",
    "Wide API tables and long code have original local scroll areas. Captures show left initial position; the widest 358px table containers were actually scrolled 1172px and 755px to the final column and restored."
  ],
  antiAiRulesZh: [
    "不把浅白细线文档做成深色渐变的产品海报，保留导航、正文、章节索引。",
    "不伪造可交互预览或文件数据：原生分隔器与树节点操作明确，示例文件夹不是私人文件。",
    "不把宽API表或代码强行缩到手机，也不假称静态初态展示所有后续列；原生局部滚动与整页无横溢是不同要求。",
    "这是已sunset的Shoelace 2.20.1，不宣称仍活跃维护或等同商业Web Awesome；原生迁移提示仅普通关闭，不屏蔽内容。"
  ],
  antiAiRulesEn: [
    "Do not replace the white, fine-line documentation with a gradient product hero; preserve rails, article and section navigation.",
    "Do not fake interactive demos or personal files. Native divider and tree actions are verified; example folders are not actual user records.",
    "Do not shrink wide API tables into a phone or imply the left still image contains every subsequent column. Native inner scroll is distinct from page overflow.",
    "This is archived Shoelace 2.20.1, not currently maintained Web Awesome. The genuine migration prompt was dismissed normally, not suppressed."
  ],
  scraped: shoelaceScrapedData
};
