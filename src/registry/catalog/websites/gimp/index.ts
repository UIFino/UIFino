import type { CatalogBrandSpec } from "@/core/design-md";
import { gimpScrapedData } from "./scraped";

export const gimpSpec: CatalogBrandSpec = {
  id: "gimp",
  slug: "gimp.org",
  siteUrl: "https://www.gimp.org/tutorials/community/Heart_Shape/",
  name: "GIMP · Community tutorial & identity",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/gimp/cover.jpg",
  logoUrl: "/catalog/gimp/wilber.svg",
  platformLabel: "Web · Visual tutorial and citation guide",
  category: "Design",
  tags: [
    "Creative software",
    "Illustrated tutorial",
    "Editorial identity",
    "Reference architecture"
  ],
  shortTagsZh: ["图像创作", "步骤图解", "品牌引用", "单栏阅读"],
  shortTagsEn: ["Image editing", "Illustrated steps", "Identity guide", "Single column"],
  goodForZh: ["软件教程", "品牌指南", "引用示例"],
  goodForEn: ["Application tutorials", "Identity guides", "Citation examples"],
  notForZh: ["在线画板", "素材商城", "安装向导"],
  notForEn: ["Browser editors", "Asset shops", "Install wizards"],
  summaryZh:
    "同一条窄栏从一个红圆逐步走到完整的心形：13 个编号步骤和收尾步骤之间穿插原版工具对话框与画布。另一页用目录、Wilber 图像和 BibTeX 示例解释项目引用方式。两页都是 GIMP 官网实拍，不是网页版编辑器。作者、许可及截取说明：https://uifino.com/catalog/gimp/ATTRIBUTION.txt",
  summaryEn:
    "A red circle becomes a heart through thirteen numbered steps and a final adjustment. Tool dialogs alternate with canvas states in one narrow column. A second official page sets out the project’s identity, mascot and citation example. These are website studies, not a browser editor. Credits, licenses and capture notes: https://uifino.com/catalog/gimp/ATTRIBUTION.txt",
  openFontAlt: "Inter + IBM Plex Mono",
  fonts: {
    display: "Questrial",
    body: "Open Sans",
    mono: "monospace",
    tracking: "normal",
    serif: false
  },
  radiusScale: ["0px", "2px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 16, 24, 32],
  archetype: "illustrated-process-and-project-identity",
  ctaLabel: "Citing GIMP in research",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F8F8",
    elevated: "#F3F3F3",
    border: "#D9D9D9",
    ink: "#555555",
    muted: "#646464",
    accent: "#4678A9",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E2426",
    surface: "#193234",
    elevated: "#203A3C",
    border: "#446164",
    ink: "#F5F5F5",
    muted: "#C0C0C0",
    accent: "#9CC7F2",
    accentFg: "#0E2426"
  },
  rulesZh: [
    "桌面阅读区为 672px，1440px 视窗中左右各留 384px；390px 手机上正文为 351px，不要固定桌面列宽。",
    "桌面标题使用 Questrial 32.64px；手机标题缩为 27.2px。二级标题分别为 28.8px 和 24px。",
    "实操页以 13 个连续编号和单独的收尾步骤组织 12 张实际操作图，保持说明与其后截图相邻。",
    "桌面 41.34px 的横向菜单在手机改为 44.39px 的五入口图标栏，不把所有桌面链接硬塞进小屏。"
  ],
  rules: [
    "Use a 672px reading measure at 1440px, with 384px margins. It becomes 351px at 390px rather than retaining a desktop width.",
    "The Questrial title measures 32.64px on desktop and 27.2px on mobile. Section headings are 28.8px and 24px respectively.",
    "Sequence twelve actual tool and canvas images with thirteen numbered headings and a separate final step. Keep each explanation with the image it introduces.",
    "Replace the 41.34px desktop menu with the 44.39px five-entry phone strip rather than squeezing every desktop link into it."
  ],
  antiAiRulesZh: [
    "不要给工具界面重画高分辨率假预览，按钮和原截图的拼写均保留。",
    "不要把十二张教学图拆成产品卡；旋转角度、翻转与合并都有先后关系。",
    "不要把官网引用页变成官方背书或下载服务，BibTeX 示例保留独立等宽块。",
    "不要给每一步套深色卡片或渐变。原站是亮色文档，深色仅为 UIFino 展示适配。"
  ],
  antiAiRulesEn: [
    "Do not redraw the tool screenshots or invent higher-resolution previews. Preserve the controls as photographed in the original tutorial.",
    "Do not turn the twelve figures into interchangeable cards. Rotate, flip, align and merge are ordered actions.",
    "Do not turn the citation guide into an endorsement or download offer. Keep the BibTeX example in a distinct monospace block.",
    "Do not surround every step with dark panels or gradients. The source is a light publication; the dark palette is a UIFino adaptation."
  ],
  scraped: gimpScrapedData
};
