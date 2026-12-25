import type { CatalogBrandSpec } from "@/core/design-md";
import { svgPathEditorScrapedData } from "./scraped";
export const svgPathEditorSpec: CatalogBrandSpec = {
  id: "svg-path-editor",
  slug: "yqnn.github.io/svg-path-editor",
  siteUrl: "https://yqnn.github.io/svg-path-editor/",
  name: "SVG Path Editor · Path workspace",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/svg-path-editor/cover.jpg",
  logoUrl: "/catalog/svg-path-editor/mark.png",
  category: "Design",
  platformLabel: "Web · Vector path editor",
  tags: [
    "SVG paths",
    "Vector workspace",
    "Native preview",
    "Parameter inspector",
    "Responsive editor"
  ],
  shortTagsZh: ["矢量路径", "参数面板", "原生预览", "响应画布"],
  shortTagsEn: ["Vector paths", "Inspector", "Native preview", "Responsive canvas"],
  goodForZh: ["图形编辑器", "参数工作台", "原生预览"],
  goodForEn: ["Vector editors", "Parameter workspaces", "Live previews"],
  notForZh: ["客户素材库", "协作管理", "品牌营销站"],
  notForEn: ["Client asset libraries", "Collaboration management", "Marketing sites"],
  summaryZh:
    "Yann Armelin 的官方 SVG Path Editor。通过原生路径输入构建一条普通闭合二次曲线，记录网格编辑与黑色填充 Preview 两态。桌面是固定 310px 的参数栏和自适应画布，390px 手机原生箭头在全宽检查面板与画布间切换，预览经原生视框调整让完整曲线避开顶部工具。均为同一真实公开 URL 的本地状态，不计两个站点；未使用外部作品或上传、分享。出处与许可证：https://uifino.com/catalog/svg-path-editor/ATTRIBUTION.txt",
  summaryEn:
    "Yann Armelin’s official SVG Path Editor. An ordinary closed quadratic curve is entered in the native path field, then shown in its grid editing and black-filled Preview states. Desktop has a 310px inspector and flexible canvas; the native arrow switches a 390px phone between full-width inspector and canvas. The native viewport field positions the complete contour clear of floating tools. Both are real local states of one public URL, not two sites. No external artwork, upload or share action. Source and licenses: https://uifino.com/catalog/svg-path-editor/ATTRIBUTION.txt",
  fonts: {
    display: "Roboto",
    body: "Roboto",
    mono: "monospace",
    tracking: "normal",
    serif: false
  },
  openFontAlt: "Inter + IBM Plex Mono",
  radiusScale: ["0px", "2px", "4px", "50%"],
  defaultRadius: "4px",
  spacingScale: [2, 4, 8, 12, 16, 24, 40],
  archetype: "native-vector-path-editor",
  ctaLabel: "Preview",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#E5E5E5",
    border: "#B6B6B6",
    ink: "#111111",
    muted: "#555555",
    accent: "#1769AA",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1E1E1E",
    surface: "#252526",
    elevated: "#424242",
    border: "#676768",
    ink: "#FFFFFF",
    muted: "#AAAAAA",
    accent: "#2196F3",
    accentFg: "#111111"
  },
  rulesZh: [
    "1440px 桌面保持原生 310px 左栏和约 1130px 画布；390px 手机不把两栏压缩，而是用箭头在完整参数栏与约 390px 独立画布间切换。",
    "路径原生输入框明测桌面宽 302px、手机宽 382px，均高 100px、等宽字 13.3333px；保留其折行、内边距和底线，不能替换成营销式大文本框。",
    "顺序是 Path、Configuration、Path Operations、Commands 四个展开组；同一几何在 Preview 开关下变换画布而不改变路径。原生按钮 Scale 桌面宽 98px、高 32px、圆角 4px。",
    "蓝色 Add 是原生 40×40px 圆形操作，其他圆形画布按钮同尺寸；黑色网格和原生白色预览都是真实截图，浅色显示调色盘仅为 UIFino 整体适配。"
  ],
  rules: [
    "Keep the measured 310px left inspector and roughly 1130px drawing area at 1440px. A 390px phone alternates its whole inspector and nearly 390px native drawing canvas with the arrow; never shrink both panes.",
    "The genuine path field measures 302px desktop and 382px mobile, both 100px tall with 13.3333px monospace. Preserve its text wrapping, padding and bottom line instead of using marketing-style typography.",
    "Keep the sequence Path, Configuration, Path Operations, Commands; the native Preview switch changes the canvas appearance without changing the path. The measured desktop Scale button is 98 × 32px with 4px corners.",
    "The blue Add action and other circular canvas actions use native 40 × 40px controls. Dark grid and white Preview canvas are both actual captures; the light display palette is a UIFino editorial adaptation."
  ],
  antiAiRulesZh: [
    "不要把同一个地址的编辑和预览两态说成两个公开页面，也不能伪造 URL。",
    "不要以原站默认示例、客户图形、上传的媒体或合成作品替换本地输入的普通闭合曲线。",
    "不要把手机参数面板裁自桌面，也不能消除画布上方真实浮动工具。原生手机预览将工具浮在画布顶部；通过原生视框 Y 从 19 改为 -30 把同一曲线完整放到工具下方，底端保留网格、缩放与坐标控制。",
    "不要把保存、下载、分享入口描述为已完成的动作；本例仅用原生输入、面板切换、Zoom to Fit、原生视框 Y 字段和 Preview，未上传、下载或分享外部作品。"
  ],
  antiAiRulesEn: [
    "Do not label edit and Preview as separate public URLs. They are ordinary local states of the same original editor.",
    "Do not substitute the original default illustration, client art, uploaded media or a synthetic showcase for the locally entered closed curve.",
    "Do not crop the desktop inspector into the phone or remove the source floating controls. The original phone Preview floats tools at the top of the canvas. Its native viewport Y changes from 19 to -30 to place the same complete curve clear below those controls; retain the bottom grid, zoom and coordinate tools.",
    "Do not claim that visible save, export or share controls were performed. This example uses the native field, panel toggle, Zoom to Fit, native viewport Y and Preview only; no outside artwork was uploaded, downloaded or shared."
  ],
  scraped: svgPathEditorScrapedData
};
