import type { CatalogBrandSpec } from "@/core/design-md";
import { lottiefilesScrapedData } from "./scraped";

export const lottiefilesSpec: CatalogBrandSpec = {
  id: "lottiefiles",
  slug: "lottiefiles.com",
  siteUrl: "https://lottiefiles.com",
  name: "LottieFiles",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/lottiefiles/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 156 156" fill="none"><path d="M116.509 0H39.465C17.669 0 0 17.669 0 39.465v77.044c0 21.795 17.669 39.464 39.465 39.464h77.044c21.795 0 39.464-17.669 39.464-39.464V39.465C155.973 17.669 138.304 0 116.509 0z" fill="#00DDB3"/><path d="M118.543 34.934c-26.848 0-36.797 19.17-44.797 34.57l-5.227 9.853c-8.47 16.332-14.8 26.26-31.11 26.26a7.702 7.702 0 0 0-5.453 2.258 7.708 7.708 0 0 0 .003 10.902 7.725 7.725 0 0 0 5.45 2.262c26.859 0 36.808-19.171 44.808-34.57l5.216-9.853c8.481-16.333 14.811-26.26 31.11-26.26a7.705 7.705 0 0 0 5.46-2.255 7.71 7.71 0 0 0 2.262-5.456 7.725 7.725 0 0 0-7.722-7.71z" fill="#FFFFFF"/></svg>',
  platformLabel: "Web · Motion Platform",
  category: "Design",
  tags: ["design", "motion", "lottie", "animation", "creative-tools"],
  shortTagsZh: ["桌面网站", "设计创意", "动效工具流", "明暗交替带"],
  shortTagsEn: ["Website", "Design", "Motion System", "Banded Rhythm"],
  goodForZh: ["动效平台站", "设计工具站", "素材市场站", "创意SaaS"],
  goodForEn: ["Motion Tools", "Design SaaS", "Asset Markets", "Creative Apps"],
  notForZh: ["政务门户站", "复古印刷风", "极简纯文字"],
  notForEn: ["Gov Portals", "Print Classic", "Text-Only Blogs"],
  summaryZh:
    "动效平台 LottieFiles 的明快节奏感官网：以纯白（#FFFFFF）与浅锌灰（#F4F4F5）为主舞台，交替穿插深炭黑（#09090B）Lottie AI 演示带与湖绿（#019D91 / #00DDB3）核心转化区，搭配紧凑 DM Sans 96px 大标题。",
  summaryEn:
    "Motion design platform LottieFiles pairs crisp #FFFFFF and #F4F4F5 neutral canvases with dramatic #09090B Lottie AI showcase bands, vibrant #00DDB3 / #019D91 teal CTAs, and tight 96px DM Sans display typography.",
  openFontAlt: "DM Sans + Inter + JetBrains Mono",
  fonts: {
    display: "DM Sans LF",
    body: "Inter LF",
    mono: "ui-monospace",
    tracking: "-0.05em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "24px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "teal-motion-workspace",
  ctaLabel: "Get started for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F4F5",
    elevated: "#FAFAFA",
    border: "#E4E4E7",
    ink: "#09090B",
    muted: "#52525B",
    accent: "#007B71",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#09090B",
    surface: "#18181B",
    elevated: "#27272A",
    border: "#3F3F46",
    ink: "#FAFAFA",
    muted: "#A1A1AA",
    accent: "#00DDB3",
    accentFg: "#09090B"
  },
  rules: [
    "Alternate light neutral canvases (#FFFFFF / #F4F4F5) with high-impact dark #09090B showcase bands to pace long motion-product storytelling.",
    "Use tight display tracking (-0.05em) on oversized DM Sans hero headlines (96px desktop) paired with calm Inter UI copy.",
    "Reserve signature Lottie teal (#00DDB3 / #007B71) for primary CTAs, brand badge, and closing conversion banners.",
    "Contain UI screenshots and animated asset cards inside crisp 12px–16px rounded containers with subtle 1px #E4E4E7 borders."
  ],
  rulesZh: [
    "长页动效叙事采用纯白/浅灰（#FFFFFF / #F4F4F5）与深炭黑（#09090B）演示带节奏交替，层次分明。",
    "首屏 96px DM Sans 超大标题收紧字距至 -0.05em，正文切换至冷静易读的 Inter 字体。",
    "标志性湖绿（#00DDB3 / #007B71）克制用于品牌徽标、核心转化主按钮与底部行动召唤横幅。",
    "界面预览与动画素材卡统一使用 12px–16px 圆角容器搭配细腻 1px #E4E4E7 边框约束。"
  ],
  antiAiRulesEn: [
    "NEVER drown every section in neon teal fills; keep over 65% of the page grounded in crisp zinc neutrals.",
    "NEVER loosen display headline tracking back to airy defaults that break the punchy DM Sans cadence.",
    "NEVER replace sharp flat 1px #E4E4E7 card frames with heavy floating drop shadows.",
    "NEVER put white text on bright #00DDB3 teal; switch to dark #09090B ink or deepen the fill to #007B71."
  ],
  antiAiRulesZh: [
    "严禁全页铺满荧光湖绿背景，必须让 65% 以上区域回归中性白灰底色。",
    "严禁把首屏标题字距拉松破坏紧凑利落的 DM Sans 视觉冲击力。",
    "严禁用厚重浮空投影替代轻盈精准的 1px #E4E4E7 细边框。",
    "严禁在亮青色 #00DDB3 底上直接放白字，必须配深炭黑字或加深底色至 #007B71。"
  ],
  scraped: lottiefilesScrapedData
};
