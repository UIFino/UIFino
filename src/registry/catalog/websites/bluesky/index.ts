import type { CatalogBrandSpec } from "@/core/design-md";
import { blueskyScrapedData } from "./scraped";

export const blueskySpec: CatalogBrandSpec = {
  id: "bluesky",
  slug: "bsky.social",
  siteUrl: "https://bsky.social/about",
  name: "Bluesky",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/bluesky/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 568 501"><title>Bluesky butterfly logo</title><path fill="currentColor" d="M123.121 33.664C188.241 82.553 258.281 181.68 284 234.873c25.719-53.192 95.759-152.32 160.879-201.21C491.866-1.611 568-28.906 568 57.947c0 17.346-9.945 145.713-15.778 166.555-20.275 72.453-94.155 90.933-159.875 79.748C507.222 323.8 536.444 388.56 473.333 453.32c-119.86 122.992-172.272-30.859-185.702-70.281-2.462-7.227-3.614-10.608-3.631-7.733-.017-2.875-1.169.506-3.631 7.733-13.43 39.422-65.842 193.273-185.702 70.281-63.111-64.76-33.89-129.52 80.986-149.071-65.72 11.185-139.6-7.295-159.875-79.748C9.945 203.659 0 75.291 0 57.946 0-28.906 76.135-1.612 123.121 33.664Z"/></svg>',
  platformLabel: "Web · Open Social Network",
  category: "Content & Community",
  tags: ["community", "social", "decentralized", "sky-blue", "clean", "open-protocol"],
  shortTagsZh: ["开放社交网", "晴空蓝主色", "蝴蝶品牌标", "清晰卡片流"],
  shortTagsEn: ["Open Social", "Sky Blue", "Butterfly", "Clean Cards"],
  goodForZh: ["社交平台站", "开源协议网", "内容社区页", "移动应用网"],
  goodForEn: ["Social Apps", "Protocol Hubs", "Creator Hubs", "App Landing"],
  notForZh: ["暗黑朋克风", "奢侈品画册", "高密监控台"],
  notForEn: ["Dark Punk", "Luxury Look", "Dense Metrics"],
  summaryZh:
    "新一代开放社交协议代表 Bluesky：首屏以明朗晴空蓝（#0A7AFF）与标志性蝴蝶徽标直抒“开放互联网”气质，中段切换至清爽纯白与浅雾蓝编辑模块，尾部再沉入深石板蓝（#252B37）展示 AT Protocol 技术生态，层次通透有力。",
  summaryEn:
    "Open social network Bluesky opens with an optimistic sky-blue (#0A7AFF) hero and butterfly mark, transitions through airy white and ice-blue (#F2F9FF) product stories, and closes on deep slate (#252B37) for AT Protocol governance.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["8px", "10px", "16px", "24px", "999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "sky-blue-open-social-showcase",
  ctaLabel: "Log In or Sign Up",
  light: {
    canvas: "#FFFFFF",
    surface: "#F2F9FF",
    elevated: "#E6F2FF",
    border: "#D6DBDC",
    ink: "#1C2228",
    muted: "#4F5B66",
    accent: "#0068E6",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141820",
    surface: "#1E2430",
    elevated: "#252B37",
    border: "#363F4F",
    ink: "#F4F8FC",
    muted: "#B4C2D1",
    accent: "#4DA2FF",
    accentFg: "#0F141A"
  },
  rules: [
    "Lead with saturated sky blue (#0A7AFF) across the hero and key value statements, then transition cleanly to crisp #FFFFFF editorial sections.",
    "Anchor protocol and developer trust bands in cool deep slate (#252B37) with soft ice-blue (#CCE5FF) secondary text.",
    "Keep headlines tight and geometric (Inter 500–600 at -0.04em tracking) paired with crisp rounded 10px–16px device mockups and zero heavy shadows.",
    "Use the single-path Bluesky butterfly emblem in currentColor so it stays crisp on sky-blue, white, and dark-slate bands alike."
  ],
  rulesZh: [
    "首屏与核心价值宣言大胆采用晴空蓝（#0A7AFF），中段切换回纯白（#FFFFFF）营造舒展阅读呼吸感。",
    "开放协议与生态模块沉入冷峻深石板蓝（#252B37），辅以冰蓝（#CCE5FF）文字形成严谨科技层。",
    "标题采用紧字距几何无衬线（Inter 500–600，字距 -0.04em），搭配 10px–16px 圆角样机与轻盈平面阴影。",
    "单路径蝴蝶徽标统一使用 currentColor，在晴空蓝、纯白与深石板背景间无缝切换明暗。"
  ],
  antiAiRulesEn: [
    "NEVER swap Bluesky's bright sky-blue identity for dark neon indigo or purple gradients.",
    "NEVER drop heavy shadows behind flat rounded product preview cards.",
    "NEVER clutter the spacious hero headline with multi-row nav links or floating modal badges.",
    "NEVER place white text on light #4DA2FF dark-mode sky-blue CTAs; use #0F141A ink."
  ],
  antiAiRulesZh: [
    "严禁把晴空蓝开放社交气质改成陈旧的暗夜紫蓝渐变。",
    "严禁给简洁圆角产品样机叠加厚重弥散投影。",
    "严禁在宽敞晴空蓝首屏塞入多层复杂导航或浮窗徽章。",
    "严禁在暗模式亮天蓝 #4DA2FF 按钮上放置白字，必须配深色 #0F141A。"
  ],
  scraped: blueskyScrapedData
};
