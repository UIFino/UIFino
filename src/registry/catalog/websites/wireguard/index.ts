import type { CatalogBrandSpec } from "@/core/design-md";
import { wireguardScrapedData } from "./scraped";

export const wireguardSpec: CatalogBrandSpec = {
  id: "wireguard",
  slug: "wireguard.com",
  siteUrl: "https://www.wireguard.com",
  name: "WireGuard",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/wireguard/cover.webp",
  logoUrl: "/catalog/wireguard/logo.png",
  platformLabel: "Web · Security",
  category: "Security",
  tags: ["light", "vpn-protocol", "cryptography", "academic", "crimson", "monospace"],
  shortTagsZh: ["内核协议", "学术白底", "暗红盘龙", "硬核文档"],
  shortTagsEn: ["VPN Protocol", "Paper White", "Crimson", "Spec Docs"],
  goodForZh: ["网络协议站", "学术白皮书", "开源文档页", "安全工具站"],
  goodForEn: ["Protocol Sites", "Whitepapers", "OSS Docs", "Security Tools"],
  notForZh: ["消费电商站", "营销落地页", "社交娱乐端"],
  notForEn: ["Consumer Shops", "Sales Funnels", "Social Apps"],
  summaryZh:
    "以极致纯粹的 #FDFDFD 纸质白底、#2C3E50 深石板蓝折叠条与 #AE373A 暗红盘龙标志构建零废话的现代内核 VPN 协议规范页，典范级学术工程极简主义。",
  summaryEn:
    "A zero-fluff academic protocol specification page anchored by #FDFDFD paper white, solid #2C3E50 slate feature bars, `Source Code Pro` config slabs, and the iconic #AE373A crimson dragon emblem.",
  openFontAlt: "Work Sans + Source Code Pro",
  fonts: {
    display: "Lato",
    body: "Lato",
    mono: "Source Code Pro",
    tracking: "0em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px", "6px"],
  defaultRadius: "2px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "academic-crimson-slate-protocol-paper",
  ctaLabel: "Installation",
  light: {
    canvas: "#FDFDFD",
    surface: "#FFFFFF",
    elevated: "#EEEEEE",
    border: "#D5D9DD",
    ink: "#2C3E50",
    muted: "#5A6B7C",
    accent: "#AE373A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141A21",
    surface: "#1C252F",
    elevated: "#26323F",
    border: "#364657",
    ink: "#EDF1F5",
    muted: "#9FB0C2",
    accent: "#DF5B5E",
    accentFg: "#140A0B"
  },
  rules: [
    "Prioritize zero-distraction reading on stark #FDFDFD paper white with crisp `#2C3E50` slate headings and zero decorative gradients or shadows.",
    "Use #AE373A crimson sparingly for the dragon emblem, inline anchor links, and subtle footer rules so every accent signals structure.",
    "Present protocol configurations and kernel interface examples inside flat #EEEEEE `Source Code Pro` blocks with minimal `2px` corners.",
    "Keep layout geometry razor-straight (`0px`–`2px` radius) to honor classic Unix/RFC engineering aesthetics."
  ],
  rulesZh: [
    "以零干扰阅读为最高原则，全站采用 #FDFDFD 纸白底与 #2C3E50 深石板蓝标题，彻底摒弃装饰性渐变与阴影。",
    "#AE373A 暗红严格克制用于盘龙徽标、文档链接与细窄底边收口，承担清晰的结构指示功能。",
    "内核接口配置与路由映射示例统一置于 #EEEEEE 浅灰等宽代码块（Source Code Pro），微圆角仅 2px。",
    "容器保持 0px～2px 硬朗直角，致敬经典 Unix 与 RFC 工程规范排版传统。"
  ],
  antiAiRulesEn: [
    "NEVER dress a lean kernel VPN protocol in bloated marketing hero illustrations, fake user testimonials, or pricing upsells.",
    "NEVER add rounded SaaS glass cards, drop shadows, or glowing cyber animations.",
    "NEVER replace crisp crimson-and-slate anchors with generic bright-blue buttons.",
    "NEVER hide technical configuration examples behind multi-click tabbed carousels."
  ],
  antiAiRulesZh: [
    "严禁为硬核内核协议站添加浮夸营销插画、虚构客户证言或臃肿定价转化块。",
    "严禁堆砌圆角毛玻璃卡片、投影或发光动画。",
    "严禁将极具辨识度的暗红配深石板蓝换成千篇一律的亮蓝按钮。",
    "严禁把核心配置示例藏进需要多次点击的轮播折叠区。"
  ],
  scraped: wireguardScrapedData
};
