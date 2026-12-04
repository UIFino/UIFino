import type { GeneratorToolSpec } from "../../types";

export const tool: GeneratorToolSpec = {
  kind: "generator",
  id: "mesh-gradient",
  engine: "mesh-gradient",
  category: "gradients",
  name: { zh: "弥散渐变", en: "Mesh Gradient" },
  summary: {
    zh: "叠加柔和色团生成 CSS 弥散渐变，可调整位置和扩散范围，也可添加轻微颗粒。",
    en: "Create a CSS mesh gradient with soft pools of color, adjustable placement and spread, and optional grain."
  },
  seoTitle: { zh: "CSS 弥散渐变生成器", en: "CSS Mesh Gradient Generator" },
  keywords: [
    "弥散渐变", "网格渐变", "径向渐变", "渐变背景", "颗粒渐变",
    "mesh gradient", "radial gradient", "CSS gradient", "soft background", "grain overlay"
  ],
  previewAspect: "4/3",
  presets: [
    {
      id: "default",
      name: { zh: "晨雾", en: "Morning Mist" },
      values: {},
      tags: ["浅色", "灰蓝", "mist"]
    },
    {
      id: "sunset",
      name: { zh: "落日", en: "Sunset" },
      values: { background: "#fbebe2", color1: "#eab29e", color2: "#f6cf91", count: 2, spread: 88, seed: 163 },
      tags: ["暖色", "杏橙", "peach"]
    },
    {
      id: "mint",
      name: { zh: "薄荷", en: "Mint" },
      values: { background: "#edf6ef", color1: "#99cdb6", color2: "#d1e5ac", count: 2, spread: 68, seed: 214 },
      tags: ["浅绿", "清爽", "mint green"]
    },
    {
      id: "deep-sea",
      name: { zh: "深海", en: "Deep Sea" },
      values: { background: "#0b1726", color1: "#1a4561", color2: "#123b43", color3: "#293952", spread: 86, seed: 91 },
      tags: ["深蓝", "海洋", "navy"]
    },
    {
      id: "dunes",
      name: { zh: "沙丘", en: "Sand Dunes" },
      values: {
        background: "#f1e8d7", color1: "#c6a777", color2: "#e3c493", color3: "#c1ad97", color4: "#eedbc0",
        count: 4, spread: 71, seed: 422, grain: true, grainAmount: 23
      },
      tags: ["沙色", "颗粒", "sand"]
    },
    {
      id: "graphite",
      name: { zh: "墨灰", en: "Graphite" },
      values: {
        background: "#17191b", color1: "#42464a", color2: "#2d3033", count: 2, spread: 70, seed: 304,
        grain: true, grainAmount: 28
      },
      tags: ["深灰", "单色", "monochrome"]
    },
    {
      id: "lemon-cream",
      name: { zh: "柠檬奶油", en: "Lemon Cream" },
      values: { background: "#faf9e6", color1: "#dfd680", color2: "#f4eab1", count: 2, spread: 61, seed: 707 },
      tags: ["浅黄", "奶油色", "lemon"]
    },
    {
      id: "pine-forest",
      name: { zh: "松林", en: "Pine Forest" },
      values: {
        background: "#101e1a", color1: "#315344", color2: "#3c482e", color3: "#1a3b37", color4: "#535135",
        count: 4, spread: 73, seed: 67, grain: true
      },
      tags: ["深绿", "自然", "pine"]
    },
    {
      id: "lavender",
      name: { zh: "雾紫", en: "Misty Lavender" },
      values: {
        background: "#f5f1f7", color1: "#c8b4d9", color2: "#d7c5e2", color3: "#ead1c9", color4: "#d3cae4",
        count: 4, spread: 82, seed: 549
      },
      tags: ["浅紫", "柔和", "lavender"]
    },
    {
      id: "black-coffee",
      name: { zh: "黑咖啡", en: "Black Coffee" },
      values: { background: "#211815", color1: "#674434", color2: "#493026", count: 2, spread: 84, seed: 809 },
      tags: ["深棕", "暖色", "coffee"]
    },
    {
      id: "dusk",
      name: { zh: "暮色", en: "Dusk" },
      values: { background: "#211c2c", color1: "#504062", color2: "#603b48", color3: "#343452", spread: 89, seed: 597 },
      tags: ["深紫", "暗红", "dusk"]
    },
    {
      id: "sea-salt",
      name: { zh: "海盐", en: "Sea Salt" },
      values: { background: "#e6f3f7", color1: "#95c1e2", color2: "#8bcbd2", color3: "#c9e5ee", spread: 80, seed: 338 },
      tags: ["浅蓝", "青色", "seafoam"]
    }
  ]
};
