import type { CatalogBrandSpec } from "@/core/design-md";
import { ghosttyScrapedData } from "./scraped";

export const ghosttySpec: CatalogBrandSpec = {
  id: "ghostty",
  slug: "ghostty.org",
  siteUrl: "https://ghostty.org",
  name: "Ghostty",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/ghostty/cover.webp",
  logoUrl: "/catalog/ghostty/logo.png",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["dark", "devtools", "terminal", "ascii", "minimal", "zig"],
  shortTagsZh: ["终端模拟器", "字符极简风", "哑光深炭黑", "钴蓝细框"],
  shortTagsEn: ["Terminal App", "ASCII Hero", "Matte Dark", "Cobalt Edge"],
  goodForZh: ["命令行工具", "桌面端应用", "开发者文档", "极客开源站"],
  goodForEn: ["CLI Tooling", "Desktop App", "Tech Docs", "Indie OSS"],
  notForZh: ["电商促销页", "柔和母婴站", "明亮餐饮网"],
  notForEn: ["Promo Retail", "Soft Care", "Bright Food"],
  summaryZh:
    "极端克制的极客终端官网：全屏沉浸于哑光深炭黑（#0F0F11），首页仅凭一幅等宽字符绘制的幽灵窗口与双按钮构成极致聚焦，文档中心则以 1px #4C4C50 细边和稀有钴蓝（#3551F3）轮廓有序展开。",
  summaryEn:
    "Radical terminal-native minimalism immersed in matte #0F0F11 charcoal, anchoring the entire landing page around a single glowing ASCII ghost window and pairing a crisp #4C4C50 hairline docs hub with rare #3551F3 cobalt focus edges.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "normal",
    serif: false
  },
  radiusScale: ["0px", "4px", "6px", "8px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "matte-terminal-ascii-minimal-emulator",
  ctaLabel: "Download",
  light: {
    canvas: "#FAFAFB",
    surface: "#FFFFFF",
    elevated: "#FFFFFF",
    border: "#D4D4D8",
    ink: "#0F0F11",
    muted: "#52525B",
    accent: "#3551F3",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0F0F11",
    surface: "#18181C",
    elevated: "#222227",
    border: "#4C4C50",
    ink: "#FFFFFF",
    muted: "#A1A1AA",
    accent: "#6E85FF",
    accentFg: "#0F0F11"
  },
  rules: [
    "Keep the entire viewport grounded in matte charcoal (#0F0F11) with zero ambient background gradients or glowing blobs.",
    "Let a single crisp ASCII artwork frame carry the hero with generous negative space and restrained Download / Docs actions.",
    "Organize documentation cards strictly with 1px #4C4C50 hairline outlines and subtle surface luminance shifts on hover.",
    "Reserve cobalt blue (#3551F3 on light, #6E85FF on dark) sparingly for active outlines, focus rings, and key links."
  ],
  rulesZh: [
    "全局坚持哑光深炭黑（#0F0F11）画布，彻底摒弃多余渐变与装饰光晕。",
    "首屏只用一幅居中等宽字符幽灵窗搭配极简双按钮，保留克制负空间。",
    "文档导航卡片统一以 1px #4C4C50 细边划分，悬停仅做微弱明度抬升。",
    "钴蓝强调色（浅色 #3551F3 / 暗色 #6E85FF）仅克制用于聚焦轮廓与重点链接。"
  ],
  antiAiRulesEn: [
    "NEVER bloat Ghostty's disciplined single-screen hero with marketing carousels or bloated feature walls.",
    "NEVER plaster glowing neon blue fills across dark terminal cards — keep borders razor-thin (#4C4C50).",
    "NEVER pair white labels directly on pale #6E85FF accents in dark mode; use crisp #0F0F11 dark ink.",
    "NEVER add heavy outer drop shadows against #0F0F11 matte surfaces."
  ],
  antiAiRulesZh: [
    "严禁在极简字符终端首屏塞入臃肿轮播图或堆砌营销卖点墙。",
    "严禁给暗色文档卡铺满高饱和荧光蓝底色，始终维持 1px #4C4C50 细线。",
    "严禁在暗色亮蓝 #6E85FF 按钮上放白字，必须配深黑 #0F0F11 前景字。",
    "严禁在哑光 #0F0F11 表面叠加厚重外阴影。"
  ],
  scraped: ghosttyScrapedData
};
