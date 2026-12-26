import type { CatalogBrandSpec } from "@/core/design-md";
import { yotpoScrapedData } from "./scraped";

export const yotpoSpec: CatalogBrandSpec = {
  id: "yotpo",
  slug: "yotpo.com",
  siteUrl: "https://www.yotpo.com",
  name: "Yotpo",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/yotpo/cover.webp",
  logoSvg:
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 113 32\"> <g fill=\"none\" fill-rule=\"evenodd\"> <g fill=\"currentColor\"> <g> <g> <path d=\"M6.68 4.38l4.122 11.365L15.121 4.38h6.131L10.768 30.698H4.704l3.101-8.155L.352 4.38H6.68zm64.757-.403c5.536 0 9.573 4.296 9.573 10.176S76.973 24.33 71.437 24.33c-2.043 0-3.763-.541-5.076-1.584l-.085-.069-.073-.06v8.075h-5.908V4.38h5.224v1.967l.03-.034c1.287-1.468 3.234-2.28 5.64-2.333l.127-.002h.121zm-39.424 0c6.096 0 10.417 4.212 10.417 10.176 0 5.939-4.335 10.177-10.417 10.177-6.116 0-10.458-4.232-10.458-10.177 0-5.97 4.327-10.176 10.458-10.176zM52.273.05v4.33h4.86v5.103h-4.86v7.044c0 1.576.765 2.443 2.159 2.496l.068.001.069.001c.945 0 1.661-.248 2.302-.864l.06-.059.159-.163h.044v5.629l-.181.087c-.973.465-1.572.675-3.23.675-4.684 0-7.256-2.55-7.356-7.312l-.002-.145v-.145l-.001-7.245h-2.138V4.38h2.299V.05h5.747zM93.92 3.977c6.096 0 10.417 4.212 10.417 10.176 0 5.939-4.335 10.177-10.417 10.177-6.116 0-10.458-4.232-10.458-10.177 0-5.97 4.328-10.176 10.458-10.176zm15.233 13.878c1.788 0 3.237 1.45 3.237 3.237 0 1.788-1.45 3.238-3.237 3.238-1.788 0-3.237-1.45-3.237-3.238s1.45-3.237 3.237-3.237zM70.552 9.282c-2.662 0-4.47 1.97-4.47 4.871 0 2.902 1.808 4.872 4.47 4.872 2.696 0 4.51-1.964 4.51-4.872 0-2.907-1.814-4.871-4.51-4.871zm-38.54 0c-2.67 0-4.509 1.98-4.509 4.871 0 2.892 1.839 4.872 4.51 4.872 2.636 0 4.47-1.986 4.47-4.872 0-2.885-1.834-4.871-4.47-4.871zm61.908 0c-2.67 0-4.51 1.98-4.51 4.871 0 2.892 1.84 4.872 4.51 4.872 2.636 0 4.47-1.986 4.47-4.872 0-2.885-1.834-4.871-4.47-4.871z\" transform=\"translate(-40 -20) translate(-3 -2) translate(43 22.5)\"/> </g> </g> </g> </g> </svg>",
  platformLabel: "Web · Commerce Retention AI",
  category: "Commerce",
  tags: ["commerce", "retention", "monochrome", "swiss-grotesk", "editorial"],
  shortTagsZh: ["电商零售", "留存复购", "水泥灰底", "新瑞士风"],
  shortTagsEn: ["Commerce", "Retention", "Monochrome", "Swiss Grid"],
  goodForZh: ["电商工具官网", "消费品牌平台", "黑白排版参考", "四列定价矩阵"],
  goodForEn: ["Commerce SaaS", "DTC Tools", "Mono Editorial", "Pricing Grids"],
  notForZh: ["儿童卡通应用", "糖果色社区站", "柔和治愈博客"],
  notForEn: ["Kids Apps", "Candy Forums", "Pastel Blogs"],
  summaryZh:
    "跳脱彩色电商模板套路，通篇采用水泥灰（#E9E9E9）与纯黑（#000000）强反差新瑞士排版，配合 72px 紧凑无衬线标题与全圆角黑白胶囊，把高质感消费品摄影衬托得极富画廊高级感。",
  summaryEn:
    "Breaks away from loud SaaS gradients with a stark concrete-gray (#E9E9E9) and pitch-black (#000000) Swiss grotesque system, crisp monochrome pills, and gallery-grade product campaign photography.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "neue-haas-grotesk-display",
    body: "neue-haas-grotesk-text",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "12px", "100px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "concrete-black-swiss-commerce",
  ctaLabel: "Get a demo",
  light: {
    canvas: "#E9E9E9",
    surface: "#F0F0F0",
    elevated: "#FFFFFF",
    border: "#B3B3B3",
    ink: "#000000",
    muted: "#4A4D52",
    accent: "#000000",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#141414",
    elevated: "#262626",
    border: "#444444",
    ink: "#FFFFFF",
    muted: "#B5B5B5",
    accent: "#FFFFFF",
    accentFg: "#000000"
  },
  rules: [
    "Keep the UI chrome strictly monochrome (#E9E9E9 concrete gray, #000000 black, #FFFFFF white) so retail photography supplies all color.",
    "Pair tight -0.03em grotesque headlines (72px) with generous vertical contrast between concrete-gray and pitch-black bands.",
    "Use full 100px pill buttons in pure inverted black/white with crisp 1px borders and zero drop shadows.",
    "Anchor the dark pricing FAQ and footer with an oversized edge-to-edge white yotpo watermark."
  ],
  rulesZh: [
    "界面骨架严格克制为水泥灰（#E9E9E9）、纯黑（#000000）与纯白三色，把全部色彩让渡给高质感商品摄影。",
    "72px -0.03em 紧凑无衬线大标题配合黑白全幅强反差章节切换，营造画廊般视觉节奏。",
    "按钮统一使用 100px 全圆角黑白反差胶囊，配极简描边与零阴影设计。",
    "底部常见问题与目录收束于纯黑底板与满宽巨幅白色 yotpo 品牌水印。"
  ],
  antiAiRulesEn: [
    "NEVER inject purple/blue SaaS accent buttons into Yotpo's disciplined monochrome palette.",
    "NEVER replace concrete-gray #E9E9E9 with muddy warm beige or neon-tinted gradients.",
    "NEVER add heavy drop shadows beneath crisp 12px hairline-bordered cards.",
    "NEVER crowd product campaign photography with floating badge clutter."
  ],
  antiAiRulesZh: [
    "严禁在克制的黑白灰体系中强行塞入紫蓝科技感主按钮。",
    "严禁用浑浊米黄或霓虹渐变替代标志性水泥灰（#E9E9E9）画布。",
    "严禁给极细描边卡片添加厚重黑投影。",
    "严禁在质感商品摄影画面上堆砌杂乱悬浮小徽章。"
  ],
  scraped: yotpoScrapedData
};
