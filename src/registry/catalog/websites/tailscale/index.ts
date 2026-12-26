import type { CatalogBrandSpec } from "@/core/design-md";
import { tailscaleScrapedData } from "./scraped";

export const tailscaleSpec: CatalogBrandSpec = {
  id: "tailscale",
  slug: "tailscale.com",
  siteUrl: "https://tailscale.com",
  name: "Tailscale",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/tailscale/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="3.5" cy="3.5" r="3.2" fill="currentColor" opacity="0.28"/><circle cx="14" cy="3.5" r="3.2" fill="currentColor" opacity="0.28"/><circle cx="24.5" cy="3.5" r="3.2" fill="currentColor" opacity="0.28"/><circle cx="3.5" cy="14" r="3.2" fill="currentColor"/><circle cx="14" cy="14" r="3.2" fill="currentColor"/><circle cx="24.5" cy="14" r="3.2" fill="currentColor"/><circle cx="3.5" cy="24.5" r="3.2" fill="currentColor" opacity="0.28"/><circle cx="14" cy="24.5" r="3.2" fill="currentColor"/><circle cx="24.5" cy="24.5" r="3.2" fill="currentColor" opacity="0.28"/></svg>',
  platformLabel: "Web · Zero-Trust Mesh",
  category: "Infra",
  tags: ["infra", "light", "warm-stone", "networking", "minimal"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "暖石米灰"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Warm Stone"],
  goodForZh: ["组网平台", "基础设施", "透明定价", "企业安全"],
  goodForEn: ["Mesh Networking", "Cloud Infra", "Transparent Pricing", "Zero-Trust Security"],
  notForZh: ["重图门户", "促销电商", "暗黑游戏"],
  notForEn: ["Image-Heavy Portals", "Flash-Sale E-Commerce", "Dark Gaming"],
  summaryZh:
    "温润暖米石画布（#F9F7F6）配 1px #EEEBEA 细框纯白卡片、深炭 #1F1E1E 克制圆角按钮与砖红 #D04841 选中态选项卡，展现零压迫感的工程基础设施信任美学。",
  summaryEn:
    "Warm linen-stone canvas (#F9F7F6) paired with 1px #EEEBEA white cards, #1F1E1E 8px-radius charcoal CTAs, and #D04841 terracotta active tabs for calm infrastructure trust.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "MD IO",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "mesh-infra",
  ctaLabel: "Get started - it's free!",
  light: {
    canvas: "#F9F7F6",
    surface: "#FFFFFF",
    elevated: "#F2EEEC",
    border: "#EEEBEA",
    ink: "#181717",
    muted: "#5A5755",
    accent: "#D04841",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#171616",
    surface: "#1F1E1E",
    elevated: "#2A2928",
    border: "#363433",
    ink: "#F7F5F4",
    muted: "#A6A2A0",
    accent: "#E05A52",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Anchor >= 90% of viewport area in warm stone (#F9F7F6) and crisp white (#FFFFFF) cards with 1px #EEEBEA hairlines.",
    "Use solid #1F1E1E charcoal 8px-radius buttons for primary CTAs and reserve terracotta (#D04841) strictly for the active product tab or key highlight.",
    "Set H1 (64px) and H2 (48px) in Inter 500 medium weight with 1.10 line-height and -0.01em tracking for approachable engineering authority.",
    "Use uppercase 12px monospace (JetBrains Mono fallback) with +0.05em tracking for product kickers, announcement banners, and IP/latency readouts."
  ],
  rulesZh: [
    "保持 90% 以上页面为 #F9F7F6 暖米石画布与 #FFFFFF 纯白卡片，统一用 1px #EEEBEA 暖灰细框划分层次。",
    "主行动按钮坚持 #1F1E1E 深炭实心 8px 圆角，砖红 #D04841 仅用于当前激活的场景卡与少量产品眉标。",
    "大标题（64px / 48px）采用 Inter 500 中粗字重配 1.10 行高与 -0.01em 字距，克制而不僵硬。",
    "顶部通告、产品眉标、节点 IP 与延迟指标统一采用 12px 大写等宽字体（开源平替 JetBrains Mono）。"
  ],
  antiAiRulesEn: [
    "NEVER replace the warm #F9F7F6 stone ground with cold sterile blue-gray or glowing dark cyber-security grids.",
    "NEVER color all five capability tiles in rainbow hues; only the single selected tile carries the #D04841 terracotta fill.",
    "NEVER wrap product screenshots in heavy glowing neon shadows; use crisp 1px #EEEBEA borders and whisper-soft 4px elevation.",
    "NEVER bloat hero copy with padlock 3D icons; showcase authentic macOS/Linux network status menus and node tables."
  ],
  antiAiRulesZh: [
    "严禁用冰冷蓝灰或赛博发光暗黑盾牌背景替代温润克制的 #F9F7F6 暖石画布。",
    "严禁给五列场景切换卡同时铺满彩虹色块，仅当前激活项使用 #D04841 砖红填充，其余保持通透留白。",
    "严禁给演示窗叠加厚重弥散阴影或外发光，坚持 1px #EEEBEA 极细边框与极轻投影。",
    "严禁堆砌 3D 挂锁或科幻激光网插画，首屏直接呈现真实客户端状态栏与节点延迟数据。"
  ],
  scraped: tailscaleScrapedData
};
