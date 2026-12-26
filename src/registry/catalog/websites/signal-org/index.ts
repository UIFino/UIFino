import type { CatalogBrandSpec } from "@/core/design-md";
import { signalOrgScrapedData } from "./scraped";

export const signalOrgSpec: CatalogBrandSpec = {
  id: "signal-org",
  slug: "signal.org",
  siteUrl: "https://signal.org",
  name: "Signal",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/signal-org/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 0q-.934 0-1.83.139l.17 1.111a11 11 0 0 1 3.32 0l.172-1.111A12 12 0 0 0 12 0M9.152.34A12 12 0 0 0 5.77 1.742l.584.961a10.8 10.8 0 0 1 3.066-1.27zm5.696 0-.268 1.094a10.8 10.8 0 0 1 3.066 1.27l.584-.962A12 12 0 0 0 14.848.34M12 2.25a9.75 9.75 0 0 0-8.539 14.459c.074.134.1.292.064.441l-1.013 4.338 4.338-1.013a.62.62 0 0 1 .441.064A9.7 9.7 0 0 0 12 21.75c5.385 0 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25m-7.092.068a12 12 0 0 0-2.59 2.59l.909.664a11 11 0 0 1 2.345-2.345zm14.184 0-.664.909a11 11 0 0 1 2.345 2.345l.909-.664a12 12 0 0 0-2.59-2.59M1.742 5.77A12 12 0 0 0 .34 9.152l1.094.268a10.8 10.8 0 0 1 1.269-3.066zm20.516 0-.961.584a10.8 10.8 0 0 1 1.27 3.066l1.093-.268a12 12 0 0 0-1.402-3.383M.138 10.168A12 12 0 0 0 0 12q0 .934.139 1.83l1.111-.17A11 11 0 0 1 1.125 12q0-.848.125-1.66zm23.723.002-1.111.17q.125.812.125 1.66c0 .848-.042 1.12-.125 1.66l1.111.172a12.1 12.1 0 0 0 0-3.662M1.434 14.58l-1.094.268a12 12 0 0 0 .96 2.591l-.265 1.14 1.096.255.36-1.539-.188-.365a10.8 10.8 0 0 1-.87-2.35m21.133 0a10.8 10.8 0 0 1-1.27 3.067l.962.584a12 12 0 0 0 1.402-3.383zm-1.793 3.848a11 11 0 0 1-2.345 2.345l.664.909a12 12 0 0 0 2.59-2.59zm-19.959 1.1L.357 21.48a1.8 1.8 0 0 0 2.162 2.161l1.954-.455-.256-1.095-1.953.455a.675.675 0 0 1-.81-.81l.454-1.954zm16.832 1.769a10.8 10.8 0 0 1-3.066 1.27l.268 1.093a12 12 0 0 0 3.382-1.402zm-10.94.213-1.54.36.256 1.095 1.139-.266c.814.415 1.683.74 2.591.961l.268-1.094a10.8 10.8 0 0 1-2.35-.869zm3.634 1.24-.172 1.111a12.1 12.1 0 0 0 3.662 0l-.17-1.111q-.812.125-1.66.125a11 11 0 0 1-1.66-.125" fill="currentColor"/></svg>',
  platformLabel: "Web · Private Encrypted Messenger",
  category: "Security",
  tags: ["security", "privacy", "messaging", "light", "cobalt", "sky-blue", "nonprofit"],
  shortTagsZh: ["加密通信", "粉蓝亮白", "亲和重磅", "非营利风"],
  shortTagsEn: ["E2EE Chat", "Sky & Cobalt", "Bold Inter", "Nonprofit"],
  goodForZh: ["通信应用站", "公益隐私页", "消费安全站", "协议文档页"],
  goodForEn: ["Messaging Apps", "Privacy Orgs", "Consumer Trust", "Protocol Docs"],
  notForZh: ["暗黑运维台", "奢华电商站", "重度仪表盘"],
  notForEn: ["Dark Ops UIs", "Luxury Shops", "Dense BI Apps"],
  summaryZh:
    "以粉天蓝（#9DBBF8）、雾青（#A5CAD5）与浅灰（#F6F6F6）构成亲和友善的非营利安全视觉，配搭 800 字重 Inter 大标题、钴蓝（#2C6BED）强调色与深炭灰紫页脚（#3C3744），彻底打破隐私软件的冰冷恐惧感。",
  summaryEn:
    "Friendly nonprofit privacy design built on powder sky blue (#9DBBF8), soft mist teal (#A5CAD5), and light gray (#F6F6F6), pairing heavy 800-weight Inter headlines with cobalt (#2C6BED) accents and a muted charcoal-plum footer (#3C3744).",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "InterVariable",
    body: "InterVariable",
    mono: "JetBrains Mono",
    tracking: "0em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "friendly-sky-cobalt-privacy-messenger",
  ctaLabel: "Get Signal",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F6",
    elevated: "#EDF6FB",
    border: "#D9DFE8",
    ink: "#1B1B1B",
    muted: "#404654",
    accent: "#2C6BED",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1E1C24",
    surface: "#2C2833",
    elevated: "#3C3744",
    border: "#524C5C",
    ink: "#F6F6F6",
    muted: "#C6C2CE",
    accent: "#6B9BF5",
    accentFg: "#111622"
  },
  rules: [
    "Replace intimidating dark cyber imagery with calm pastel blocks (#9DBBF8 sky blue, #A5CAD5 mist teal) paired with crisp #FFFFFF and #F6F6F6 neutral surfaces.",
    "Set headings in bold 800-weight Inter (#1B1B1B) at 60px / 40px / 28px so core privacy promises feel plainspoken, warm, and immediately scannable.",
    "Keep interactive emphasis disciplined with Signal cobalt (#2C6BED) strictly for outline donate actions, brand marks, and inline technical documentation links.",
    "Close every page with the muted charcoal-plum (#3C3744) 4-column directory footer to ground the airy light layout."
  ],
  rulesZh: [
    "摒弃阴冷暗黑骇客隐喻，改用明朗温和的粉天蓝（#9DBBF8）与雾青色（#A5CAD5）色块配合纯白及浅灰（#F6F6F6）画布。",
    "各级标题统一采用 800 重磅字重 Inter（60px / 40px / 28px，#1B1B1B），令隐私主张直白亲切且易读。",
    "钴蓝（#2C6BED）严格克制地用于品牌标、描边捐赠按钮与技术文档文字链接，避免高饱和铺屏。",
    "全站以沉稳深炭灰紫（#3C3744）四列目录页脚收口，稳固轻盈明亮的整体页面重心。"
  ],
  antiAiRulesEn: [
    "NEVER render Signal's approachable brand in dark neon hacker grids, padlocks, or glowing shield clichés.",
    "NEVER swap the disciplined flat pastel surfaces (#9DBBF8 / #A5CAD5) for loud rainbow gradients.",
    "NEVER cram promotional upsell banners, pricing tiers, or popups onto the clean nonprofit homepage.",
    "NEVER dilute the technical docs page with marketing fluff; preserve the quiet hairline-separated protocol list."
  ],
  antiAiRulesZh: [
    "严禁把亲和的 Signal 包装成暗黑霓虹黑客网格、巨型挂锁或发光盾牌套路。",
    "严禁把平涂柔和的粉蓝/雾青色块替换成喧宾夺主的彩虹渐变。",
    "严禁在洁净的非营利首页塞入促销横幅、付费套餐墙或弹窗。",
    "严禁在技术文档页掺入营销口号，保持极简细线分隔的密码学规范目录质感。"
  ],
  scraped: signalOrgScrapedData
};
