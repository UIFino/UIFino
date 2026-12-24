import type { CatalogBrandSpec } from "@/core/design-md";
import { colorjsScrapedData } from "./scraped";
export const colorjsSpec: CatalogBrandSpec = {
  id: "colorjs",
  slug: "apps.colorjs.io",
  siteUrl: "https://apps.colorjs.io/blackwhite/",
  name: "Color.js · Color Apps",
  kind: "website",
  category: "Design",
  defaultTheme: "light",
  coverImg: "/catalog/colorjs/cover.jpg",
  logoUrl: "/catalog/colorjs/logo.svg",
  platformLabel: "Web · Interactive color tool",
  tags: ["Color science", "Interactive comparison", "Data visualization", "Design tools"],
  shortTagsZh: ["色彩研究", "工具面板", "算法对照", "自适应网格"],
  shortTagsEn: ["Color science", "Tool panel", "Comparison", "Fluid grid"],
  goodForZh: ["对照实验", "设计工具", "颜色研究"],
  goodForEn: ["Comparison tools", "Design utilities", "Color research"],
  notForZh: ["无障碍认证", "调色素材商店", "算法排行榜"],
  notForEn: ["Accessibility certification", "Palette shops", "Algorithm rankings"],
  summaryZh:
    "同一片底色上该用黑字还是白字？用官网工具从 APCA 切到 WCAG21，1,331 个样本里有 368 个更换字色。橙色虚线标出变化，不代表通过了无障碍测试。另收录官方工具目录。来源与许可：https://uifino.com/catalog/colorjs/ATTRIBUTION.txt",
  summaryEn:
    "Black or white text on the same background? Switching the live tool from APCA to WCAG21 changes the foreground on 368 of 1,331 swatches. The dashed orange outline means a disagreement, not an accessibility pass. A second page records the project’s tool directory. Source and license: https://uifino.com/catalog/colorjs/ATTRIBUTION.txt",
  fonts: {
    display: "system-ui",
    body: "system-ui",
    mono: "monospace",
    tracking: "-0.03em title",
    serif: false
  },
  openFontAlt: "Public Sans + Playfair Display",
  radiusScale: ["0px", "1px", "3.2px"],
  defaultRadius: "1px",
  spacingScale: [5, 8, 16, 32],
  archetype: "interactive-foreground-comparison",
  ctaLabel: "Black or white?",
  light: {
    canvas: "#FFFFFF",
    surface: "#FFFFFF",
    elevated: "#F4F4F6",
    border: "#E3E5E8",
    ink: "#000000",
    muted: "#49525F",
    accent: "#40BFBF",
    accentFg: "#000000"
  },
  dark: {
    canvas: "#181A1D",
    surface: "#23262C",
    elevated: "#2E3138",
    border: "#596371",
    ink: "#FFFFFF",
    muted: "#BCC4CD",
    accent: "#40BFBF",
    accentFg: "#000000"
  },
  rulesZh: [
    "把同一个 Text 标签放进每一格；橙色虚线只标记算法切换后字色发生变化的样本，不是错误或及格标签。",
    "实测 1440px 桌面每行最多 27 格，390px 手机最多 7 格。用 5ch 的最小列宽配 4.8px 间距，而不是写死列数。",
    "四个设置项在桌面一行展开；手机上用 32px 间隔换行，整个 fieldset 从 64.59px 增到 256.59px。",
    "目录的常用工具和研究工具分开；色域映射下四个实验缩进一级，不要把它们提升成独立目录组。"
  ],
  rules: [
    "Repeat the same Text label in every swatch. The dashed orange outline marks a foreground change between algorithms, not an error or a passing grade.",
    "The 1440px view fits up to 27 columns; the 390px view fits seven. Use 5ch minimum tracks and a 4.8px gap instead of encoding those counts.",
    "The four fieldset controls share one row on desktop and wrap with 32px gaps on a phone; the group grows from 64.59px to 256.59px.",
    "Keep everyday tools separate from research apps. Four gamut-mapping experiments nest one level beneath their group instead of becoming top-level categories."
  ],
  antiAiRulesZh: [
    "不要把滑杆值 1048 写成渲染格数。工具按 RGB 三个轴采样，此状态的 DOM 有 1,331 格。",
    "不要给色块换成色值或图标；本实验看的是黑白文字在不同背景上的对比。",
    "不要给 368 个差异样本加通过率或红绿评级，工具没有给出这种结论。",
    "不要给实验页加目录导航、页脚或营销按钮；品牌与工具索引出现在另一条真实路由。"
  ],
  antiAiRulesEn: [
    "Do not use the slider value of 1048 as the swatch count. The app samples all three RGB axes and this state actually renders 1,331 swatches.",
    "Do not replace the repeated text with hex codes or icons. The point is black or white foreground against changing backgrounds.",
    "Do not convert 368 differences into a pass rate or traffic-light score: the experiment makes no such claim.",
    "Do not bolt the directory navigation, footer or marketing buttons onto the standalone experiment. The branded directory lives on another route."
  ],
  scraped: colorjsScrapedData
};
