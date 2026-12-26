import type { CatalogBrandSpec } from "@/core/design-md";
import { hardcoverScrapedData } from "./scraped";

export const hardcoverSpec: CatalogBrandSpec = {
  id: "hardcover",
  slug: "hardcover.app",
  siteUrl: "https://hardcover.app",
  name: "Hardcover",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/hardcover/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 40 40"><path d="M12.8889 32.5982C12.666 31.7661 13.1598 30.9108 13.9919 30.6879L30.2971 26.3189C31.1292 26.096 31.9845 26.5898 32.2075 27.4219L32.8739 29.9089C33.1711 31.0183 32.5127 32.1587 31.4033 32.456L18.1113 36.0176C15.8924 36.6121 13.6116 35.2953 13.0171 33.0764L12.8889 32.5982Z" fill="#4F46E5"></path><path d="M7.62314 12.946C7.05137 10.8121 8.3177 8.61876 10.4516 8.04699L16.8851 32.0571L13.0214 33.0924L7.62314 12.946Z" fill="#4F46E5"></path><path d="M29.3358 24.432L31.2677 23.9144L32.3584 27.985C32.6443 29.052 32.0111 30.1486 30.9442 30.4345L29.3358 24.432Z" fill="#4338CA"></path><path d="M26.4446 5.91475C26.1474 4.80529 25.007 4.14688 23.8975 4.44416L10.5286 8.02636C9.41911 8.32364 8.7607 9.46403 9.05798 10.5735L14.9532 32.5748L22.6461 30.5135C23.1986 30.3654 23.5265 29.7975 23.3785 29.245C23.2304 28.6925 23.5583 28.1245 24.1108 27.9765L29.7949 26.4535C30.9043 26.1562 31.5628 25.0158 31.2655 23.9063L26.4446 5.91475Z" fill="#6366F1"></path><path d="M21.0947 11.2811C21.145 10.6645 21.9408 10.4512 22.2927 10.9601L22.442 11.1761C22.5512 11.3341 22.724 11.4365 22.9151 11.4565L23.2375 11.4902C23.838 11.553 24.0445 12.3235 23.5558 12.6781L23.2935 12.8685C23.138 12.9813 23.0395 13.1564 23.0239 13.3479L23.0026 13.6096C22.9523 14.2262 22.1564 14.4394 21.8046 13.9306L21.6553 13.7146C21.546 13.5566 21.3732 13.4542 21.1821 13.4342L20.8598 13.4005C20.2592 13.3377 20.0528 12.5672 20.5415 12.2126L20.8038 12.0222C20.9593 11.9094 21.0577 11.7343 21.0734 11.5428L21.0947 11.2811Z" fill="#312E81"></path><path d="M18.3031 16.3181C18.3533 15.7015 19.1492 15.4882 19.501 15.9971L20.5634 17.5337C20.6727 17.6917 20.8455 17.7941 21.0366 17.8141L22.9139 18.0104C23.5144 18.0732 23.7208 18.8436 23.2321 19.1983L21.7045 20.3069C21.549 20.4197 21.4506 20.5949 21.435 20.7863L21.2832 22.6482C21.2329 23.2649 20.4371 23.4781 20.0852 22.9692L19.0228 21.4327C18.9136 21.2747 18.7407 21.1722 18.5497 21.1522L16.6724 20.956C16.0719 20.8932 15.8654 20.1227 16.3541 19.7681L17.8817 18.6594C18.0372 18.5466 18.1357 18.3715 18.1513 18.18L18.3031 16.3181Z" fill="#312E81"></path><path d="M14.9532 32.5748C14.6571 31.4697 15.3129 30.3339 16.4179 30.0378L29.8719 26.4328L30.9441 30.4345L17.4902 34.0395C16.3851 34.3356 15.2493 33.6798 14.9532 32.5748Z" fill="#EEF2FF"></path></svg>',
  platformLabel: "Web · Social Reading Network",
  category: "Media",
  tags: ["media", "books", "social", "indigo", "serif", "community"],
  shortTagsZh: ["书友社交", "靛蓝精装", "立体按钮", "复古衬线"],
  shortTagsEn: ["Book Social", "Indigo Pop", "Serif Titles", "Tactile UI"],
  goodForZh: ["书单社区网", "影音记录站", "阅读追踪器", "文化社交页"],
  goodForEn: ["Book Networks", "Media Trackers", "List Curators", "Reader Clubs"],
  notForZh: ["硬件官网", "重度运维台", "霓虹加密站"],
  notForEn: ["Hardware Sites", "Ops Consoles", "Crypto DeFi"],
  summaryZh:
    "深度书友社交与阅读追踪典范：清爽 #FFFFFF / #F9FAFB 中性纸面将高饱和色彩留给真实书封，配以带物理底槽阴影的皇家靛蓝（#4F46E5）立体按钮，以及 Fraunces 平替的复古温润衬线标题，兼具图书馆秩序感与独立社区温度。",
  summaryEn:
    "Social book-discovery and reading-tracker benchmark letting real jacket artwork supply vivid color against quiet #FFFFFF / #F9FAFB surfaces, anchored by a tactile 3D-inset #4F46E5 indigo CTA and friendly Fraunces-style serif headings.",
  openFontAlt: "Fraunces + Inter + JetBrains Mono",
  fonts: {
    display: "new-spirit",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "0em",
    serif: true
  },
  radiusScale: ["6px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "indigo-tactile-social-bookshelf",
  ctaLabel: "Join Hardcover",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9FAFB",
    elevated: "#F3F4F6",
    border: "#D1D5DB",
    ink: "#1E2939",
    muted: "#545E6E",
    accent: "#4F46E5",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0F111A",
    surface: "#161926",
    elevated: "#1F2436",
    border: "#343B52",
    ink: "#EEF2FF",
    muted: "#A4B0C6",
    accent: "#818CF8",
    accentFg: "#0F111A"
  },
  rules: [
    "Keep chrome quiet on #FFFFFF and #F9FAFB neutral surfaces so colorful book jackets and reader avatars serve as the organic focal palette.",
    "Give the primary #4F46E5 indigo CTA subtle physical depth using inset top highlight and bottom bevel shadows evoking a tactile hardcover spine.",
    "Pair warm, approachable serif display headlines (Fraunces fallback for new-spirit) with crisp 14px Inter body copy for effortless catalog scanning.",
    "Constrain layout width to a cozy 1024px editorial column so book rows, prompts, and community reviews remain scannable."
  ],
  rulesZh: [
    "主界面坚持克制的 #FFFFFF 与 #F9FAFB 中性纸底，让丰富多彩的书籍封面与头像自然成为视觉主角。",
    "皇家靛蓝（#4F46E5）主按钮采用顶部高光与底部厚槽内阴影，呈现精装书脊般的物理按压质感。",
    "用温润亲切的复古衬线标题（Fraunces 平替 new-spirit）搭配清爽 14px Inter 正文，平衡书卷感与列表效率。",
    "核心内容版心收束在舒适的 1024px 宽度，避免书封墙与书评讨论过宽散乱。"
  ],
  antiAiRulesEn: [
    "NEVER flood the #F9FAFB reading canvas with loud indigo gradient blobs that compete with real book covers.",
    "NEVER flatten the signature inset-bevel primary button into a generic zero-depth SaaS rectangle.",
    "NEVER replace friendly serif headings with cold uppercase industrial grotesques.",
    "NEVER stretch book-review feeds wider than 1024–1120px on ultra-wide monitors."
  ],
  antiAiRulesZh: [
    "严禁在 #F9FAFB 干净底面上铺满刺眼靛蓝大渐变，抢走真实书籍封面的表现力。",
    "严禁抹平标志性的厚槽内阴影主按钮，使其退化为平庸无聊的扁平矩形。",
    "严禁将温和书卷衬线标题改成冰冷的全大写工业黑体。",
    "严禁在大屏下把书评与书单主栏无限拉宽超过 1024–1120px。"
  ],
  scraped: hardcoverScrapedData
};
