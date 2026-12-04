import type { GeneratorToolSpec } from "../../types";

export const tool: GeneratorToolSpec = {
  kind: "generator",
  id: "svg-wave",
  engine: "svg-wave",
  category: "shapes",
  name: { zh: "波浪分隔", en: "SVG Waves" },
  summary: {
    zh: "为网页区块的上沿或下沿生成可调节波高、形状和层数的分隔线，导出 SVG、CSS 或 Tailwind。",
    en: "Create a top or bottom section divider with adjustable wave height, shape, and layers, then export SVG, CSS, or Tailwind."
  },
  seoTitle: { zh: "SVG 波浪分隔线生成器", en: "SVG Wave Divider Generator" },
  keywords: ["波浪分隔", "区块分隔线", "叠层波浪", "锯齿边缘", "网页背景", "SVG wave", "shape divider", "section divider", "CSS background", "Tailwind"],
  previewAspect: "16/9",
  presets: [
    {
      id: "default",
      name: { zh: "双层海浪", en: "Two-Layer Wave" },
      values: {},
      tags: ["圆滑", "海蓝", "smooth"]
    },
    {
      id: "shallow-ripples",
      name: { zh: "浅水涟漪", en: "Shallow Ripples" },
      values: { fill: "#52636d", page: "#eff1f3", layers: 1, amplitude: 32, points: 9, seed: 84, height: 42 },
      tags: ["细波", "slate", "ripples"]
    },
    {
      id: "white-surf",
      name: { zh: "白色浪花", en: "White Surf" },
      values: { fill: "#eef4f1", page: "#183442", layers: 1, amplitude: 83, points: 2, seed: 63, height: 77 },
      tags: ["深底", "大波浪", "surf"]
    },
    {
      id: "sand-dunes",
      name: { zh: "沙丘波浪", en: "Sand Dunes" },
      values: { fill: "#ac784f", page: "#faf1e2", layers: 3, amplitude: 36, points: 2, seed: 204, height: 76 },
      tags: ["沙色", "圆滑", "dunes"]
    },
    {
      id: "forest-ridges",
      name: { zh: "层叠山林", en: "Forest Ridges" },
      values: { fill: "#395e4d", page: "#eef2e8", layers: 4, amplitude: 86, points: 5, seed: 239, style: "layered", height: 72 },
      tags: ["叠山", "墨绿", "mountains"]
    },
    {
      id: "blue-ridges",
      name: { zh: "夜蓝远山", en: "Blue Night Ridges" },
      values: { fill: "#6d879d", page: "#182533", layers: 3, amplitude: 71, points: 2, seed: 190, style: "layered", position: "top", height: 79 },
      tags: ["深底", "上沿", "layered"]
    },
    {
      id: "stone-peaks",
      name: { zh: "岩石尖峰", en: "Stone Peaks" },
      values: { fill: "#6c6861", page: "#f4f0e9", layers: 1, amplitude: 85, points: 5, seed: 392, style: "peaks", height: 78 },
      tags: ["尖峰", "岩灰", "peaks"]
    },
    {
      id: "sawtooth-edge",
      name: { zh: "细锯齿边", en: "Fine Sawtooth" },
      values: { fill: "#ddd8c9", page: "#282729", layers: 1, amplitude: 35, points: 14, seed: 73, style: "peaks", position: "top", height: 42 },
      tags: ["细锯齿", "上沿", "sawtooth"]
    },
    {
      id: "brick-steps",
      name: { zh: "砖红台阶", en: "Brick Steps" },
      values: { fill: "#a14e3b", page: "#f6ece4", layers: 1, amplitude: 64, points: 4, seed: 313, style: "steps", height: 67 },
      tags: ["台阶", "砖红", "steps"]
    },
    {
      id: "mint-steps",
      name: { zh: "薄荷台阶", en: "Mint Steps" },
      values: { fill: "#a2c7ac", page: "#1e302c", amplitude: 74, points: 7, seed: 144, style: "steps", position: "top", height: 69 },
      tags: ["台阶", "薄荷绿", "pixel edge"]
    },
    {
      id: "olive-sweep",
      name: { zh: "橄榄圆弧", en: "Olive Sweep" },
      values: { fill: "#59603e", page: "#f4f1df", layers: 1, amplitude: 77, points: 2, seed: 218, position: "top", height: 72 },
      tags: ["圆弧", "上沿", "olive"]
    },
    {
      id: "copper-ridges",
      name: { zh: "铜色山脊", en: "Copper Ridges" },
      values: { fill: "#b98666", page: "#352823", amplitude: 83, points: 8, seed: 29, style: "layered", height: 58 },
      tags: ["山脊", "铜色", "copper"]
    }
  ]
};
