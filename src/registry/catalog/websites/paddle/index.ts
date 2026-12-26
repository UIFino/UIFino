import type { CatalogBrandSpec } from "@/core/design-md";
import { paddleScrapedData } from "./scraped";

export const paddleSpec: CatalogBrandSpec = {
  id: "paddle",
  slug: "paddle.com",
  siteUrl: "https://www.paddle.com",
  name: "Paddle",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/paddle/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 175 51" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M62.199 39.4662V35.0577H62.0961C60.1167 38.491 56.4041 40.1818 52.5426 40.1818C44.1105 40.1818 37.6061 33.9267 37.6061 25.3693C37.6061 16.8119 44.0074 10.303 52.5426 10.303C56.301 10.303 60.0137 11.8379 62.0961 15.0692H62.199V11.0704H67.4849V39.4662H62.199ZM52.5483 15.173C46.9593 15.173 42.8919 19.7835 42.8919 25.3231C42.8919 30.8626 47.108 35.3174 52.4968 35.3174C57.8857 35.3174 62.302 30.8049 62.302 25.3231C62.302 19.8413 58.2861 15.173 52.5483 15.173Z" fill="currentColor"/><path d="M95.0945 39.4709V35.4454H94.9921C92.6691 38.7025 88.9888 40.1818 85.104 40.1818C76.7324 40.1818 70.5758 33.8687 70.5758 25.4625C70.5758 17.0563 76.6301 10.4908 85.104 10.4908C88.6367 10.4908 92.368 11.867 94.5895 14.7167H94.6902V0H99.9394V39.4709H95.0945ZM85.4106 15.3304C79.8617 15.3304 75.8238 19.9119 75.8238 25.4166C75.8238 30.9214 80.0094 35.348 85.3596 35.348C90.7096 35.348 95.0945 30.8639 95.0945 25.4166C95.0945 19.9692 91.1072 15.3304 85.4106 15.3304Z" fill="currentColor"/><path d="M127.981 39.4709V35.4454H127.877C125.512 38.7025 121.767 40.1818 117.813 40.1818C109.295 40.1818 103.03 33.8687 103.03 25.4625C103.03 17.0563 109.191 10.4908 117.813 10.4908C121.409 10.4908 125.207 11.867 127.465 14.7167H127.569V0H132.909V39.4709H127.981ZM118.126 15.3304C112.479 15.3304 108.37 19.9119 108.37 25.4166C108.37 30.9214 112.631 35.348 118.075 35.348C123.519 35.348 127.981 30.8639 127.981 25.4166C127.981 19.9692 123.923 15.3304 118.126 15.3304Z" fill="currentColor"/><path d="M137.545 39.1515V0H142.697V39.1515H137.545Z" fill="currentColor"/><path d="M34.5152 25.1598C34.5152 33.3314 27.8894 39.9649 19.6964 40.0167H13.5662V50.9999H8.24242V35.1734H19.6964C25.2045 35.1218 29.6582 30.6573 29.6582 25.1598C29.6582 19.6624 25.2045 15.1978 19.6964 15.1461H8.24242V10.303H19.6964C27.8894 10.3545 34.5152 16.9883 34.5152 25.1598Z" fill="currentColor"/><path d="M8.49991 17C8.51217 21.6945 12.3128 25.5001 17 25.5001C12.3128 25.5001 8.51217 29.3055 8.49991 34C8.48783 29.3055 4.68717 25.5001 0 25.5001C4.68717 25.5001 8.48783 21.6945 8.49991 17Z" fill="currentColor"/><path d="M160.263 10.303C168.52 10.303 174.636 16.9145 174.636 24.9049C174.636 25.776 174.586 26.6991 174.482 27.5703V27.5761H151.089C152.162 31.9839 155.726 35.3125 160.366 35.3125C163.387 35.3125 166.325 33.8201 167.976 31.3036H173.416C171.113 36.6716 166.055 40.1818 160.161 40.1818C152.111 40.1818 145.788 33.1606 145.788 25.2165C145.788 17.2723 152.008 10.303 160.263 10.303ZM160.212 15.1779C155.628 15.1779 151.392 18.8183 151.089 23.4799H169.335C169.032 18.8183 164.796 15.178 160.212 15.1779Z" fill="currentColor"/></svg>',
  platformLabel: "Web · SaaS Billing & MoR",
  category: "Fintech",
  tags: ["fintech", "light", "editorial-serif", "warm-stone", "yellow-accent"],
  shortTagsZh: ["桌面网站", "金融支付", "暖灰衬线", "明黄点缀"],
  shortTagsEn: ["Website", "Fintech", "Warm Serif", "Yellow Pop"],
  goodForZh: ["订阅计费", "跨境收款", "透明定价", "税务合规"],
  goodForEn: ["SaaS Billing", "Merchant of Record", "Fee Pricing", "Global Checkout"],
  notForZh: ["冷峻科技", "暗黑游戏", "社交资讯"],
  notForEn: ["Cyberpunk Dark", "Gaming Portals", "News Feeds"],
  summaryZh:
    "以温润暖瓷白（#F9F8F7）与燕麦石色（#EBE7DF）构筑出版级视觉底板，采用 64px Serrif Condensed 窄体衬线标题配 10px 圆角深炭按钮与高反差 #FFD400 电光黄转化横幅，在严谨的全球订阅收款与税务合规产品中注入极强品牌温度与辨识度。",
  summaryEn:
    "Grounds global SaaS billing in warm porcelain (#F9F8F7) and oatmeal stone (#EBE7DF) surfaces, pairing 64px Serrif Condensed display type and 10px charcoal CTAs with high-contrast #FFD400 electric-yellow focal banners.",
  openFontAlt: "Instrument Serif + Inter + JetBrains Mono",
  fonts: {
    display: "Serrif Condensed",
    body: "Inter Variable",
    mono: "ui-monospace",
    tracking: "-0.01em",
    serif: true
  },
  radiusScale: ["8px", "10px", "16px", "9999px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "warm-editorial-fintech",
  ctaLabel: "Book a demo",
  light: {
    canvas: "#F9F8F7",
    surface: "#EBE7DF",
    elevated: "#E4E1D1",
    border: "#D9D3C9",
    ink: "#1C1A15",
    muted: "#57534A",
    accent: "#FFD400",
    accentFg: "#1C1A15"
  },
  dark: {
    canvas: "#1C1A15",
    surface: "#26231D",
    elevated: "#322E26",
    border: "#47453E",
    ink: "#F9F8F7",
    muted: "#B8B0A0",
    accent: "#FFD400",
    accentFg: "#1C1A15"
  },
  rules: [
    "Anchor the light canvas on warm porcelain (#F9F8F7) and layer product modules in #EBE7DF oatmeal stone cards with 16px corners rather than cold clinical blue-grays.",
    "Reserve electric yellow (#FFD400) strictly for high-signal callouts (LAUNCH badge, button arrow chips, closing CTA banner) and ALWAYS pair it with #1C1A15 charcoal ink (>= 12:1 contrast).",
    "Set hero and section display titles in regular 400-weight condensed serif (64px/1.00, -0.01em tracking) contrasted against clean 14px Inter Variable UI copy.",
    "Embed dark charcoal checkout and MRR analytics interfaces (#0E1414) inside light oatmeal cards to create immediate focal depth without heavy outer drop-shadows."
  ],
  rulesZh: [
    "浅色画布坚持暖瓷白（#F9F8F7）配 #EBE7DF 暖燕麦色 16px 圆角大卡，彻底区别于冷冰冰的传统银行蓝灰体系。",
    "电光黄（#FFD400）仅克制地用于 LAUNCH 标、按钮箭头块与文末转化横幅，且前景文字一律强制配 #1C1A15 深炭墨（12:1 超高对比）。",
    "大标题采用 400 常规字重窄体衬线体（64px / 1.00 紧行高），与干净精炼的 14px Inter Variable 正文形成鲜明节奏。",
    "在浅燕麦卡片内嵌入深炭黑（#0E1414）结账弹窗与 MRR 指标实景图，以明暗反差自然建立焦点而无需堆砌浓重外阴影。"
  ],
  antiAiRulesEn: [
    "NEVER put white text on Paddle's bright #FFD400 electric yellow surfaces—always use deep #1C1A15 charcoal ink.",
    "NEVER swap the warm #F9F8F7 / #EBE7DF porcelain-oatmeal stone system for sterile #FFFFFF + neon purple fintech gradients.",
    "NEVER replace 400-weight condensed editorial serif headlines with generic bold geometric sans headings.",
    "NEVER round Paddle's tailored 10px rectangular action buttons into generic bubbly full-pill buttons everywhere."
  ],
  antiAiRulesZh: [
    "严禁在亮眼电光黄（#FFD400）背景上使用白色文字，必须配 #1C1A15 深炭黑字保证阅读锐利。",
    "严禁用冰冷纯白加霓虹蓝紫金融渐变破坏暖瓷白（#F9F8F7）与燕麦石色（#EBE7DF）的温润编辑质感。",
    "严禁把 400 常规字重窄体衬线标题替换成千篇一律的粗黑无衬线体。",
    "严禁把 10px 克制微圆角操作按钮全盘改成臃肿的全圆角气泡胶囊按钮。"
  ],
  scraped: paddleScrapedData
};
