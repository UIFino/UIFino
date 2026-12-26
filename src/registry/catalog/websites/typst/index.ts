import type { CatalogBrandSpec } from "@/core/design-md";
import { typstScrapedData } from "./scraped";

export const typstSpec: CatalogBrandSpec = {
  id: "typst",
  slug: "typst.app",
  siteUrl: "https://typst.app",
  name: "Typst",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/typst/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path d="M12 15h24M24 15v21c0 2.5 1.8 4 4.2 4 1.6 0 3-.5 4-1.3" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  platformLabel: "Web · Education",
  category: "Education",
  tags: ["light", "education", "scientific-typesetting", "split-pane", "markup-code", "academic-teal"],
  shortTagsZh: ["桌面网站", "教育科研", "双栏论文台", "青蓝工程风"],
  shortTagsEn: ["Website", "Education", "Live Typesetting", "Academic Teal"],
  goodForZh: ["科研排版台", "学术文档库", "公式编辑器", "开源工具站"],
  goodForEn: ["Scientific Authoring", "Documentation Hubs", "Math Editors", "Compiler Tools"],
  notForZh: ["短视频秀场", "潮牌盲盒店", "娱乐八卦网"],
  notForEn: ["Short-Video Feeds", "Streetwear Drops", "Celebrity Gossips"],
  summaryZh:
    "在纯净清爽的 #FDFDFD 学术纸张画布上，以左栏 Cascadia Mono 标记源码、右栏毫秒同步印刷级数学公式论文的双栏舞台为核心，搭配 #00AFC6 青蓝品牌强调色与 2px 实线描边几何按钮，重塑现代科学写作工作流。",
  summaryEn:
    "Crisp #FDFDFD scientific authoring platform built around a live split-pane source-to-PDF stage (`Cascadia Mono` markup beside typeset equations), #00AFC6 cyan-teal accents, and 2px #19181F ink-bordered controls.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "HK Grotesk",
    body: "HK Grotesk",
    mono: "Cascadia Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "16px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 36, 64, 104],
  archetype: "live-split-pane-scientific-typesetter",
  ctaLabel: "Try it yourself!",
  light: {
    canvas: "#FDFDFD",
    surface: "#FFFFFF",
    elevated: "#EFF0F3",
    border: "#D7D9E0",
    ink: "#19181F",
    muted: "#565565",
    accent: "#0E7484",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#14141A",
    surface: "#1D1D26",
    elevated: "#272733",
    border: "#383847",
    ink: "#F5F6FA",
    muted: "#A6A8BA",
    accent: "#22C3D8",
    accentFg: "#10181C"
  },
  rules: [
    "Demonstrate product truth immediately above the fold via a side-by-side split workspace: syntax-highlighted `Cascadia Mono` markup on the left and a crisp, drop-shadowed A4 academic paper sheet on the right.",
    "Anchor UI typography in clean grotesque sans (`HK Grotesk` / `Plus Jakarta Sans` 800, 48px–64px, #19181F deep slate-black) while rendered document previews showcase authentic serif math equations and theorems.",
    "Organize language capabilities (`Markup`, `Styling`, `Scripting`, `Introspection`, `Data loading`) as interactive 0px-radius vertical tab strips paired with live code-and-output pairs.",
    "Give primary CTAs (`Sign up`, `Try it yourself!`) an unmistakable editorial stamp using `8px` radius and crisp `2px solid #19181F` ink borders or #00AFC6/#0E7484 teal fills."
  ],
  rulesZh: [
    "首屏直奔主题，采用左栏 Cascadia Mono 语法高亮标记代码、右栏带微投影 A4 印刷级数学公式论文页面的实时双栏对照舞台。",
    "产品界面外壳统一使用硬朗几何无衬线粗体（开源平替 Plus Jakarta Sans 800，#19181F 深墨色），而右侧排版成品严格呈现学术衬线体与积分矩阵公式。",
    "将标记、样式、脚本、自省、数据加载五大编译器能力设计为 0px 直角切换列表，每次点击同步切换源码与论文渲染。",
    "核心按钮采用 8px 圆角配利落 2px #19181F 浓墨描边或知性青蓝渐变实心底，兼具工程严谨感与书写亲和力。"
  ],
  antiAiRulesEn: [
    "NEVER replace the real source-code-to-typeset-paper split preview with abstract 3D floating spheres or generic AI chatbot bubbles.",
    "NEVER use dark cyberpunk neon purple backgrounds for an academic writing tool; daylight readability on #FDFDFD paper white and #EFF0F3 cool slate is non-negotiable.",
    "NEVER blur syntax highlighting into illegible low-contrast pastels; keep markup keywords crisp in #004DC6 cobalt, #2DAB7D emerald, and #8F38B1 plum.",
    "NEVER hide open-source compiler credibility or package ecosystem counts behind enterprise sales walls."
  ],
  antiAiRulesZh: [
    "严禁用抽象三维发光球体或通用对话框插画替代真实的左源码右论文双栏实时排版演示。",
    "严禁为科研写作工具套用赛博暗紫霓虹背景，必须坚守 #FDFDFD 纯净书纸白与 #EFF0F3 浅冷灰的高可读日间纸感。",
    "严禁使用低对比度粉彩代码高亮，源码关键字必须保持深蓝、翠绿与梅紫的清晰印刷辨识度。",
    "严禁把开源编译器基因与社区模板仓库藏在冗长的销售话术之后。"
  ],
  scraped: typstScrapedData
};
