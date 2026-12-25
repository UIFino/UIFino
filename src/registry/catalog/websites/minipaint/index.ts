import type { CatalogBrandSpec } from "@/core/design-md";
import { miniPaintScrapedData } from "./scraped";
export const miniPaintSpec: CatalogBrandSpec = {
  id: "minipaint",
  slug: "viliusle.github.io/miniPaint",
  siteUrl: "https://viliusle.github.io/miniPaint/",
  name: "miniPaint · Local canvas",
  kind: "website",
  defaultTheme: "dark",
  category: "Design",
  platformLabel: "Web · Local geometry canvas",
  coverImg: "/catalog/minipaint/cover.jpg",
  logoUrl: "/catalog/minipaint/mark.svg",
  tags: ["Canvas editor", "Brush controls", "Selection", "Layer inspector"],
  shortTagsZh: ["画布编辑", "画笔参数", "矩形选择", "图层检查"],
  shortTagsEn: ["Canvas editor", "Brush controls", "Rectangular select", "Layers"],
  goodForZh: ["画图工作台", "图层面板", "本地编辑器"],
  goodForEn: ["Drawing workspaces", "Layer inspectors", "Local editors"],
  notForZh: ["营销落地页", "图文资讯", "商业素材库"],
  notForEn: ["Marketing pages", "Editorial feeds", "Stock imagery"],
  summaryZh:
    "miniPaint 官方 MIT 在线画图工具5.0.1的同一真实公开网址，两种原生本地状态：20px画笔画出蓝矩形和橙三角，再用矩形工具框选。390px手机画布375×702px，9个独立顶级菜单真实触摸均可展开完整子菜单；顶级按钮末字截断是源站现有限制，未修图。仅合成几何，未打开文件、保存、上传、AI、摄像头或媒体。来源：https://uifino.com/catalog/minipaint/ATTRIBUTION.txt",
  summaryEn:
    "miniPaint 5.0.1 official MIT local image editor, two genuine states on one public URL: blue rectangle and orange triangle drawn with a 20px native brush, then selected using the real rectangle tool. Phone canvas is 375×702px in a 390px viewport; all nine independent menu targets expand complete native submenus. The source top labels are clipped at their final glyphs (not hidden or repaired). Synthetic geometry only: no file access, saving, upload, AI, camera or media. Attribution: https://uifino.com/catalog/minipaint/ATTRIBUTION.txt",
  fonts: {
    display: "Arial, Helvetica, sans-serif",
    body: "Arial, Helvetica, sans-serif",
    mono: "No distinct mono family measured",
    tracking: "normal",
    serif: false
  },
  openFontAlt: "Inter + IBM Plex Mono",
  radiusScale: ["0px", "3px", "4px"],
  defaultRadius: "4px",
  spacingScale: [4, 5, 10, 15, 20, 30, 40],
  archetype: "native-local-artboard-editor",
  ctaLabel: "Brush",
  light: {
    canvas: "#F9F9FA",
    surface: "#EAEAEA",
    elevated: "#D9D9D9",
    border: "#C1C1C1",
    ink: "#0C0C0D",
    muted: "#444444",
    accent: "#A3DBF7",
    accentFg: "#15439B"
  },
  dark: {
    canvas: "#1A1A1A",
    surface: "#2B2B2B",
    elevated: "#383838",
    border: "#4A4A4A",
    ink: "#DEDEDE",
    muted: "#9A9A9A",
    accent: "#2667AD",
    accentFg: "#FFFFFF"
  },
  rulesZh: [
    "1440px工作区保留40px工具轨、1185px画布视窗与200px右栏；390px手机真实画布375×702px，侧面板由原生按钮收放。",
    "暗灰工具层#2B2B2B区别于#1A1A1A工作台和白画纸；4px输入/按钮圆角、#4A4A4A细边线，选中#2667AD配白字。浅色皮肤取源CSS令牌。",
    "使用真实画笔20px和色值#2463A6/#D98236绘制；选区虚线与历史栏由原生选择和绘制操作产生。",
    "手机两行顶栏各50px，九个菜单均独立命中并完整展开；原站顶级末字截断须如实说明，不能把这些图称为完全无遮挡的导航。"
  ],
  rules: [
    "Preserve the 40px tool rail, 1185px canvas viewport and 200px right panel at desktop; 390px phone has a real 375×702 canvas with native toggles.",
    "Separate #2B2B2B tool chrome from #1A1A1A workspace and white paper; 4px control radius, #4A4A4A borders and #2667AD selection with white foreground. Light palette is from source CSS tokens.",
    "Use actual 20px brush and #2463A6/#D98236 colors; the marquee and edit history come from native drawing/selection actions.",
    "Phone has two 50px header rows. All nine menu targets are individually reachable and expand native unclipped submenus, but the source top labels visibly clip final letters; retain that caveat."
  ],
  antiAiRulesZh: [
    "不要把暗色局部工具面板改成营销型玻璃大卡片，保留紧凑参数、画纸和图层区。",
    "不要用导入照片、商业素材或AI输出伪装画布内容；这组示例仅真实本地合成两种基本几何。",
    "不声称两种状态是两个网站，也不把画布背景的天然留白误认为加载空洞。",
    "保留源站手机顶行文字末端截断与真实菜单开合；无需藏掉入口、运行外部动作或自改网站。"
  ],
  antiAiRulesEn: [
    "Do not turn compact editing chrome into gradient marketing cards; preserve parameters, white paper and layer controls.",
    "Do not substitute imported photos, stock art, or AI generation. This sample uses only native local basic geometry.",
    "Do not count two states as two websites or misrepresent natural paper/portrait workspace space as a rendering error.",
    "Do not conceal the original phone root label clipping; the genuine dropdowns and controls are functional without changing the site."
  ],
  scraped: miniPaintScrapedData
};
