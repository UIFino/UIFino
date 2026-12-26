import type { CatalogBrandSpec } from "@/core/design-md";
import { liveblocksScrapedData } from "./scraped";

export const liveblocksSpec: CatalogBrandSpec = {
  id: "liveblocks",
  slug: "liveblocks.io",
  siteUrl: "https://liveblocks.io",
  name: "Liveblocks",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/liveblocks/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" fill-rule="evenodd" d="M20.125 10H5l4 5v6l11.125-11ZM12 23h15l-4-4v-7L12 23Z" clip-rule="evenodd"/></svg>',
  platformLabel: "Web · Realtime Sync",
  category: "DevTools",
  tags: ["devtools", "realtime", "obsidian-dark", "swiss-grid", "agentic"],
  shortTagsZh: ["桌面网站", "开发工具", "纯黑精密风", "实时协作"],
  shortTagsEn: ["Website", "DevTools", "Pure Dark", "Realtime Sync"],
  goodForZh: ["实时协作引擎", "AI代理平台", "开发者API", "云端工具"],
  goodForEn: ["Realtime Engines", "Agentic Platforms", "Developer APIs", "Cloud Tooling"],
  notForZh: ["暖色餐饮", "儿童娱乐", "复古杂志"],
  notForEn: ["Warm Dining", "Kids Apps", "Vintage Zines"],
  summaryZh:
    "以精密瑞士单色黑（#000000）驾驭实时协作叙事：冷色星弧托起 60px 紧字距 Suisse Int'l 标题，高明度 #F9FBFD 演示窗口制造锋利景深对比，更新日志更以巨型暗光圆环周次徽章（47..37）铸就极高辨识度。",
  summaryEn:
    "Precision obsidian (#000000) engineering for realtime collaboration: tight 60px Suisse Int'l type over luminous horizon arcs, crisp #F9FBFD light UI showcase windows, Berkeley Mono code blocks, and iconic glowing week-number changelog badges.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Suisse Int'l",
    body: "Suisse Int'l",
    mono: "Berkeley Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["4px", "6px", "10px", "12px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "obsidian-realtime-devtools",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F3F3",
    elevated: "#EBECF0",
    border: "#E5E5E5",
    ink: "#000000",
    muted: "#525252",
    accent: "#000000",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#141716",
    elevated: "#21222B",
    border: "#2D2E35",
    ink: "#FFFFFF",
    muted: "#A1A1A1",
    accent: "#FFFFFF",
    accentFg: "#000000"
  },
  rules: [
    "Anchor marketing pages on pure #000000 obsidian with delicate rgba(253,252,252,0.16) hairline framing.",
    "Create instant visual depth by placing bright #F9FBFD interactive UI windows directly over pure black bands.",
    "Flip documentation routes cleanly to bright white mode for sustained technical reading comfort.",
    "Pair Suisse Int'l (Inter alt) 500-weight headings with authentic JetBrains Mono code examples and 6px inverted CTAs."
  ],
  rulesZh: [
    "营销页面严守 #000000 纯黑主画布，辅以 rgba(253,252,252,0.16) 微透细线界定层级。",
    "直接在纯黑背景上嵌套高明度 #F9FBFD 亮白产品演示窗口，拉出锋利景深对比。",
    "技术文档页面利落切换至纯白高可读模式，确保长程阅读零疲劳。",
    "以 Suisse Int'l（Inter 平替）500 字重标题搭配 JetBrains Mono 代码块与 6px 反白主按钮。"
  ],
  antiAiRulesEn: [
    "NEVER drown Liveblocks' stark black-and-white precision in loud neon rainbow glows.",
    "NEVER turn sharp 6px inverted white CTAs into soft rounded pastel pills.",
    "NEVER drop the crisp #F9FBFD light UI demo cards for blurry dark wireframe mockups.",
    "NEVER clutter changelog timelines—preserve the iconic glowing week-number badges."
  ],
  antiAiRulesZh: [
    "严禁在冷峻纯粹的黑白视觉体系中倾倒喧闹霓虹彩虹发光。",
    "严禁把利落 6px 反白主按钮改成圆润柔和的粉彩胶囊。",
    "严禁把高清晰 #F9FBFD 亮白演示卡换成模糊暗色线框占位图。",
    "严禁破坏更新日志标志性的圆形周次徽章时间轴秩序。"
  ],
  scraped: liveblocksScrapedData
};
