import type { CatalogBrandSpec } from "@/core/design-md";
import { cleanshotScrapedData } from "./scraped";

export const cleanshotSpec: CatalogBrandSpec = {
  id: "cleanshot",
  slug: "cleanshot.com",
  siteUrl: "https://cleanshot.com",
  name: "CleanShot X",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/cleanshot/cover.webp",
  logoUrl: "/catalog/cleanshot/logo.png",
  platformLabel: "Web · macOS App",
  category: "Productivity",
  tags: ["light", "macos", "bento", "royal-blue", "utility"],
  shortTagsZh: ["桌面网站", "效率办公", "浅色主调", "蓝黑便当"],
  shortTagsEn: ["Website", "Productivity", "Light-First", "Mac Utility Bento"],
  goodForZh: ["桌面工具", "效率软件", "便当展示", "双档定价"],
  goodForEn: ["Native Mac Apps", "Utility Software", "Bento Feature Grids", "One-Time vs Cloud Pricing"],
  notForZh: ["暗黑终端", "报纸出版", "复古像素"],
  notForEn: ["Dark CLI Terminals", "Editorial Newspapers", "Retro Pixel Sites"],
  summaryZh:
    "纯白画布（#FFFFFF）承载高密度蓝黑便当格（#0F0F12 / #0D44E8）、60px Google Sans Flex 紧凑双色标题与真实 macOS 原生界面窗口，经典苹果生态工具官网典范。",
  summaryEn:
    "Pure-white #FFFFFF canvas hosting high-contrast cobalt-and-charcoal (#0D44E8 / #0F0F12) bento grids, tight 60px geometric display headings, and crisp macOS app UI previews.",
  openFontAlt: "Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "Google Sans Flex",
    body: "Google Sans Flex",
    mono: "ui-monospace",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "10px", "16px", "20px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "visual-workspace",
  ctaLabel: "Buy now",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F7FA",
    elevated: "#EAEFF7",
    border: "#E2E6EE",
    ink: "#000000",
    muted: "#585A60",
    accent: "#0D44E8",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0F0F12",
    surface: "#161618",
    elevated: "#22232A",
    border: "#2E3039",
    ink: "#FFFFFF",
    muted: "#A5A5A5",
    accent: "#4D8BFF",
    accentFg: "#0F0F12"
  },
  rules: [
    "Keep the global marketing canvas pure #FFFFFF and stage individual feature showcases inside 20px-radius cobalt-blue or #0F0F12 charcoal bento tiles to create sharp visual contrast.",
    "Set H1 (60px) and H2 (40px) in 600-weight geometric sans (Plus Jakarta Sans fallback) with -0.02em tracking, accenting only the single brand phrase in #0D44E8 electric blue.",
    "Reserve #0D44E8 solid 10px-radius buttons strictly for purchase/primary actions, pairing them with crisp #FFFFFF 1px-#E2E6EE outline secondary buttons.",
    "Anchor the page bottom with a full-width #0F0F12 dark conversion band lit by a restrained royal-blue top glow rather than loud rainbow meshes."
  ],
  rulesZh: [
    "主画布保持纯净 #FFFFFF，通过 20px 圆角的 #0F0F12 深炭与冷蓝便当格组合呈现录屏、云端与剪辑等真实功能场景。",
    "H1（60px）与 H2（40px）统一使用 600 半粗体几何无衬线（开源平替 Plus Jakarta Sans）与 -0.02em 字距，仅在关键词上使用 #0D44E8 皇室蓝高亮。",
    "10px 圆角实心 #0D44E8 按钮严格保留给购买与核心转化动作，次级动作采用纯白底 #E2E6EE 细框按钮保持克制层级。",
    "整页尾部统一以全宽 #0F0F12 深炭转化区与柔和冷蓝顶光收束，再衔接四栏极简浅灰字目录页脚。"
  ],
  antiAiRulesEn: [
    "NEVER swap the clean pure-white macOS showcase canvas for an all-dark cyberpunk background.",
    "NEVER apply multi-stop neon purple/pink text gradients across display headlines; use crisp black ink with a single #0D44E8 highlight word.",
    "NEVER replace genuine macOS capture overlays, timelines, and OCR demos with generic stock icons or 3D blobs.",
    "NEVER clutter the 2-tier one-time vs subscription pricing comparison with animated pulse rings or blinking badges."
  ],
  antiAiRulesZh: [
    "严禁把清爽纯白的 macOS 原生展示页改成通篇深黑霓虹赛博风。",
    "严禁给主标题施加紫粉青多色渐变文字，坚持纯黑墨色配合单点 #0D44E8 皇室蓝强调词。",
    "严禁用抽象 3D 气泡或空洞矢量小图标替代真实的截图标注、滚动长图与视频裁剪界面演示。",
    "严禁在买断/订阅双档定价卡上堆砌闪烁脉冲圈或夸张促销角标。"
  ],
  scraped: cleanshotScrapedData
};
