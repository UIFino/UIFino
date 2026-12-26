import type { CatalogBrandSpec } from "@/core/design-md";
import { capacitiesScrapedData } from "./scraped";

export const capacitiesSpec: CatalogBrandSpec = {
  id: "capacities",
  slug: "capacities.io",
  siteUrl: "https://capacities.io",
  name: "Capacities",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/capacities/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 78 78" fill="none"><circle cx="38.8209" cy="39" r="13.45" transform="rotate(-15 38.8209 39)" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M54.7914 66.0811C54.6942 66.3374 54.5105 66.5518 54.271 66.6852C52.0346 67.9311 49.6099 68.9243 47.0245 69.617C30.1152 74.1478 12.7346 64.1131 8.20379 47.2038C3.67296 30.2946 13.7077 12.9139 30.6169 8.38311C33.2023 7.69037 35.7987 7.33813 38.3584 7.2989C38.6325 7.29469 38.8988 7.38849 39.1111 7.56192C41.8794 9.82347 44.4239 12.3787 46.6916 15.197C47.4731 16.1681 46.2983 17.5912 45.101 17.2444C41.2693 16.1343 37.0954 16.023 32.9609 17.1308C20.8828 20.3671 13.7152 32.7819 16.9515 44.8599C20.1878 56.938 32.6025 64.1056 44.6806 60.8693C48.8151 59.7615 52.3742 57.5781 55.1375 54.7009C56.001 53.8018 57.7299 54.4469 57.5387 55.6787C56.9839 59.2532 56.058 62.7384 54.7914 66.0811ZM65.4625 56.1737C64.7914 57.2153 63.3044 56.5354 63.4669 55.307C64.4343 47.9938 64.0074 40.3692 61.9779 32.7952C59.9484 25.2211 56.5058 18.4044 52.0114 12.5547C51.2565 11.5722 52.2043 10.2398 53.3063 10.8064C60.9824 14.7532 67.0278 21.8023 69.4377 30.7963C71.8476 39.7902 70.1368 48.9176 65.4625 56.1737Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Object-Based Notes",
  category: "Productivity",
  tags: ["productivity", "notes", "pkm", "pastel", "editorial"],
  shortTagsZh: ["桌面网站", "效率办公", "温润粉彩风", "对象化笔记"],
  shortTagsEn: ["Website", "Productivity", "Warm Pastel", "Object PKM"],
  goodForZh: ["笔记应用站", "知识工作台", "个人效率端", "更新日志页"],
  goodForEn: ["Note Apps", "PKM Studios", "Solo Tools", "Changelogs"],
  notForZh: ["暗黑赛博站", "硬核监控台", "重型政务网"],
  notForEn: ["Cyber Themes", "Ops Dashboards", "Gov Portals"],
  summaryZh:
    "对象化知识工作室 Capacities 的温润高质感官网：纯白（#FFFFFF）与米白（#FBFAF9）底板上轻盈点缀粉玫瑰（#FFE4E6）、天蓝（#F0F9FF）与奶油黄（#FFFBEB）柔和卡片，搭配稳重石墨炭主色与 Inter + Overpass Mono 排印。",
  summaryEn:
    "Object-based knowledge studio Capacities blends #FFFFFF and warm #FBFAF9 alabaster surfaces with delicate pastel type cards (#FFE4E6 rose, #F0F9FF sky, #FFFBEB cream), grounded charcoal #1A1A1D actions, and crisp Inter + mono pairings.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "ui-sans-serif",
    mono: "Overpass Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "20px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "warm-pastel-mind-studio",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#FBFAF9",
    elevated: "#FFFFFF",
    border: "#ECEBEA",
    ink: "#1A1A1D",
    muted: "#5C5959",
    accent: "#1A1A1D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121214",
    surface: "#1A1A1D",
    elevated: "#262629",
    border: "#36363A",
    ink: "#F5F4F3",
    muted: "#A7A2A1",
    accent: "#FB7185",
    accentFg: "#121214"
  },
  rules: [
    "Anchor over 90% of the canvas in pure #FFFFFF and warm alabaster #FBFAF9 so subtle pastel object cards feel calm, never childish.",
    "Color-code semantic object types softly (#FFE4E6 rose, #F0F9FF sky, #FFFBEB cream, #F5F3FF lavender, #F7FEE7 lime) using ultra-low saturation tints.",
    "Keep primary chrome strictly neutral charcoal (#1A1A1D / #454447) with crisp 1px #ECEBEA borders and minimal shadow.",
    "Use compact Inter headings (-0.03em) paired with Overpass Mono snippets for folder-vs-object comparisons."
  ],
  rulesZh: [
    "超过 90% 面积坚持纯白（#FFFFFF）与温润米白（#FBFAF9），让轻盈粉彩对象卡片显高级而非幼稚。",
    "采用极低饱和度淡粉（#FFE4E6）、淡天蓝（#F0F9FF）、淡奶油（#FFFBEB）、淡紫与淡青区分语义对象类型。",
    "全局控件与主按钮克制保持石墨炭灰（#1A1A1D / #454447）配 1px #ECEBEA 细描边。",
    "紧凑 Inter 大标题（-0.03em）结合 Overpass Mono 等宽目录路径对比，强化思考秩序感。"
  ],
  antiAiRulesEn: [
    "NEVER crank pastel object tints up to neon saturation or rainbow gradient fills.",
    "NEVER swap the warm studio #FBFAF9 neutrals for cold sterile hospital grey.",
    "NEVER clutter serene journaling mockups with heavy floating drop shadows.",
    "NEVER replace the clean currentColor orbital brand emblem with generic notebook icons."
  ],
  antiAiRulesZh: [
    "严禁把柔和粉彩对象标签调成高饱和荧光色或彩虹渐变。",
    "严禁用冰冷临床死灰替换温润有纸感的 #FBFAF9 米白底色。",
    "严禁在安静优雅的笔记预览视窗下堆叠厚重浮空投影。",
    "严禁用普通笔记本小图标替代原站极具辨识度的轨道几何标志。"
  ],
  scraped: capacitiesScrapedData
};
