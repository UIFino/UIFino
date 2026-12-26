import type { CatalogBrandSpec } from "@/core/design-md";
import { orbBillingScrapedData } from "./scraped";

export const orbBillingSpec: CatalogBrandSpec = {
  id: "orb-billing",
  slug: "withorb.com",
  siteUrl: "https://www.withorb.com",
  name: "Orb",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/orb-billing/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 64 30" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M45.1824 8.48875C47.0936 7.11415 49.4134 6.30627 51.9375 6.30627C58.3802 6.30627 63.6088 11.6117 63.6088 18.1592C63.6088 24.7066 58.3802 30.0121 51.9375 30.0121C49.4254 30.0121 47.0936 29.2042 45.1824 27.8296V29.6383H39.6052V0H45.1824V8.48875ZM51.613 11.4791C47.983 11.4791 45.0502 14.4574 45.0502 18.1471C45.0502 21.8368 47.983 24.8151 51.613 24.8151C55.243 24.8151 58.1758 21.8368 58.1758 18.1471C58.1758 14.4574 55.243 11.4791 51.613 11.4791Z"/><path d="M38.235 6.65594V12.3231H30.7707C30.4823 12.3231 30.2419 12.5643 30.2419 12.8537V29.6262H24.6647V14.6383C24.6647 10.2251 28.1865 6.65594 32.5256 6.65594H38.235Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M11.6472 6.29422C18.0778 6.29422 23.2944 11.5997 23.2944 18.1471C23.2944 24.6945 18.0778 30 11.6472 30C5.2166 30 0 24.6945 0 18.1471C0 11.5997 5.2166 6.29422 11.6472 6.29422ZM11.6472 11.4791C8.01721 11.4791 5.07236 14.4695 5.07236 18.1592C5.07236 21.8489 8.01721 24.8392 11.6472 24.8392C15.2772 24.8392 18.222 21.8489 18.222 18.1592C18.222 14.4695 15.2772 11.4791 11.6472 11.4791Z"/></svg>',
  platformLabel: "Web · Usage Billing",
  category: "Fintech",
  tags: ["fintech", "light", "editorial", "serif", "oat-paper", "billing"],
  shortTagsZh: ["桌面网站", "金融支付", "燕麦衬线", "用量计费"],
  shortTagsEn: ["Website", "Fintech", "Oat Serif", "Usage Billing"],
  goodForZh: ["计费平台站", "企业财务页", "软件定价页", "编辑风金融"],
  goodForEn: ["Usage Billing Platforms", "AI Monetization", "SaaS Pricing Pages", "Editorial Fintech"],
  notForZh: ["暗黑游戏", "促销电商", "高饱和潮玩"],
  notForEn: ["Dark Gaming", "Promo E-Commerce", "Neon Pop Apps"],
  summaryZh:
    "跳脱冷冰冰的蓝白财务模板，采用温润燕麦纸底色（#FBF8F0）、纤细人文衬线标题（ABC Marist → Newsreader）、复古木刻山脊版画与浓缩咖啡深墨线框按钮，文末以柔和鼠尾草绿淡雾收尾，营造书卷质感现代计费官网。",
  summaryEn:
    "Replaces sterile blue-white finance clichés with warm #FBF8F0 oat paper, delicate ABC Marist (Newsreader) serif headlines, woodcut mountain engravings, crisp #130F0B hairline buttons, and a gentle sage-mint closing wash.",
  openFontAlt: "Newsreader + Inter + IBM Plex Mono",
  fonts: {
    display: "abcMarist",
    body: "abcDiatype",
    mono: "abcDiatypeSemiMono",
    tracking: "-0.01em",
    serif: true
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "editorial-oat-usage-billing",
  ctaLabel: "Contact Sales",
  light: {
    canvas: "#FBF8F0",
    surface: "#FFFFFF",
    elevated: "#F0ECE1",
    border: "#DDD6C7",
    ink: "#130F0B",
    muted: "#5B5448",
    accent: "#130F0B",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#130F0B",
    surface: "#1E1914",
    elevated: "#2B241D",
    border: "#3B3229",
    ink: "#FBF8F0",
    muted: "#B3A99A",
    accent: "#BCE4CA",
    accentFg: "#130F0B"
  },
  rules: [
    "Wash primary marketing bands in warm #FBF8F0 oat paper alternating with crisp #FFFFFF comparison tables and cards.",
    "Pair fine-weight editorial serif display titles (72px H1, 52px H2) with clean Inter body prose and wide-tracked uppercase IBM Plex Mono eyebrows.",
    "Use razor-clean 1px #130F0B solid and outlined buttons at 8px radius with zero drop shadows instead of loud neon accents.",
    "Introduce color sparingly via delicate woodcut engravings and a soft #BCE4CA sage-mint wash strictly for the closing conversion band."
  ],
  rulesZh: [
    "主画布大面积铺设 #FBF8F0 温润燕麦纸底色，与 #FFFFFF 纯白功能对比表和卡片自然交替，传递编辑级财务信任。",
    "72px 首屏大标题与 52px 章节标题选用纤细人文衬线（开源平替 Newsreader），搭配 Inter 正文与宽字距 IBM Plex Mono 大写眉标。",
    "所有主次操作按钮坚持 1px #130F0B 深墨实心/线框与 8px 圆角，摒弃多余阴影与刺眼荧光色。",
    "彩色仅通过木刻版画山脊与文末 #BCE4CA 鼠尾草淡绿转化横幅轻盈点缀，绝不喧宾夺主。"
  ],
  antiAiRulesEn: [
    "NEVER swap Orb's tactile #FBF8F0 oat paper and serif grace for sterile pure-white backgrounds with purple SaaS gradients.",
    "NEVER drop heavy box-shadows under pricing tier cards; rely on crisp 1px #DDD6C7 borders and open whitespace.",
    "NEVER make serif display headlines chunky 700–800 bold weights; light editorial regularity is Orb's signature.",
    "NEVER add floating 3D coins or glossy glassmorphism dashboards over the woodcut hero illustration."
  ],
  antiAiRulesZh: [
    "严禁用惨白底配紫蓝渐变替换 Orb 标志性的 #FBF8F0 燕麦纸质感与人文衬线书卷气。",
    "严禁在定价卡片或对比表格下堆叠厚重投影，坚持 1px #DDD6C7 细线与纸面呼吸感。",
    "严禁将衬线主标题加粗至 700～800 笨重字重，保持优雅克制的 400 常规字重。",
    "严禁在版画山脊主视觉上叠加悬浮 3D 硬币或花哨毛玻璃仪表盘特效。"
  ],
  scraped: orbBillingScrapedData
};
