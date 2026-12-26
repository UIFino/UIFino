import type { CatalogBrandSpec } from "@/core/design-md";
import { desmosScrapedData } from "./scraped";

export const desmosSpec: CatalogBrandSpec = {
  id: "desmos",
  slug: "desmos.com",
  siteUrl: "https://www.desmos.com",
  name: "Desmos",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/desmos/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 909.3 188.4" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M129.6 0c-6.8 0-12.4 5.5-12.4 12.4v48c-27.7-25.4-70.6-24-96.7 3.1-27.4 28.4-27.4 73.4 0 101.8 26.1 27.1 69.1 28.4 96.8 3v8.8c2 6.5 9 10.2 15.5 8.2 3.9-1.2 7-4.3 8.2-8.2V12.4C141.1 5.9 136.1.5 129.6 0Zm-25.7 148.7c-17.3 18.2-46.1 18.9-64.3 1.6-.6-.5-1.1-1.1-1.6-1.6-18.4-19.2-18.4-49.5 0-68.7 17.3-18.2 46.1-18.9 64.3-1.6.6.5 1.1 1.1 1.6 1.6 18.4 19.3 18.4 49.6 0 68.7Z"/><path d="M298.3 124c2.2-2.3 3.4-5.3 3.5-8.4-.1-19-7.6-37.2-20.9-50.7-26.6-27.6-70.6-28.4-98.2-1.8-.6.6-1.2 1.2-1.8 1.8-27.4 28.4-27.4 73.4 0 101.8 21.8 22.6 56.2 27.7 83.7 12.4 10-5.6 18.5-13.5 24.8-23.1 3.4-5.5 1.9-12.7-3.3-16.5-5.5-3.3-12.6-1.7-16.4 3.5-4.2 6.4-9.9 11.6-16.6 15.4-6.8 3.8-14.4 5.8-22.2 5.8-12.5 0-24.4-5.1-33.1-14.1-6-6.3-10.3-14-12.4-22.4h104c3.3-.1 6.6-1.4 8.9-3.7Zm-67-56.8c12.4.1 24.3 5.2 33 14.1 6.1 6.3 10.4 14.1 12.4 22.6H186c2.1-8.5 6.3-16.3 12.4-22.6 8.6-8.9 20.4-14 32.9-14.1Z"/><path d="M763.5 63c-26.7-28.1-71.1-29.2-99.2-2.5-.8.8-1.7 1.6-2.5 2.5-13.7 13.9-21.3 32.7-20.9 52.2-.2 19.3 7.2 37.8 20.7 51.6 27.7 28.2 73.1 28.7 101.3.9.3-.3.6-.6.9-.9 13.4-13.8 20.9-32.4 20.7-51.7.2-19.4-7.3-38.2-21.1-51.9Zm-50.7 3.7c12.4 0 24.2 5.2 32.5 14.4 8.9 9.2 13.8 21.5 13.6 34.3.2 12.7-4.6 25-13.5 34.1-8.5 9.2-20.5 14.2-33 13.9-12.3.3-24.2-4.7-32.5-13.8-8.8-9.1-13.6-21.4-13.3-34.1-.3-12.9 4.7-25.4 13.8-34.6 8.2-9.3 20-14.6 32.4-14.4Z"/><path d="M623.8 92.6v81.9c.3 6.8-4.9 12.7-11.8 13-6.8.3-12.7-4.9-13-11.8V93.1c0-7.5-3-14.6-8.3-19.8-4.3-4.7-10.2-7.6-16.5-8.1h-1.9c-7-.1-13.6 2.9-18.2 8.2-4.8 4.9-7.5 11.5-7.7 18.3v83.1c0 6.8-5.5 12.4-12.4 12.4-6.5 0-11.9-4.9-12.4-11.4V91.5c-.6-4.3-1.8-8.4-3.5-12.4-1.2-2.3-2.6-4.5-4.3-6.4-4.7-5.2-11.3-8.3-18.3-8.3s-13.6 3-18.1 8.3c-5.1 5.2-8 12.3-7.9 19.6V176c-.8 6.3-6.1 11-12.4 10.9-6.8 0-12.4-5.5-12.4-12.4V52.9c-.7-6.8 4.2-12.9 11-13.6 5.9-.6 11.4 3 13.1 8.7l2.9-1.9c7.4-3.9 15.6-6 23.9-5.9 12.3-.1 24.1 4.3 33.3 12.4 1.1.9 2.1 2 3 3.1.9.7 1.7 1.5 2.5 2.4l2.2-2.4c.9-1.1 1.9-2.2 3-3.1 9.2-8.1 21-12.5 33.2-12.4h4.3c10.8.8 21 5.1 29 12.4.9 1 2 1.9 3 2.9 10.1 9.7 15.2 23.1 15 37Z"/><path d="M427.2 145.4c.1 23.4-18.6 42.5-42 43h-50.8c-6.8 0-12.4-5.5-12.4-12.4s5.5-12.4 12.4-12.4H384c10-.2 17.9-8.4 17.8-18.3.1-9.9-7.9-18-17.9-18.1h-24.8c-23.8-1.3-42-21.6-40.8-45.4 1.2-22 18.8-39.6 40.8-40.8h50.2c6.8 0 12.4 5.5 12.4 12.4s-5.5 12.4-12.4 12.4h-49.1c-10 .8-17.5 9.6-16.7 19.7.7 8.9 7.8 15.9 16.7 16.7H385c5.9 0 11.8 1.2 17.2 3.7 15.5 6.9 25 22.5 25 39.5Z"/><path d="M908.9 145.2c0 23.4-18.3 42.7-41.6 43.3h-50.8c-6.8 0-12.4-5.5-12.4-12.4s5.5-12.4 12.4-12.4h50.2c10-.2 17.9-8.4 17.8-18.3.1-9.9-7.9-18-17.9-18.1h-24.8c-23.8-1.3-42-21.6-40.8-45.4 1.2-22 18.8-39.6 40.8-40.8h49.6c6.8 0 12.4 5.5 12.4 12.4s-5.5 12.4-12.4 12.4h-49.6c-10.1 0-18.2 8.2-18.2 18.2 0 9.9 8 18 17.8 18.1h24.8c5.9 0 11.8 1.3 17.2 3.7 15.6 6.9 25.6 22.3 25.6 39.3Z"/></svg>',
  platformLabel: "Web · Interactive Math & Graphing Suite",
  category: "Education",
  tags: ["education", "light", "math", "graphing", "utility", "clean"],
  shortTagsZh: ["数学计算", "清爽蓝白", "实时函数", "轻量字重"],
  shortTagsEn: ["Math Suite", "Clean Blue", "Live Graph", "Light Type"],
  goodForZh: ["科学计算器", "理工教学网", "可视化工具", "公开教育站"],
  goodForEn: ["Math & Graphing", "STEM Portals", "Interactive Tools", "Public Education"],
  notForZh: ["潮流电商站", "暗黑游戏网", "时尚杂志页"],
  notForEn: ["Streetwear Stores", "Dark Gaming Sites", "Fashion Lookbooks"],
  summaryZh:
    "免费函数绘图教育工具标杆：以极净纯白（#FFFFFF）与淡冰蓝（#ECF2FE）承托 42px 纤细轻字重无衬线、3px 利落圆角主蓝（#2F72DC）按钮、七彩计算器图标坞及首屏即用的实时正弦/几何/3D 数学交互画布。",
  summaryEn:
    "Archetypal public math toolset built on pure white (#FFFFFF) and pale ice-blue (#ECF2FE) surfaces, pairing airy 300-weight 42px sans headings and 3px-radius #2F72DC actions with live draggable graphing, geometry, and 3D math embeds.",
  openFontAlt: "Inter + IBM Plex Mono",
  fonts: {
    display: "HelveticaNeue-Light",
    body: "Helvetica Neue",
    mono: "IBM Plex Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["0px", "3px", "4px", "8px"],
  defaultRadius: "3px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "clean-interactive-math-education-portal",
  ctaLabel: "Open Graphing Calculator",
  light: {
    canvas: "#FFFFFF",
    surface: "#ECF2FE",
    elevated: "#F0F1F2",
    border: "#DDDDDD",
    ink: "#333333",
    muted: "#666666",
    accent: "#2F72DC",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E131D",
    surface: "#161E2E",
    elevated: "#202B40",
    border: "#2E3D59",
    ink: "#F4F7FC",
    muted: "#9BA8C2",
    accent: "#5A95F5",
    accentFg: "#0E131D"
  },
  rules: [
    "Keep interactive coordinate canvases, geometry polygons, and 3D plotters front-and-center inside crisp 1px #BBBBBB frames on pure #FFFFFF paper.",
    "Use 300-weight light sans typography (42px H1, 28px H2, 18px body; Inter Light fallback) to keep math-heavy pages airy and unintimidating.",
    "Maintain strict utilitarian 3px border radii on primary #2F72DC blue and #77109A purple tool buttons rather than oversized consumer pills.",
    "Use pale ice-blue (#ECF2FE) strictly to zone trust and testing sections (Classroom, US exam map) without heavy card drop shadows."
  ],
  rulesZh: [
    "将可交互函数坐标系、平面几何与 3D 曲面画布直接置于纯白 #FFFFFF 画布核心，外框保持 1px #BBBBBB 冷静细线。",
    "标题与正文统一采用 300 轻字重无衬线（42px / 28px / 18px，Inter 轻字重平替），消除理科公式页面的压迫感。",
    "主操作按钮（#2F72DC 蓝、#77109A 紫）严守 3px 利落工程圆角与 38px 紧凑高度，拒绝肥厚胶囊按钮。",
    "淡冰蓝（#ECF2FE）仅用于分隔教学生态与考区信任带，全站保持零弥散浮卡阴影的教科书级清晰秩序。"
  ],
  antiAiRulesEn: [
    "NEVER bury Desmos's live interactive math canvases behind static marketing illustrations or 3D abstract blobs.",
    "NEVER apply heavy 800-weight SaaS headings or neon dark-mode gradients to this airy academic light-mode utility.",
    "NEVER inflate the 50px utility navbar or 3px functional buttons into tall glassmorphic pill bars.",
    "NEVER overload the math tools dock with descriptive badges; let the 7 crisp color-coded icons communicate each calculator."
  ],
  antiAiRulesZh: [
    "严禁用静态营销插画或抽象 3D 球体取代首屏与中段可真实拖拽的函数、几何及 3D 数学画布。",
    "严禁把清爽轻盈的 300 字重学术白底系统改成粗重 800 字重暗黑霓虹营销页。",
    "严禁把 50px 紧凑功能顶栏与 3px 工具按钮拉高膨胀成毛玻璃大胶囊条。",
    "严禁在七彩数学工具图标坞上堆满繁杂标签，依靠清晰色彩编码与极简名称即点即用。"
  ],
  scraped: desmosScrapedData
};
