/**
 * The five visual studios under `/tools/[studio]`. Shared by the tools overview
 * grid, the studio route whitelist and the SEO index.
 */
export const TOOL_STUDIO_IDS = ["background", "shadow", "colors", "typography", "motion"] as const;
export type ToolStudioId = (typeof TOOL_STUDIO_IDS)[number];

export interface ToolStudioSpec {
  readonly id: ToolStudioId;
  readonly num: string;
  readonly nameZh: string;
  readonly nameEn: string;
  readonly tag: string;
  readonly descZh: string;
  readonly descEn: string;
  /** Search-intent phrase used in the page `<title>`, e.g. "CSS Shadow Generator". */
  readonly seoTitleZh: string;
  readonly seoTitleEn: string;
}

export const TOOL_STUDIOS: readonly ToolStudioSpec[] = [
  {
    id: "background",
    num: "01",
    nameZh: "背景纹理",
    nameEn: "Backgrounds",
    tag: "Grid · Dots · Aurora · Mask",
    descZh:
      "纯 CSS 调节网格、点阵、极光、噪点与四周径向渐隐遮罩，并在画布叠加真实首屏按钮压测可读性。",
    descEn:
      "Layer structural grids, dots, aurora glows, grain, and radial edge fade masks over live hero typography.",
    seoTitleZh: "CSS 背景纹理生成器：网格、点阵、极光与渐隐遮罩",
    seoTitleEn: "CSS Background Pattern Generator: Grid, Dots, Aurora & Fade Masks"
  },
  {
    id: "shadow",
    num: "02",
    nameZh: "多层阴影",
    nameEn: "Shadows",
    tag: "3-Tier · Rim Light · Concentric",
    descZh: "同步计算卡片/下拉/弹窗三档高度投影、1px 顶光内高光与背景模糊，附可视化同心圆角卡尺。",
    descEn:
      "Compute 3-tier ambient shadows, 1px top rim highlights, backdrop blur, and concentric radii.",
    seoTitleZh: "CSS 多层阴影生成器：三档投影与顶光高光",
    seoTitleEn: "Layered CSS Box Shadow Generator: 3-Tier Elevation & Rim Light"
  },
  {
    id: "colors",
    num: "03",
    nameZh: "配色对比",
    nameEn: "Colors",
    tag: "OKLCH · Neutral · WCAG Matrix",
    descZh:
      "OKLCH 均匀色阶智能落点、冷暖中性灰配比，常驻真实微缩组件预览与全套 AA/AAA 对比度绿灯矩阵。",
    descEn:
      "Perceptual OKLCH 50–950 ladders, paired neutral grays, live UI specimens, and full AA/AAA audits.",
    seoTitleZh: "OKLCH 色阶生成与 WCAG 对比度检查",
    seoTitleEn: "OKLCH Color Palette Generator & WCAG Contrast Checker"
  },
  {
    id: "typography",
    num: "04",
    nameZh: "字号排版",
    nameEn: "Typography",
    tag: "Clamp() Fluid · Font Pairings",
    descZh:
      "一键切换固定比例或 Utopia 流体 clamp() 自适应字阶，配大厂负字距、开源字体三件套与双语长文预览。",
    descEn:
      "Toggle modular or Utopia fluid clamp() scales, negative tracking, OFL font pairings, and bilingual prose.",
    seoTitleZh: "流体字号阶梯生成器：clamp() 字阶与字体搭配",
    seoTitleEn: "Fluid Typography Scale Generator: clamp() Type Scale & Font Pairings"
  },
  {
    id: "motion",
    num: "05",
    nameZh: "交互动效",
    nameEn: "Motion",
    tag: "Dual-Track · CSS linear() Spring",
    descZh:
      "生硬匀速对照组 vs 当前曲线同台赛跑，支持抽屉/弹窗/悬浮卡三场景预览与原生 CSS linear() 弹簧导出。",
    descEn:
      "Side-by-side linear baseline vs tuned curve across drawer, modal & hover scenes with CSS linear() export.",
    seoTitleZh: "CSS 弹簧动效生成器：linear() 缓动曲线",
    seoTitleEn: "CSS Spring Animation Generator: linear() Easing Curves"
  }
];

export function isToolStudioId(value: string): value is ToolStudioId {
  return (TOOL_STUDIO_IDS as readonly string[]).includes(value);
}

export function findToolStudio(id: string): ToolStudioSpec | undefined {
  return TOOL_STUDIOS.find((studio) => studio.id === id);
}
