import type { CatalogBrandSpec } from "@/core/design-md";
import { kitEmailScrapedData } from "./scraped";

export const kitEmailSpec: CatalogBrandSpec = {
  id: "kit-email",
  slug: "kit.com",
  siteUrl: "https://kit.com",
  name: "Kit",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/kit-email/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 54 25" fill="currentColor"><path d="M14.5613 10.2933C21.1027 11.5593 23.1331 17.615 23.1867 23.7057C23.1879 23.8427 23.0772 23.9546 22.9402 23.9546H14.7058C14.5699 23.9546 14.4593 23.8449 14.4586 23.7088C14.4339 18.9834 13.6683 14.8134 8.9861 14.6334C8.84642 14.6282 8.73002 14.74 8.73002 14.8799V23.7081C8.73002 23.8442 8.61962 23.9546 8.48354 23.9546H0.247457C0.111377 23.9546 0.000976562 23.8444 0.000976562 23.7081V1.2136C0.000976562 1.07752 0.111377 0.967121 0.247457 0.967121H8.48354C8.61962 0.967121 8.73002 1.07752 8.73002 1.2136V9.64C8.73002 9.76504 8.8313 9.86632 8.95634 9.86632C9.05546 9.86632 9.14354 9.80176 9.17234 9.70672C11.2939 2.758 15.2561 1.0108 21.69 0.967841C21.8266 0.966881 21.9384 1.07776 21.9384 1.21432V9.61984C21.9384 9.75592 21.828 9.86632 21.6919 9.86632H14.6026C14.4835 9.86632 14.3871 9.9628 14.3871 10.0818C14.3871 10.185 14.4603 10.2738 14.5613 10.2933ZM37.1088 15.5608V10.1128C37.1088 9.97672 37.2192 9.86632 37.3553 9.86632H43.416C43.5353 9.86632 43.632 9.7696 43.632 9.65032C43.632 9.54688 43.5583 9.45832 43.4568 9.4384C38.7149 8.49784 36.5259 5.76808 36.4503 1.21384C36.4481 1.07848 36.5568 0.967121 36.6919 0.967121H45.5914C45.7275 0.967121 45.8379 1.07752 45.8379 1.2136V5.05024C45.8379 5.18632 45.9483 5.29672 46.0843 5.29672H51.1872C51.3233 5.29672 51.4337 5.40712 51.4337 5.5432V9.61984C51.4337 9.75592 51.3233 9.86632 51.1872 9.86632H46.0843C45.9483 9.86632 45.8379 9.97672 45.8379 10.1128V14.5072C45.8379 16.0598 46.7897 16.5717 48.0555 16.5717C50.0391 16.5717 51.9958 15.6779 52.7806 15.2728C52.9447 15.1881 53.1399 15.3074 53.1399 15.4919V22.3329C53.1399 22.5155 53.0391 22.6835 52.8773 22.7687C52.1026 23.1762 49.7074 24.3062 46.9673 24.3062C41.3321 24.3066 37.1088 22.0094 37.1088 15.5608ZM25.524 23.7081V10.1123C25.524 9.97624 25.6344 9.86584 25.7705 9.86584H34.0066C34.1427 9.86584 34.2531 9.97624 34.2531 10.1123V23.7081C34.2531 23.8442 34.1427 23.9546 34.0066 23.9546H25.7705C25.6344 23.9546 25.524 23.8444 25.524 23.7081ZM25.0577 4.4968C25.0577 6.81088 26.6919 8.68696 29.8315 8.68696C32.9712 8.68696 34.6054 6.81088 34.6054 4.4968C34.6054 2.18272 32.971 0.306641 29.8315 0.306641C26.6919 0.306641 25.0577 2.18272 25.0577 4.4968Z"/></svg>',
  platformLabel: "Web · Creator Email Marketing",
  category: "Content & Community",
  tags: ["dark-hero", "sky-blue", "warm-paper", "creator", "email-marketing"],
  shortTagsZh: ["桌面网站", "内容社区", "深炭配天蓝", "创作者营销"],
  shortTagsEn: ["Website", "Content & Community", "Charcoal & Sky", "Creator Marketing"],
  goodForZh: ["创作者营销", "自动化漏斗", "邮件订阅台", "品牌升级站"],
  goodForEn: ["Creator Platforms", "Email Automation", "Newsletter Growth", "Rebrand Showcases"],
  notForZh: ["极简黑白稿", "纯代码文档", "重数据金融"],
  notForEn: ["Monochrome Docs", "CLI References", "Dense Financial BI"],
  summaryZh:
    "品牌焕新后的高质感创作者营销美学：深海炭黑首屏（#0E1116）托起 80px/500 KitSans 紧行高大标与明快天蓝深字主钮（#44B1FF + #1E1E1E），向下流畅切换至纯白互动演示与 #F2EFE9 暖石纸面套餐对比区。",
  summaryEn:
    "Post-rebrand creator-marketing craft: deep charcoal hero (#0E1116) pairing tight 80px/500 KitSans display headlines with dark-ink sky-blue CTAs (#44B1FF + #1E1E1E), flowing into crisp white automation stages and #F2EFE9 warm-paper pricing.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "KitSansFont",
    body: "Libre Franklin",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-saas",
  ctaLabel: "Start free trial",
  light: {
    canvas: "#FFFFFF",
    surface: "#F2EFE9",
    elevated: "#E7E2D9",
    border: "#D8D2C8",
    ink: "#1E1E1E",
    muted: "#5C5852",
    accent: "#44B1FF",
    accentFg: "#1E1E1E"
  },
  dark: {
    canvas: "#0E1116",
    surface: "#181B20",
    elevated: "#242830",
    border: "#323741",
    ink: "#F7F6F3",
    muted: "#A3A7B0",
    accent: "#44B1FF",
    accentFg: "#0E1116"
  },
  rules: [
    "Pair the bright sky-blue (#44B1FF) primary CTA exclusively with deep charcoal ink (#1E1E1E / #0E1116) for >7:1 readability—never pure white text.",
    "Anchor top-of-funnel drama in a deep dark-navy charcoal hero (#0E1116) and closing #1E1E1E footer while alternating white and #F2EFE9 warm-paper content bands in between.",
    "Set hero headlines in medium-weight 500 KitSans (Plus Jakarta Sans fallback) at 80px with an ultra-tight 0.95 line-height.",
    "Reserve deep plum (#4B2354) and soft violet strictly for visual automation canvases and the highlighted Creator pricing tier."
  ],
  rulesZh: [
    "标志性明快天蓝主按钮（#44B1FF）必须严格搭配深炭黑文字（#1E1E1E / #0E1116）保证 7:1 以上高可读性，严禁配白字融底。",
    "首尾以深海炭黑首屏（#0E1116）与稳重 #1E1E1E 页脚压阵，中段在纯白界面演示与 #F2EFE9 暖石纸面间轻盈交替。",
    "主标题采用 80px/500 中等字重 KitSans（开源平替 Plus Jakarta Sans）配 0.95 紧凑行高，兼具出版质感与现代亲和力。",
    "深梅紫（#4B2354）与淡薰衣草紫精准用于可视化自动化演示区与主推 Creator 套餐卡头，强化视觉焦点。"
  ],
  antiAiRulesEn: [
    "NEVER place white text on Kit's bright #44B1FF sky-blue buttons—dark charcoal #1E1E1E ink is essential to the brand system.",
    "NEVER keep the entire site monotonous dark mode; Kit's rhythm relies on dark bookends framing sunlit white and #F2EFE9 warm-paper bands.",
    "NEVER replace real documentary creator portraits with generic stock avatars or glossy AI 3D cartoons.",
    "NEVER bloat the clean 8px-radius buttons into neon-bordered glowing capsules."
  ],
  antiAiRulesZh: [
    "严禁在 #44B1FF 亮天蓝按钮上放置白色文字导致低对比融底，必须坚持深炭黑字色。",
    "严禁把整站做成单调全黑暗夜风，Kit 的独特韵律在于深色首尾与纯白/#F2EFE9 暖石纸面的节奏切换。",
    "严禁用千篇一律的 AI 3D 卡通人物替换纪实风格的真实创作者肖像墙。",
    "严禁把克制利落的 8px 圆角主按钮改造成带霓虹发光描边的浮夸胶囊。"
  ],
  scraped: kitEmailScrapedData
};
