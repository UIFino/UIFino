import type { CatalogBrandSpec } from "@/core/design-md";
import { letsEncryptScrapedData } from "./scraped";

export const letsEncryptSpec: CatalogBrandSpec = {
  id: "lets-encrypt",
  slug: "letsencrypt.org",
  siteUrl: "https://letsencrypt.org",
  name: "Let's Encrypt",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/lets-encrypt/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 482 513" fill="none"><path fill="#FFA400" d="M344.592 276.957h-58.997v-30.291c0-24.191-19.685-43.876-43.876-43.876s-43.876 19.685-43.876 43.876v30.291h-58.997v-30.291c0-56.724 46.149-102.873 102.873-102.873s102.873 46.149 102.873 102.873V276.957z"/><path fill="currentColor" d="M368.389 276.957h-253.34c-10.816 0-19.665 8.85-19.665 19.665v187.406c0 10.816 8.849 19.666 19.665 19.666h253.34c10.816 0 19.665-8.85 19.665-19.666V296.622c0-10.816-8.849-19.665-19.665-19.665zM254.559 400.001v25.393c0 7.087-5.749 12.837-12.837 12.837s-12.837-5.749-12.837-12.837v-25.389c-7.897-4.481-13.233-12.947-13.233-22.674 0-14.396 11.671-26.067 26.067-26.067s26.067 11.671 26.067 26.067c0 9.727-5.335 18.192-13.227 22.67z"/><path fill="#FFA400" d="M89.367 249.016H28.235c-9.911 0-17.948-8.036-17.948-17.948 0-9.912 8.036-17.948 17.948-17.948h61.132c9.911 0 17.948 8.036 17.948 17.948 0 9.912-8.037 17.948-17.948 17.948zM132.43 152.854c-4.01 0-8.048-1.338-11.389-4.085l-48.356-39.761c-7.656-6.296-8.758-17.606-2.462-25.262 6.294-7.654 17.601-8.762 25.262-2.464l48.356 39.761c7.656 6.296 8.758 17.606 2.462 25.262-3.541 4.307-8.684 6.549-13.873 6.549zM241.718 110.588c-9.911 0-17.948-8.036-17.948-17.948V31.027c0-9.912 8.036-17.948 17.948-17.948s17.948 8.036 17.948 17.948V92.64c0 9.912-8.037 17.948-17.948 17.948zM351.008 152.854c-5.186 0-10.326-2.233-13.873-6.55-6.296-7.656-5.194-18.966 2.462-25.262l48.356-39.761c7.664-6.299 18.971-5.19 25.262 2.464 6.296 7.656 5.194 18.966-2.462 25.262l-48.356 39.761c-3.541 4.317-7.58 6.55-12.767 6.55zM455.203 249.016H393.49c-9.911 0-17.948-8.036-17.948-17.948 0-9.912 8.036-17.948 17.948-17.948h61.713c9.911 0 17.948 8.036 17.948 17.948 0 9.912-8.036 17.948-17.948 17.948z"/></svg>',
  platformLabel: "Web · Security",
  category: "Security",
  tags: ["light", "nonprofit", "tls-ca", "trust-navy", "amber-accent", "institutional"],
  shortTagsZh: ["公益安全", "信任深蓝", "琥珀挂锁", "机构文档"],
  shortTagsEn: ["Nonprofit CA", "Trust Navy", "Amber Lock", "Clear Docs"],
  goodForZh: ["安全机构站", "证书服务页", "开源基金会", "权威文档站"],
  goodForEn: ["Security Orgs", "PKI Platforms", "Foundations", "Trust Portals"],
  notForZh: ["潮流电商站", "暗黑游戏端", "娱乐短视频"],
  notForEn: ["Streetwear", "Dark Gaming", "Short Video"],
  summaryZh:
    "以经典的 #003A70 机构信任深海蓝、#FFA300 日芒琥珀黄挂锁与明朗 #FFFFFF / #F9FAFB 白底文档布局，构建全球七亿网站依赖的公益 TLS 证书颁发机构权威气质。",
  summaryEn:
    "Pairs institutional #003A70 trust navy and the iconic #FFA300 sunburst padlock with clean #FFFFFF and #F9FAFB documentation hierarchies for global nonprofit internet security.",
  openFontAlt: "Inter + IBM Plex Mono",
  fonts: {
    display: "-apple-system",
    body: "-apple-system",
    mono: "IBM Plex Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "4px", "6px", "8px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "institutional-navy-amber-security-authority",
  ctaLabel: "Donate Now",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9FAFB",
    elevated: "#F3F4F6",
    border: "#E5E7EB",
    ink: "#1E2939",
    muted: "#4A5565",
    accent: "#003A70",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B1624",
    surface: "#112236",
    elevated: "#18304B",
    border: "#294668",
    ink: "#F4F7FA",
    muted: "#A6B7CC",
    accent: "#FFA300",
    accentFg: "#002345"
  },
  rules: [
    "Anchor institutional trust on crisp #FFFFFF and #F9FAFB surfaces punctuated by authoritative #003A70 navy hero and banner bands.",
    "Use #FFA300 sunburst amber selectively for the padlock rays and high-priority Donate CTAs, always paired with dark #003A70 navy ink (`>7:1` contrast).",
    "Keep blog posts, setup paths, and documentation indexes inside flat `1px solid #E5E7EB` bordered containers with zero heavy drop shadows.",
    "Present ecosystem growth charts and corporate sponsor grids cleanly with generous whitespace and unembellished tabular clarity."
  ],
  rulesZh: [
    "主体画布保持纯净的 #FFFFFF 与 #F9FAFB 浅底阅读环境，以厚重 #003A70 信任深蓝横幅确立权威安全机构感。",
    "#FFA300 日芒琥珀黄克制用于挂锁光芒与捐赠按钮，并强制搭配 #003A70 深蓝字色（对比度超 7:1）。",
    "博客、接入引导与文档目录统一使用 1px #E5E7EB 极细描边方框，彻底摒弃厚重阴影。",
    "全球证书增长曲线与赞助商矩阵保持疏朗留白与朴素透明的公益报告秩序。"
  ],
  antiAiRulesEn: [
    "NEVER replace calm nonprofit authority with dark hacker terminals, green matrix rain, or fear-mongering cyber skulls.",
    "NEVER put white text on #FFA300 amber buttons; deep #003A70 navy ink ensures unmistakable legibility.",
    "NEVER wrap sponsor logos or docs lists inside glowing glassmorphic cards.",
    "NEVER distort the balanced institutional typography with playful rounded display fonts."
  ],
  antiAiRulesZh: [
    "严禁把权威公益证书机构渲染成黑客绿色代码雨、骷髅警告或廉价赛博恐吓风。",
    "严禁在 #FFA300 琥珀黄按钮上放白字，必须使用 #003A70 深蓝字保证对比度。",
    "严禁给赞助商墙与文档索引堆砌毛玻璃或发光边框。",
    "严禁使用嬉闹的圆头卡通字体破坏机构公信力。"
  ],
  scraped: letsEncryptScrapedData
};
