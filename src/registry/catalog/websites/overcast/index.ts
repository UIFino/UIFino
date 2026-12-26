import type { CatalogBrandSpec } from "@/core/design-md";
import { overcastScrapedData } from "./scraped";

export const overcastSpec: CatalogBrandSpec = {
  id: "overcast",
  slug: "overcast.fm",
  siteUrl: "https://overcast.fm",
  name: "Overcast",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/overcast/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" stroke="none" fill="currentColor" d="M 500,900 C 278.33,900 100,721.67 100,500 100,278.33 278.33,100 500,100 721.67,100 900,278.33 900,500 900,721.67 721.67,900 500,900 Z M 500,741.67 L 530,711.67 500,596.67 470,711.67 500,741.67 Z M 461.67,740 L 446.67,796.67 481.67,761.67 461.67,740 Z M 538.33,740 L 518.33,760 553.33,795 538.33,740 Z M 566.67,843.33 L 500,776.67 433.33,843.33 C 455,846.67 476.67,850 500,850 523.33,850 545,848.33 566.67,843.33 Z M 500,150 C 306.67,150 150,306.67 150,500 150,653.33 248.33,783.33 385,830 L 460,551.67 C 443.33,540 433.33,520 433.33,498.33 433.33,461.67 463.33,431.67 500,431.67 536.67,431.67 566.67,461.67 566.67,498.33 566.67,520 556.67,538.33 540,551.67 L 615,830 C 751.67,783.33 850,653.33 850,500 850,306.67 693.33,150 500,150 Z M 728.33,673.33 C 720,683.33 705,686.67 693.33,678.33 681.67,670 680,655 688.33,645 688.33,645 733.33,585 733.33,500 733.33,415 688.33,355 688.33,355 680,345 681.67,330 693.33,321.67 705,313.33 720,316.67 728.33,326.67 731.67,330 783.33,398.33 783.33,500 783.33,601.67 731.67,670 728.33,673.33 Z M 606.67,608.33 C 596.67,598.33 598.33,580 608.33,570 608.33,570 633.33,543.33 633.33,500 633.33,456.67 608.33,431.67 608.33,430 598.33,420 598.33,403.33 606.67,391.67 616.67,380 631.67,380 641.67,390 643.33,391.67 683.33,433.33 683.33,500 683.33,566.67 643.33,608.33 641.67,610 631.67,620 616.67,618.33 606.67,608.33 Z M 393.33,608.33 C 383.33,618.33 368.33,620 358.33,610 356.67,606.67 316.67,566.67 316.67,500 316.67,433.33 356.67,393.33 358.33,390 368.33,380 385,380 393.33,391.67 403.33,401.67 401.67,420 391.67,430 391.67,431.67 366.67,456.67 366.67,500 366.67,543.33 391.67,570 391.67,570 401.67,580 403.33,596.67 393.33,608.33 Z M 306.67,678.33 C 295,686.67 280,683.33 271.67,673.33 268.33,670 216.67,601.67 216.67,500 216.67,398.33 268.33,330 271.67,326.67 280,316.67 295,313.33 306.67,321.67 318.33,330 320,345 311.67,355 311.67,355 266.67,415 266.67,500 266.67,585 311.67,645 311.67,645 320,655 316.67,670 306.67,678.33 Z"/></svg>',
  platformLabel: "Web · Indie Podcast Player",
  category: "Media",
  tags: ["media", "podcasts", "minimal", "indie", "orange", "light"],
  shortTagsZh: ["独立播客", "极致留白", "电波信号橘", "原生排版"],
  shortTagsEn: ["Indie Audio", "Pure Minimal", "Signal Orange", "System Type"],
  goodForZh: ["独立应用页", "工具说明书", "播客主页", "极简官网"],
  goodForEn: ["Indie Apps", "Tool Manuals", "Podcast Sites", "Minimal Pages"],
  notForZh: ["重度营销页", "暗黑游戏站", "奢品画册"],
  notForEn: ["Heavy Funnels", "Dark Gaming", "Luxury Gloss"],
  summaryZh:
    "独立开发者极简主义教科书：全站回归纯粹白纸（#FFFFFF）与苹果原生系统字阶，仅凭一枚标志性 #FC7E0F 电波橘徽标与毫无装饰的双栏说明建立强大可信度，用零噪音设计诠释克制与专注。",
  summaryEn:
    "Textbook indie-app minimalism: pure #FFFFFF whitespace and native system grotesque typography anchored solely by the iconic #FC7E0F broadcast-orange emblem, radiating trust through radical zero-clutter honesty.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "-apple-system",
    body: "-apple-system",
    mono: "JetBrains Mono",
    tracking: "0em",
    serif: false
  },
  radiusScale: ["4px", "6px", "8px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "ultra-minimal-orange-indie-audio",
  ctaLabel: "App Store",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F7F7",
    elevated: "#EFEFEF",
    border: "#DCDCDC",
    ink: "#1A1A1A",
    muted: "#595959",
    accent: "#B85300",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141414",
    surface: "#1E1E1E",
    elevated: "#282828",
    border: "#3E3E3E",
    ink: "#F5F5F5",
    muted: "#A8A8A8",
    accent: "#FC7E0F",
    accentFg: "#141414"
  },
  rules: [
    "Embrace pure #FFFFFF background space with zero card shadows, zero decorative blobs, and direct typography-first rhythm.",
    "Use darkened broadcast orange (#B85300) for AA-accessible links and solid buttons on light backgrounds while keeping bright #FC7E0F for the dark-mode accent and iconic mark.",
    "Respect compact system grotesque scale (32px H1 / 24px H2 / 16px body) instead of inflated marketing headlines.",
    "Keep interactive forms and auth states dead-simple with crisp 1px #DCDCDC borders and 6px radii."
  ],
  rulesZh: [
    "拥抱纯粹 #FFFFFF 白纸背景，零阴影零装饰色块，完全靠排版层级建立清晰秩序。",
    "浅色模式下使用加深电波橘（#B85300）保障 AA 对比度，暗色模式与标志徽记保留鲜亮 #FC7E0F。",
    "克制沿用 32px 主标 / 24px 副标 / 16px 正文的原生实用字阶，拒绝虚胖营销大字。",
    "登录与表单保持极致简洁，采用 1px #DCDCDC 细边与 6px 圆角。"
  ],
  antiAiRulesEn: [
    "NEVER inflate this calm indie manual with giant 96px gradient headlines or floating glass mockups.",
    "NEVER use raw #FC7E0F bright orange as body link text on pure #FFFFFF white (fails WCAG AA).",
    "NEVER add heavy drop shadows or busy testimonial carousels to a zero-noise utility page.",
    "NEVER clutter single-column reading widths past 860px."
  ],
  antiAiRulesZh: [
    "严禁把极致克制的独立说明书膨胀成 96px 渐变大标和悬浮毛玻璃。",
    "严禁在纯白底上直接用过亮的 #FC7E0F 做小字链接（不符合 WCAG AA）。",
    "严禁给零噪音工具页硬塞厚重阴影或花哨轮播评价。",
    "严禁让单栏说明文宽过 860px 破坏舒适视线。"
  ],
  scraped: overcastScrapedData
};
