import type { CatalogBrandSpec } from "@/core/design-md";
import { fontsourceScrapedData } from "./scraped";
export const fontsourceSpec: CatalogBrandSpec = {
  id: "fontsource",
  slug: "fontsource.org",
  siteUrl: "https://fontsource.org/fonts/doto/about",
  name: "Fontsource · Doto specimen",
  kind: "website",
  defaultTheme: "light",
  category: "Design",
  coverImg: "/catalog/fontsource/cover.jpg",
  logoUrl: "/catalog/fontsource/mark.png",
  platformLabel: "Web · Typeface lab and provenance",
  tags: ["Typography", "Interactive specimen", "Glyph explorer", "Source provenance"],
  shortTagsZh: ["字体试排", "字形检索", "可变轴", "授权来源"],
  shortTagsEn: ["Type specimen", "Glyph explorer", "Variable axes", "Source audit"],
  goodForZh: ["工具工作台", "查阅元数据", "字体预览"],
  goodForEn: ["Tool workbenches", "Metadata records", "Font previews"],
  notForZh: ["商业图库", "在线字库购买", "全文排版编辑"],
  notForEn: ["Stock galleries", "Font storefronts", "Document editing"],
  summaryZh:
    "Doto 的手工点阵既是字体标题，也是样张内容。官方字体记录把简介、统计、样式轴、383 种语言的检索列表、OFL 和源版本分开；另两页分别提供互动预览和 317 字形的浏览器。收录实际界面，不分发字体文件。来源与许可：https://uifino.com/catalog/fontsource/ATTRIBUTION.txt",
  summaryEn:
    "Doto’s dotted letterforms become both heading and specimen. The official record separates description, metadata, a 383-language catalogue, variable axes, the OFL and source revision. Two other pages document the live preview and the 317-character explorer. A study of the rendered site, not a font file distribution. Credits and licenses: https://uifino.com/catalog/fontsource/ATTRIBUTION.txt",
  fonts: {
    display: "IBM Plex Sans Variable",
    body: "IBM Plex Sans Variable",
    mono: "Source Code Pro Variable",
    tracking: "normal",
    serif: false
  },
  openFontAlt: "IBM Plex Sans + Source Code Pro",
  radiusScale: ["0px", "4px", "8px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "typeface-specimen-and-provenance",
  ctaLabel: "Explore glyphs",
  light: {
    canvas: "#FFFFFF",
    surface: "#FBFCFE",
    elevated: "#F5F7F9",
    border: "#E1E3EC",
    ink: "#01112C",
    muted: "#52617A",
    accent: "#473EF6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#071427",
    surface: "#11223A",
    elevated: "#192D48",
    border: "#49617D",
    ink: "#F5F7F9",
    muted: "#BFCBDC",
    accent: "#A9A4FF",
    accentFg: "#071427"
  },
  rulesZh: [
    "1440px 桌面主容器两侧留 64px；390px 手机字体说明与字形浏览两侧各留 24px。试排卡片是另一个 12px 外边距容器。",
    "字体记录开头左侧是 112px 样张与简介、右侧是元数据；手机按介绍、样张、元数据的阅读次序纵向堆叠。",
    "桌面试排区域将 72px、600 字重的样文与右侧设置检查器并排；手机保留样文和一个原生设置按钮，不把滑杆挤在窄列。",
    "字形网格同一位点使用相同尺寸的方框，并保留实际字符、空状态提示和内部滚动。许可原文及源文件版本是独立的可查证区块。"
  ],
  rules: [
    "At 1440px the main content has 64px side margins. The 390px font record and glyph explorer use 24px margins; the preview card has its own 12px mobile outer margin.",
    "Place the 112px specimen beneath its introduction and the metadata to the right on desktop. On a phone stack the description, sample and metadata in that order.",
    "The desktop preview pairs the 72px, weight-600 sample with its settings inspector. The phone retains the sample and a native Settings trigger rather than crowding sliders into one narrow column.",
    "Use uniform cells for glyphs and keep actual characters, the unselected prompt and internal scroll. The license text and source revision have independent, checkable blocks."
  ],
  antiAiRulesZh: [
    "Doto 只用于字体标题与样张字形，不把所有说明文字都换成点阵字体。",
    "不要把 317 个字符和 383 种语言混为一谈，二者是不同的原站信息。",
    "不要把字形区选项栏改成多行假按钮或桌面缩放，手机保留真实的内部横向可滚动分类。",
    "不要复制字体文件、把 OFL 改写成店铺售价或省略来源版权；深色属于图鉴适配，不声称来源是暗色截图。"
  ],
  antiAiRulesEn: [
    "Limit Doto to the actual specimen and glyph lettering. Keep the interface text in its separate workhorse sans.",
    "Do not confuse the 317 characters in the glyph explorer with the 383 languages reported in the record.",
    "Do not fake a wrapped control strip or scale down desktop screenshot pixels. Keep the phone’s internally scrollable glyph categories.",
    "Do not bundle font files, convert the OFL into a purchase price or drop the attribution and revision. The dark palette is a UIFino adaptation, not a dark site capture."
  ],
  scraped: fontsourceScrapedData
};
