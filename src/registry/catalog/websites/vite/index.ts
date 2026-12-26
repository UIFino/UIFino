import type { CatalogBrandSpec } from "@/core/design-md";
import { viteScrapedData } from "./scraped";

export const viteSpec: CatalogBrandSpec = {
  id: "vite",
  slug: "vite.dev",
  siteUrl: "https://vite.dev",
  name: "Vite",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/vite/cover.webp",
  logoUrl: "/catalog/vite/logo.svg",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["dark", "devtools", "bundler", "violet", "vitepress", "voidzero"],
  shortTagsZh: ["构建工具", "暗曜紫黑", "等距线框", "发丝边框"],
  shortTagsEn: ["Build Tool", "Dark Violet", "Isometric Art", "Hairline Grid"],
  goodForZh: ["构建工具站", "开发文档页", "基础架构网", "技术发布页"],
  goodForEn: ["Bundler Site", "Dev Docs", "Infra Portal", "Release Notes"],
  notForZh: ["暖调生活站", "食品零售页", "极简白纸风"],
  notForEn: ["Warm Lifestyle", "Food Retail", "Plain Paper"],
  summaryZh:
    "VoidZero 旗下的次世代暗紫美学：全局 91.4% 沉浸于深曜紫黑（#16171D），以 1px #3B3440 紫灰发丝边构建秩序感，配合深电紫（#370A7F）等距线框主视觉与超紧字距（-3px）几何标题。",
  summaryEn:
    "VoidZero's dark-violet engineering aesthetic anchored by 91.4% #16171D obsidian-slate canvas, 1px #3B3440 purple-tinted hairlines, glowing #370A7F isometric graphics, and ultra-tight (-3px) geometric display headlines.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "APK Protocol",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "tight",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "obsidian-violet-isometric-build-tooling",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F7",
    elevated: "#FFFFFF",
    border: "#E2E2E3",
    ink: "#16171D",
    muted: "#585863",
    accent: "#5A32E6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#16171D",
    surface: "#1E1B28",
    elevated: "#272235",
    border: "#3B3440",
    ink: "#FFFFFF",
    muted: "#98989F",
    accent: "#9C7CFF",
    accentFg: "#0A0A0F"
  },
  rules: [
    "Ground dark marketing screens in deep obsidian-violet (#16171D) framed by 1px #3B3440 purple-tinted hairline dividers.",
    "Reserve saturated violet (#370A7F ambient glows and #9C7CFF accents on dark) strictly for hero graphics, primary actions, and focused borders.",
    "Tighten geometric display headings (60px H1 at -3px tracking, 48px H2 at -1.2px tracking) to project high-velocity tooling precision.",
    "Keep documentation subpages calm, structured, and high-contrast inside the three-column VitePress shell."
  ],
  rulesZh: [
    "暗黑营销页统一铺设深曜紫黑（#16171D）画布，并用 1px #3B3440 紫灰发丝边构建容器边界。",
    "高饱和紫光（深紫 #370A7F 氛围面与亮紫 #9C7CFF 强调色）仅用于棱镜主视觉、主按钮及激活边框。",
    "大标题采用超紧字距几何字体（60px H1 / -3px，48px H2 / -1.2px），传达极致构建速度感。",
    "文档与发布说明子页保持高可读三栏 VitePress 秩序，零多余装饰干扰。"
  ],
  antiAiRulesEn: [
    "NEVER drown text-heavy body sections in neon purple gradients — keep #370A7F strictly scoped to hero art and banners.",
    "NEVER pair pure black #000000 shadows against #16171D cards; rely on crisp 1px #3B3440 borders instead.",
    "NEVER lose headline tension by loosening hero letter-spacing back to default 0px on display titles.",
    "NEVER put bright white text on pale #9C7CFF violet buttons — use deep #0A0A0F ink in dark mode."
  ],
  antiAiRulesZh: [
    "严禁在文字密集区域大面积铺设紫霓虹渐变，#370A7F 严格限定于主视觉图解与行动横幅。",
    "严禁在 #16171D 卡片周围堆叠纯黑投影，必须用 1px #3B3440 紫灰细边区分层次。",
    "严禁将大标题字距拉回默认 0px，必须保留紧致干练的工程标题张力。",
    "严禁在亮紫 #9C7CFF 暗色按钮上放白字，必须使用深黑 #0A0A0F 确保 AA 对比度。"
  ],
  scraped: viteScrapedData
};
