import type { GeneratorToolSpec } from "../../types";

export const tool: GeneratorToolSpec = {
  kind: "generator",
  id: "noise-texture",
  engine: "noise-texture",
  category: "surfaces",
  name: { zh: "噪点颗粒", en: "Noise Texture" },
  summary: {
    zh: "在纯色或渐变上叠加可平铺的颗粒，生成纸张或胶片质感，导出 CSS 或 SVG。",
    en: "Layer tileable grain over a solid color or gradient for a paper or film texture, and export it as CSS or SVG."
  },
  seoTitle: { zh: "CSS 噪点纹理生成器", en: "CSS Noise Texture Generator" },
  keywords: [
    "噪点纹理", "颗粒背景", "纸张质感", "胶片颗粒", "渐变噪点",
    "noise texture", "SVG noise", "film grain", "tileable texture", "CSS background"
  ],
  previewAspect: "4/3",
  presets: [
    {
      id: "default",
      name: { zh: "棉纸", en: "Cotton Paper" },
      values: {},
      tags: ["纸张", "米白", "paper"]
    },
    {
      id: "film-grain",
      name: { zh: "胶片颗粒", en: "Film Grain" },
      values: {
        background: "#25282d", gradientTo: "#43464b", useGradient: true, angle: 155,
        frequency: 0.85, octaves: 4, intensity: 42, ink: "light", tileSize: 230
      },
      tags: ["胶片", "黑白", "film"]
    },
    {
      id: "dark-fine",
      name: { zh: "深色细噪", en: "Fine Dark Grain" },
      values: { background: "#121c2c", frequency: 1.3, octaves: 2, intensity: 16, ink: "light", tileSize: 160 },
      tags: ["深蓝", "细颗粒", "fine grain"]
    },
    {
      id: "blue-gray",
      name: { zh: "蓝灰渐变", en: "Blue-Gray Gradient" },
      values: {
        background: "#d5e3f1", gradientTo: "#a3c6c2", useGradient: true, angle: 120,
        frequency: 0.6, intensity: 19, tileSize: 240
      },
      tags: ["渐变", "蓝灰", "cool gradient"]
    },
    {
      id: "sandstone",
      name: { zh: "砂岩", en: "Sandstone" },
      values: {
        background: "#e8c29a", noiseType: "turbulence", frequency: 0.35, octaves: 2, intensity: 39, tileSize: 320
      },
      tags: ["暖色", "粗颗粒", "sandstone"]
    },
    {
      id: "snow-specks",
      name: { zh: "雪粒", en: "Snow Specks" },
      values: {
        background: "#254549", noiseType: "turbulence", frequency: 0.45, octaves: 1,
        intensity: 35, ink: "light", tileSize: 285
      },
      tags: ["青色", "白点", "speckle"]
    },
    {
      id: "concrete",
      name: { zh: "水泥", en: "Concrete" },
      values: { background: "#bbc4c2", frequency: 0.25, octaves: 5, intensity: 44, tileSize: 370 },
      tags: ["灰色", "水泥", "concrete"]
    },
    {
      id: "clay-pink",
      name: { zh: "陶粉", en: "Clay Pink" },
      values: {
        background: "#ecd3c0", gradientTo: "#d4afbf", useGradient: true, angle: 32,
        frequency: 0.5, octaves: 2, intensity: 30, tileSize: 290
      },
      tags: ["渐变", "胭脂粉", "clay"]
    }
  ]
};
