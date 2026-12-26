import type { CatalogBrandSpec } from "@/core/design-md";
import { whimsicalScrapedData } from "./scraped";

export const whimsicalSpec: CatalogBrandSpec = {
  id: "whimsical",
  slug: "whimsical.com",
  siteUrl: "https://whimsical.com",
  name: "Whimsical",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/whimsical/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 36 25" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.2938 3.64742C13.0374 3.3901 12.6217 3.3901 12.3653 3.64742L4.00919 12.034C3.7528 12.2913 3.7528 12.7085 4.00919 12.9658L12.3653 21.3524C12.6217 21.6097 13.0374 21.6097 13.2938 21.3524L21.6499 12.9658C21.9063 12.7085 21.9063 12.2913 21.6499 12.034L13.2938 3.64742ZM13.758 0.385981C13.2452 -0.12866 12.4139 -0.12866 11.9011 0.385981L0.75958 11.5681C0.246807 12.0827 0.246807 12.9171 0.75958 13.4317L11.9011 24.6138C12.4139 25.1285 13.2452 25.1285 13.758 24.6138L24.8995 13.4317C25.4123 12.9171 25.4123 12.0827 24.8995 11.5681L13.758 0.385981Z" fill="currentColor"/><path d="M21.242 0.386225C21.7548 -0.128416 22.5862 -0.128416 23.0989 0.386225L34.2405 11.5683C34.7532 12.0829 34.7532 12.9173 34.2405 13.432L23.0989 24.6141C22.5862 25.1287 21.7548 25.1287 21.242 24.6141L10.1005 13.432C9.58775 12.9173 9.58775 12.0829 10.1005 11.5683L21.242 0.386225Z" fill="#AB2FED"/></svg>',
  platformLabel: "Web · SaaS",
  category: "Productivity",
  tags: ["light", "pastel", "whiteboard", "purple", "rounded"],
  shortTagsZh: ["桌面网站", "效率办公", "浅色主调", "柔和渐变"],
  shortTagsEn: ["Website", "Productivity", "Light-First", "Soft Gradient"],
  goodForZh: ["协作白板", "文档工具", "团队办公", "产品官网"],
  goodForEn: ["Collaborative Whiteboards", "Team Docs & Wikis", "Product Workspace SaaS", "Freemium Pricing Pages"],
  notForZh: ["暗黑终端", "重金融表", "新闻门户"],
  notForEn: ["Dark CLI Terminals", "Dense Trading Dashboards", "Editorial News Portals"],
  summaryZh:
    "冷白底板（#F7F7F8）嵌套大圆角紫粉山峦渐变舞台，深梅紫墨色（#250835）与兰花紫（#AB2FED）点缀，白板、流程图与文档一体化的轻盈产品美学。",
  summaryEn:
    "Off-white #F7F7F8 canvas framing oversized rounded lavender-dusk scenic containers, deep plum #250835 typography, and crisp orchid-violet #AB2FED accents.",
  openFontAlt: "DM Sans + JetBrains Mono",
  fonts: {
    display: "Dinsical",
    body: "Dinsical",
    mono: "ui-monospace",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "32px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "visual-workspace",
  ctaLabel: "Get started free",
  light: {
    canvas: "#F7F7F8",
    surface: "#FFFFFF",
    elevated: "#EFEBF3",
    border: "#DFD8E6",
    ink: "#250835",
    muted: "#6A5B72",
    accent: "#AB2FED",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#160721",
    surface: "#220A33",
    elevated: "#311447",
    border: "#462460",
    ink: "#F7F5FA",
    muted: "#B6A6C4",
    accent: "#C864FF",
    accentFg: "#160721"
  },
  rules: [
    "Anchor the page on cool off-white (#F7F7F8) and reserve painterly lavender-blue-coral gradients exclusively for large 32px-radius hero, compliance, and closing containers.",
    "Use deep plum (#250835) instead of pure black for all display typography and #220A33 for primary 12px-radius CTA buttons with embedded right-arrow badges.",
    "Set H1 (64px) and H2 (48px) in bold 700 geometric sans (DM Sans fallback) at 1.10 line-height, using vibrant orchid (#AB2FED) or periwinkle strictly on transitional statement headlines.",
    "Frame product UI showcases and 3-column suite previews inside pure white (#FFFFFF) 16px-radius cards with subtle 1px #DFD8E6 borders and airy whitespace."
  ],
  rulesZh: [
    "页面主画布保持冷白（#F7F7F8），仅在首屏、安全认证与底部转化三大 32px 大圆角容器内铺陈紫蓝珊瑚渐变山峦底图。",
    "全文主墨色统一采用深梅紫（#250835）而非纯黑，主行动按钮采用 12px 圆角深紫黑（#220A33）并右嵌白色圆形箭头徽章。",
    "主标题（64px）与章节标题（48px）采用 700 粗体几何无衬线（开源平替 DM Sans）配 1.10 紧凑行高，兰花紫（#AB2FED）仅用于过渡大字宣言与探索链接。",
    "白板与文档实景演示统一装入纯白（#FFFFFF）16px 圆角卡片并配 #DFD8E6 轻描边，确保高信息密度流程图周围留白通透。"
  ],
  antiAiRulesEn: [
    "NEVER bleed full-screen neon gradients across the entire body background; contain scenic gradients inside inset 32px-radius frames over #F7F7F8.",
    "NEVER pair pastel lavender washes with harsh #000000 pure-black ink or heavy gray drop shadows.",
    "NEVER replace real flowchart, mind-map, and document UI frames with generic abstract 3D blobs.",
    "NEVER use sharp 0px brutalist buttons or multi-colored rainbow borders on pricing cards."
  ],
  antiAiRulesZh: [
    "严禁把霓虹渐变铺满整页背景，渐变山峦必须约束在 #F7F7F8 浅底内缩的 32px 大圆角画框之中。",
    "严禁在柔和薰衣草色阶上使用生硬的 #000000 纯黑文字或厚重灰黑外阴影。",
    "严禁用空洞 3D 气泡插画替代真实的流程图、思维导图与文档编辑画布截图。",
    "严禁在定价卡上使用 0px 直角硬框按钮或高饱和多色彩虹发光描边。"
  ],
  scraped: whimsicalScrapedData
};
