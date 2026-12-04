import type { GeneratorToolSpec } from "../../types";

export const tool: GeneratorToolSpec = {
  kind: "generator",
  id: "svg-blob",
  engine: "svg-blob",
  category: "shapes",
  name: { zh: "斑点形状", en: "SVG Blobs" },
  summary: {
    zh: "生成不规则的圆润装饰色块，自定义形状、实心填充、双色渐变或描边，并导出为 SVG、CSS 或 Tailwind。",
    en: "Make an organic blob with an adjustable silhouette and a solid fill, a two-color gradient, or an outline, then export SVG, CSS, or Tailwind."
  },
  seoTitle: { zh: "SVG 斑点形状生成器", en: "SVG Blob Shape Generator" },
  keywords: ["斑点形状", "不规则色块", "圆润形状", "装饰图形", "双色渐变", "SVG blob", "organic shape", "blob generator", "CSS background", "Tailwind"],
  previewAspect: "1/1",
  presets: [
    {
      id: "default",
      name: { zh: "苔绿斑点", en: "Moss Blob" },
      values: {},
      tags: ["苔绿", "实心", "organic"]
    },
    {
      id: "clay-triangle",
      name: { zh: "陶土三角", en: "Clay Triangle" },
      values: { fill: "#b0654c", page: "#f8ede5", edges: 3, growth: 22, seed: 54, size: 95 },
      tags: ["陶土", "圆角三角", "clay"]
    },
    {
      id: "river-pebble",
      name: { zh: "鹅卵石描边", en: "Pebble Outline" },
      values: { fill: "#bbcac7", page: "#263433", edges: 4, growth: 12, seed: 61, style: "outline", strokeWidth: 10, size: 78 },
      tags: ["描边", "深底", "pebble"]
    },
    {
      id: "butter-drop",
      name: { zh: "奶油色块", en: "Butter Drop" },
      values: { fill: "#f1ddb0", fillTo: "#b98643", page: "#342b24", edges: 4, growth: 68, seed: 81, style: "gradient", size: 95 },
      tags: ["暖色", "深底", "gradient"]
    },
    {
      id: "deep-water",
      name: { zh: "深水渐变", en: "Deep Water" },
      values: { fill: "#76aca8", fillTo: "#254c60", page: "#eaf2f1", edges: 7, growth: 72, seed: 515, style: "gradient", size: 91 },
      tags: ["水蓝", "双色渐变", "teal"]
    },
    {
      id: "ink-splash",
      name: { zh: "墨点", en: "Ink Splash" },
      values: { fill: "#2e3033", page: "#f1eee7", edges: 12, growth: 77, seed: 295, size: 92 },
      tags: ["墨黑", "高起伏", "ink"]
    },
    {
      id: "contour-line",
      name: { zh: "细线轮廓", en: "Thin Contour" },
      values: { fill: "#476984", page: "#eff4f7", edges: 9, growth: 66, seed: 146, style: "outline", strokeWidth: 4, size: 95 },
      tags: ["细描边", "浅底", "contour"]
    },
    {
      id: "olive-puddle",
      name: { zh: "橄榄色斑", en: "Olive Patch" },
      values: { fill: "#acac78", page: "#2f3327", edges: 6, growth: 28, seed: 711, size: 72 },
      tags: ["橄榄色", "深底", "solid"]
    },
    {
      id: "blue-grain",
      name: { zh: "靛蓝水滴", en: "Indigo Drop" },
      values: { fill: "#465b7a", page: "#edf0f6", edges: 3, growth: 78, seed: 132, size: 93 },
      tags: ["水滴", "靛蓝", "solid"]
    },
    {
      id: "fog-bank",
      name: { zh: "雾灰渐变", en: "Gray Mist" },
      values: { fill: "#e0e1dc", fillTo: "#8b9a9e", page: "#303840", edges: 10, growth: 27, seed: 12, style: "gradient", size: 67 },
      tags: ["灰调", "双色渐变", "mist"]
    }
  ]
};
