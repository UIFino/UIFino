import type { GeneratorToolSpec } from "../../types";

export const tool: GeneratorToolSpec = {
  kind: "generator",
  id: "css-pattern",
  engine: "css-pattern",
  category: "patterns",
  name: { zh: "CSS 图案", en: "CSS Patterns" },
  summary: {
    zh: "用纯 CSS 生成可无缝平铺的网格、波点、条纹和格纹背景，自定义配色与密度后直接复制代码。",
    en: "Generate seamless grids, dots, stripes, and gingham backgrounds in pure CSS, then customize the colors and spacing and copy the code."
  },
  seoTitle: {
    zh: "CSS 背景图案生成器：网格、波点、条纹、格纹",
    en: "CSS Background Pattern Generator: Grids, Dots, Stripes, and Gingham"
  },
  keywords: [
    "CSS 背景图案", "网格背景", "波点背景", "条纹背景", "格纹背景", "无缝平铺",
    "CSS pattern generator", "tileable background", "dot grid", "gingham pattern"
  ],
  previewAspect: "4/3",
  presets: [
    {
      id: "graph-paper",
      name: { zh: "细格纸", en: "Graph Paper" },
      values: {},
      tags: ["方格纸", "graph paper", "thin grid"]
    },
    {
      id: "midnight-grid",
      name: { zh: "墨蓝网格", en: "Midnight Grid" },
      values: { size: 36, foreground: "#a0b9cf", background: "#172330", opacity: 25 },
      tags: ["深色网格", "blueprint"]
    },
    {
      id: "sage-grid",
      name: { zh: "灰绿小格", en: "Sage Grid" },
      values: { size: 11, thickness: 2, foreground: "#516653", background: "#d5ddce", opacity: 28 },
      tags: ["绿格纸", "sage green", "mini grid"]
    },
    {
      id: "sand-speckles",
      name: { zh: "沙色细点", en: "Sand Speckles" },
      values: { shape: "dots", size: 10, thickness: 2, foreground: "#826b4d", background: "#eee4d6", opacity: 28 },
      tags: ["细波点", "speckles", "sand paper"]
    },
    {
      id: "night-pinhole",
      name: { zh: "深灰针点", en: "Charcoal Pindots" },
      values: { shape: "dots", size: 15, thickness: 2, foreground: "#c3cbca", background: "#202526", opacity: 32 },
      tags: ["针点", "dark dot grid"]
    },
    {
      id: "dotted-notebook",
      name: { zh: "点阵手帐纸", en: "Dotted Notebook" },
      values: { shape: "dots", size: 30, thickness: 5, foreground: "#567382", background: "#edf2f2", opacity: 32 },
      tags: ["点阵纸", "bullet journal", "dot matrix"]
    },
    {
      id: "paper-pinstripe",
      name: { zh: "纸色细条纹", en: "Paper Pinstripes" },
      values: { shape: "stripes", size: 9, angle: 116, foreground: "#836e58", background: "#f4eee4", opacity: 32 },
      tags: ["细斜纹", "pinstripes"]
    },
    {
      id: "charcoal-diagonal",
      name: { zh: "炭黑斜条纹", en: "Charcoal Diagonal Stripes" },
      values: { shape: "stripes", size: 24, thickness: 9, foreground: "#869197", background: "#222729", opacity: 30 },
      tags: ["炭黑", "diagonal stripes", "dark wallpaper"]
    },
    {
      id: "clay-stripes",
      name: { zh: "砖红宽条纹", en: "Clay Stripes" },
      values: { shape: "stripes", size: 54, thickness: 20, angle: 90, foreground: "#e7bb9e", background: "#663f36", opacity: 26 },
      tags: ["宽竖条", "clay red", "vertical stripes"]
    },
    {
      id: "linen-checker",
      name: { zh: "亚麻棋盘格", en: "Linen Checkerboard" },
      values: { shape: "checker", size: 13, foreground: "#8b765a", background: "#f1eadd", opacity: 23 },
      tags: ["棋盘格", "linen", "small checks"]
    },
    {
      id: "charcoal-checker",
      name: { zh: "黑灰棋盘格", en: "Charcoal Checkerboard" },
      values: { shape: "checker", size: 34, foreground: "#a6a8a6", background: "#292a2b", opacity: 28 },
      tags: ["大棋盘格", "monochrome checkerboard"]
    },
    {
      id: "blue-gingham",
      name: { zh: "蓝白格纹", en: "Blue and White Gingham" },
      values: { shape: "gingham", size: 23, foreground: "#597b90", background: "#f5f6f2", opacity: 40 },
      tags: ["桌布格", "blue gingham", "woven checks"]
    },
    {
      id: "olive-gingham",
      name: { zh: "橄榄格纹", en: "Olive Gingham" },
      values: { shape: "gingham", size: 17, foreground: "#b4b590", background: "#353b32", opacity: 35 },
      tags: ["橄榄绿", "olive plaid"]
    },
    {
      id: "oat-gingham",
      name: { zh: "燕麦小格纹", en: "Oat Micro Gingham" },
      values: { shape: "gingham", size: 6, foreground: "#966b52", background: "#f0ddc6", opacity: 46 },
      tags: ["细格布", "micro gingham", "oatmeal"]
    },
    {
      id: "sand-chevron",
      name: { zh: "沙色锯齿纹", en: "Sand Chevrons" },
      values: { shape: "zigzag", size: 14, thickness: 3, foreground: "#8c735a", background: "#f1e9dd", opacity: 31 },
      tags: ["人字纹", "sand chevron"]
    },
    {
      id: "midnight-chevron",
      name: { zh: "墨蓝宽锯齿", en: "Midnight Chevrons" },
      values: { shape: "zigzag", size: 29, thickness: 8, foreground: "#8babbc", background: "#202b34", opacity: 30 },
      tags: ["宽锯齿", "midnight zigzag"]
    },
    {
      id: "porcelain-scales",
      name: { zh: "瓷白鱼鳞纹", en: "Porcelain Scallops" },
      values: { shape: "scallop", size: 27, thickness: 2, foreground: "#6b8281", background: "#f3f6f3", opacity: 32 },
      tags: ["鱼鳞线", "porcelain", "scallop pattern"]
    },
    {
      id: "deep-green-scales",
      name: { zh: "墨绿鱼鳞纹", en: "Pine Scallops" },
      values: { shape: "scallop", size: 46, thickness: 3, foreground: "#a8bbb0", background: "#233834", opacity: 34 },
      tags: ["墨绿", "pine green", "fish scales"]
    },
    {
      id: "paper-triangles",
      name: { zh: "米白三角纹", en: "Paper Triangles" },
      values: { shape: "triangles", size: 37, foreground: "#8c7765", background: "#f5eee4", opacity: 25 },
      tags: ["米白", "triangle pattern"]
    },
    {
      id: "slate-triangles",
      name: { zh: "蓝灰小三角", en: "Slate Mini Triangles" },
      values: { shape: "triangles", size: 12, foreground: "#93a6b4", background: "#292f39", opacity: 30 },
      tags: ["小三角", "slate blue"]
    },
    {
      id: "moss-triangles",
      name: { zh: "苔绿大三角", en: "Moss Triangles" },
      values: { shape: "triangles", size: 68, foreground: "#c0c39a", background: "#3c493a", opacity: 26 },
      tags: ["苔绿", "large triangles", "moss"]
    },
    {
      id: "paper-diamonds",
      name: { zh: "米色菱格", en: "Sand Diamonds" },
      values: { shape: "diamonds", size: 31, foreground: "#9a7f5e", background: "#f3ebdc", opacity: 25 },
      tags: ["菱格背景", "sand diamonds"]
    },
    {
      id: "ink-diamonds",
      name: { zh: "墨黑小菱格", en: "Ink Mini Diamonds" },
      values: { shape: "diamonds", size: 12, foreground: "#b3ae9f", background: "#232625", opacity: 34 },
      tags: ["小菱形", "ink diamonds", "dark geometric"]
    },
    {
      id: "beeswax-honeycomb",
      name: { zh: "蜂蜡网纹", en: "Beeswax Honeycomb" },
      values: { shape: "honeycomb", size: 26, thickness: 2, foreground: "#94693c", background: "#f3e7cb", opacity: 34 },
      tags: ["六角网格", "honeycomb", "beeswax"]
    },
    {
      id: "graphite-honeycomb",
      name: { zh: "石墨蜂巢", en: "Graphite Honeycomb" },
      values: { shape: "honeycomb", size: 44, foreground: "#a8bac4", background: "#262c2e", opacity: 42 },
      tags: ["蜂巢线框", "graphite", "hex mesh"]
    },
    {
      id: "isometric-paper",
      name: { zh: "纸色立方体", en: "Paper Cubes" },
      values: { shape: "cubes", size: 28, foreground: "#887459", background: "#f4efe3", opacity: 35 },
      tags: ["等距图案", "paper cubes"]
    },
    {
      id: "isometric-ink",
      name: { zh: "墨蓝立方体", en: "Ink Blue Cubes" },
      values: { shape: "cubes", size: 46, foreground: "#91a7bb", background: "#283540", opacity: 37 },
      tags: ["等距立方体", "isometric cubes", "ink blue"]
    },
    {
      id: "terracotta-cubes",
      name: { zh: "陶土小方块", en: "Terracotta Mini Cubes" },
      values: { shape: "cubes", size: 14, foreground: "#a16a50", background: "#e9cdb9", opacity: 45 },
      tags: ["陶土色", "terracotta", "cube tiles"]
    },
    {
      id: "white-brick",
      name: { zh: "白砖墙", en: "White Brick Wall" },
      values: { shape: "bricks", size: 47, thickness: 2, foreground: "#817e72", background: "#f3f1e9", opacity: 31 },
      tags: ["白砖", "brick wall", "staggered joints"]
    },
    {
      id: "clay-brick",
      name: { zh: "红砖墙", en: "Red Brick Wall" },
      values: { shape: "bricks", size: 34, thickness: 2, foreground: "#dbb59d", background: "#633f37", opacity: 26 },
      tags: ["红砖", "masonry", "clay brick"]
    },
    {
      id: "blueprint-cross",
      name: { zh: "蓝图十字", en: "Blueprint Crosses" },
      values: { shape: "plus", size: 27, foreground: "#a5c0d4", background: "#1e2d3b", opacity: 40 },
      tags: ["工程蓝图", "cross grid", "blueprint"]
    },
    {
      id: "cream-plus",
      name: { zh: "米白小十字", en: "Cream Plus Signs" },
      values: { shape: "plus", size: 15, thickness: 3, foreground: "#8f7761", background: "#f3ede1", opacity: 32 },
      tags: ["小十字", "plus signs", "cream paper"]
    },
    {
      id: "pencil-crosshatch",
      name: { zh: "铅笔交叉线", en: "Pencil Crosshatch" },
      values: { shape: "crosshatch", size: 11, angle: 121, foreground: "#6c6860", background: "#f4f2eb", opacity: 26 },
      tags: ["斜线网", "pencil", "crosshatch"]
    },
    {
      id: "charcoal-crosshatch",
      name: { zh: "炭黑交叉线", en: "Charcoal Crosshatch" },
      values: { shape: "crosshatch", size: 36, thickness: 2, foreground: "#9ca5a1", background: "#232928", opacity: 27 },
      tags: ["交叉斜线", "charcoal", "diagonal grid"]
    },
    {
      id: "vintage-polka",
      name: { zh: "复古波点", en: "Vintage Polka Dots" },
      values: { shape: "polka", size: 33, thickness: 12, foreground: "#91664e", background: "#f0e2d1", opacity: 35 },
      tags: ["错位波点", "vintage polka dots"]
    },
    {
      id: "navy-polka",
      name: { zh: "藏蓝小波点", en: "Navy Polka Dots" },
      values: { shape: "polka", size: 17, thickness: 4, foreground: "#afc1cd", background: "#233140", opacity: 41 },
      tags: ["藏青", "navy", "staggered dots"]
    },
    {
      id: "sage-dot-print",
      name: { zh: "灰绿大圆点", en: "Sage Dot Print" },
      values: { shape: "polka", size: 58, thickness: 27, foreground: "#aabcaa", background: "#3e5047", opacity: 28 },
      tags: ["大圆点", "grey green", "oversized polka dots"]
    },
    {
      id: "water-rings",
      name: { zh: "同心水纹", en: "Water Rings" },
      values: { shape: "rings", size: 38, thickness: 2, foreground: "#557b86", background: "#e5ecea", opacity: 30, fade: true, fadeSize: 66 },
      tags: ["涟漪圈", "water ripples", "edge fade"]
    },
    {
      id: "copper-rings",
      name: { zh: "铜色同心圆", en: "Copper Rings" },
      values: { shape: "rings", size: 52, thickness: 3, foreground: "#c79372", background: "#342b28", opacity: 38 },
      tags: ["铜色", "concentric circles"]
    },
    {
      id: "stone-rings",
      name: { zh: "石灰小圆环", en: "Limestone Mini Rings" },
      values: { shape: "rings", size: 16, foreground: "#787b69", background: "#e6e5d9", opacity: 34 },
      tags: ["小圆环", "limestone", "mini rings"]
    }
  ]
};
