import type { CatalogBrandSpec } from "@/core/design-md";
import { miseScrapedData } from "./scraped";

export const miseSpec: CatalogBrandSpec = {
  id: "mise",
  slug: "mise.jdx.dev",
  siteUrl: "https://mise.jdx.dev",
  name: "mise-en-place",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/mise/cover.webp",
  logoUrl: "/catalog/mise/logo.svg",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "cli", "warm-paper", "burgundy", "editorial"],
  shortTagsZh: ["开发工具", "命令行工具", "暖宣白底", "酒红强调色"],
  shortTagsEn: ["DevTools", "CLI Manager", "Warm Paper", "Burgundy"],
  goodForZh: ["命令行官网", "开源工具站", "配置文档页", "版本管理器"],
  goodForEn: ["CLI Tools", "OSS Docs", "Config Guides", "Dev Managers"],
  notForZh: ["霓虹电竞站", "加密行情盘", "儿童玩具风"],
  notForEn: ["Neon Gaming", "Crypto Desks", "Kids Playful"],
  summaryZh:
    "将法式后厨备料秩序注入开发者 CLI 官网：以 64.4% 暖象牙白（#FFFCF9）与 22.6% 暖沙米（#F4EFEB）替代冰冷灰白，辅以酒红（#8B2252 / #4E1626）主标及通栏，造就极具人文品味的开发工具美学。",
  summaryEn:
    "Brings serene French kitchen order to developer CLI design: 64.4% warm ivory (#FFFCF9) and 22.6% sand (#F4EFEB) surfaces punctuated by rosewood (#8B2252) type and a bold #4E1626 burgundy closing banner.",
  openFontAlt: "Space Grotesk + DM Sans + JetBrains Mono",
  fonts: {
    display: "Roc Grotesk",
    body: "DM Sans",
    mono: "JetBrains Mono",
    tracking: "-0.05em",
    serif: false
  },
  radiusScale: ["0px", "7px", "8px", "12px"],
  defaultRadius: "7px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "warm-ivory-burgundy-culinary-precision-cli",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFCF9",
    surface: "#F4EFEB",
    elevated: "#FFFFFF",
    border: "#E2D9D3",
    ink: "#2C2428",
    muted: "#60565B",
    accent: "#8B2252",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1F141A",
    surface: "#2D1C24",
    elevated: "#3D2430",
    border: "#593444",
    ink: "#FFFCF9",
    muted: "#D4C3CA",
    accent: "#F28CB9",
    accentFg: "#1F141A"
  },
  rules: [
    "Trade cold sterile grays for warm ivory (#FFFCF9), sand (#F4EFEB), and stone hairlines (#E2D9D3) to give CLI tooling unmistakable editorial craft.",
    "Anchor brand character in rich rosewood (#8B2252) headlines and a single full-bleed deep-burgundy (#4E1626) closing install banner.",
    "Frame TOML configs and interactive terminal demos with crisp 7px–8px corners and whisper-thin warm borders rather than heavy shadows.",
    "Contrast quiet warm-paper reading bands with one stark #251D26 dark terminal showreel directly below the hero."
  ],
  rulesZh: [
    "用暖象牙白（#FFFCF9）、暖沙米（#F4EFEB）与暖石细线（#E2D9D3）全面替代冰冷灰白，赋予 CLI 工具难得的杂志书卷气。",
    "以玫瑰酒红（#8B2252）大标与底部全幅深酒红（#4E1626）安装横幅塑造独一无二的品牌印记。",
    "配置文件卡与搜索控件统一采用克制的 7px–8px 圆角与细暖线框，零多余阴影。",
    "在暖纸阅读主区与首屏之间嵌入一块深紫炭（#251D26）终端放映窗，聚焦展示核心体验。"
  ],
  antiAiRulesEn: [
    "NEVER swap mise's warm #FFFCF9 and #8B2252 editorial warmth for generic dark-mode electric-blue CLI templates.",
    "NEVER drop heavy gray shadows or glowing neon outlines onto calm warm-sand TOML cards.",
    "NEVER scatter loud orange, green, or cyan rainbow pills across the restrained burgundy hierarchy.",
    "NEVER replace genuine runnable config snippets with abstract floating terminal illustrations."
  ],
  antiAiRulesZh: [
    "严禁用千篇一律的黑底电光蓝极客模板冲淡暖象牙白与酒红的精致气质。",
    "严禁给暖沙细线配置卡叠加厚重黑灰投影或刺眼霓虹发光边。",
    "严禁在克制的酒红体系中随意混入橙绿青彩虹角标稀释高级感。",
    "严禁用空洞抽象的悬浮终端插画替代真实可拷贝的 TOML 配置示例。"
  ],
  scraped: miseScrapedData
};
