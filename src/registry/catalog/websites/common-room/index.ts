import type { CatalogBrandSpec } from "@/core/design-md";
import { commonRoomScrapedData } from "./scraped";

export const commonRoomSpec: CatalogBrandSpec = {
  id: "common-room",
  slug: "commonroom.io",
  siteUrl: "https://www.commonroom.io",
  name: "Common Room",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/common-room/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 101 101" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M95.6776 39.1696L61.0833 4.57502C55.0841 -1.42426 45.2707 -1.42426 39.2715 4.57502L4.67716 39.1696C-1.32207 45.1688 -1.32207 54.9823 4.67716 60.9816L39.2715 95.5761C45.2707 101.575 55.0896 101.575 61.0889 95.5761L95.6832 60.9816C101.677 54.9823 101.677 45.1688 95.6776 39.1696ZM64.1191 64.0173L50.1802 77.9564L22.3023 50.0783L50.1802 22.2003L64.1191 36.1393L50.1802 50.0783L64.1191 64.0173Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Buyer Intelligence",
  category: "Enterprise",
  tags: ["enterprise", "gtm", "mint", "suisse-intl", "light"],
  shortTagsZh: ["企业服务", "买方情报", "嫩薄荷底", "瑞士排版"],
  shortTagsEn: ["Enterprise", "GTM Signals", "Fresh Mint", "Swiss Grid"],
  goodForZh: ["增长情报官网", "客户数据平台", "清晰多档定价", "极简帮助中心"],
  goodForEn: ["GTM Intelligence", "Buyer Signal SaaS", "Clear Pricing Grids", "Docs Help Centers"],
  notForZh: ["暗黑电竞站", "高奢时尚页", "节日促销页"],
  notForEn: ["Dark Esports Sites", "Luxury Lookbooks", "Flash-Sale Pages"],
  summaryZh:
    "以舒缓嫩薄荷（#D1F3DD）与浅鼠尾灰（#ECF4F0）替代千篇一律的科技紫蓝，配纯净白（#FFFFFF）主画布、瑞士国际主义紧凑 Suisse Intl 排版、翡翠绿（#1BC88C）微焦点及干脆纯黑（#000000）页脚与主按钮，呈现清爽理性的企业增长美学。",
  summaryEn:
    "Trades tired SaaS purple for calming fresh-mint (#D1F3DD) and soft sage (#ECF4F0) zones on crisp white (#FFFFFF), sharpened by Swiss-inspired Suisse Intl type, #1BC88C emerald details, and stark #000000 buttons and footer.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Suisse Intl",
    body: "Suisse Intl",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "mint-swiss-buyer-intel",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#ECF4F0",
    elevated: "#D1F3DD",
    border: "#D2E3DA",
    ink: "#1E2220",
    muted: "#53635C",
    accent: "#0F7E58",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C120F",
    surface: "#151F1B",
    elevated: "#1E2E27",
    border: "#2D4238",
    ink: "#F4F8F6",
    muted: "#9FB2A9",
    accent: "#1BC88C",
    accentFg: "#062118"
  },
  rules: [
    "Anchor 80%+ of the viewport in crisp #FFFFFF, soft sage (#ECF4F0), and fresh mint (#D1F3DD) so the page reads airy, calm, and unmistakably Swiss.",
    "Ground primary CTAs and the closing footer in uncompromising #000000 pure black for crisp structural contrast against pastel mint bands.",
    "Set H1 (50px bold) and H3 (26px) with tight -0.025em tracking and restrained 1.04–1.15 line-height, using clean 1px 10%-black borders rather than drop-shadows.",
    "Pair bright emerald (#1BC88C) dark-mode CTAs strictly with #062118 ink (> 8:1 contrast), and darken light-mode emerald fills to #118A61 with white text."
  ],
  rulesZh: [
    "保持 80% 以上面积在纯净白（#FFFFFF）、浅鼠尾灰（#ECF4F0）与嫩薄荷（#D1F3DD）之间转换，塑造通透舒朗的瑞士网格气质。",
    "主行动按钮与收尾页脚果断采用纯黑（#000000），在粉嫩薄荷底色上建立利落干脆的视觉锚点。",
    "大标题（50px 粗体）与卡片标题（26px）收紧至 -0.025em 字距，用 1px 10% 黑细线替代厚重投影。",
    "亮翡翠绿（#1BC88C）暗色按钮必须配深松黑字（#062118）；浅色模式按钮加深为 #118A61 配纯白字确保无障碍可读。"
  ],
  antiAiRulesEn: [
    "NEVER swap Common Room's signature fresh-mint palette for generic blue-violet SaaS gradients.",
    "NEVER put white text directly over bright #1BC88C emerald; use #062118 dark ink or #118A61 darkened background.",
    "NEVER inflate subtle 1px hairline cards into heavily shadowed floating glassmorphic boxes.",
    "NEVER clutter the crisp black sitemap footer with oversized newsletter popups or neon badge clutter."
  ],
  antiAiRulesZh: [
    "严禁把极具辨识度的嫩薄荷与纯黑对比配色改涂成泛滥的蓝紫渐变 SaaS 模板。",
    "严禁在亮翡翠绿（#1BC88C）上直接放置白色文字，必须改用 #062118 深字或加深为 #118A61 背景。",
    "严禁给简洁的 1px 细线卡片叠加厚重发脏投影或夸张毛玻璃发光效果。",
    "严禁在极简纯黑五栏页脚堆砌臃肿营销弹窗或刺眼彩色徽章。"
  ],
  scraped: commonRoomScrapedData
};
