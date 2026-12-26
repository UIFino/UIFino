import type { CatalogBrandSpec } from "@/core/design-md";
import { gorgiasScrapedData } from "./scraped";

export const gorgiasSpec: CatalogBrandSpec = {
  id: "gorgias",
  slug: "gorgias.com",
  siteUrl: "https://www.gorgias.com",
  name: "Gorgias",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/gorgias/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 7 22 24" fill="none" aria-label="Gorgias"><path d="M24.0366 19.6383C23.5332 19.6383 23.0256 19.7009 22.5258 19.8245C22.4936 19.5498 22.4769 19.2727 22.4769 18.9998C22.4769 18.7269 22.4936 18.4522 22.5264 18.1751C23.0262 18.2987 23.5338 18.3614 24.0366 18.3614C25.9029 18.3614 27.6042 17.5033 28.371 16.1745C28.8656 15.3182 28.8762 14.3937 28.4021 13.572C27.9274 12.7497 27.1211 12.297 26.1316 12.297C25.2149 12.297 24.2075 12.7001 23.3685 13.403C22.4709 14.1548 21.8187 15.1748 21.4772 16.3585C21.218 16.2468 20.9748 16.1256 20.7384 15.9888C20.5007 15.8515 20.2744 15.7022 20.0487 15.5343C21.8409 13.6723 22.0283 11.3027 21.4341 9.86883C20.979 8.77239 20.0922 8.14355 18.9994 8.14355C17.9065 8.14355 17.0203 8.77239 16.5659 9.86883C16.2273 10.6858 16.1652 11.6843 16.3897 12.6816C16.628 13.735 17.1666 14.7186 17.9507 15.5338C17.7256 15.7022 17.4987 15.8515 17.2616 15.9888C17.0275 16.1238 16.7797 16.248 16.5235 16.3585C15.7621 13.7189 13.571 12.297 11.8678 12.297C10.8788 12.297 10.0726 12.7497 9.59788 13.5714C9.12371 14.3931 9.13447 15.3176 9.62954 16.1745C10.3963 17.5033 12.0983 18.3614 13.9645 18.3614C14.4673 18.3614 14.9744 18.2993 15.4742 18.1757C15.5065 18.4516 15.5226 18.7281 15.5226 18.9998C15.5226 19.2715 15.5065 19.5474 15.4736 19.8239C14.9738 19.7003 14.4661 19.6383 13.9633 19.6383C12.0971 19.6383 10.3957 20.4964 9.62894 21.8245C9.13447 22.6815 9.12371 23.6059 9.59788 24.4277C10.0726 25.2493 10.8788 25.7027 11.8684 25.7027C12.7851 25.7027 13.7925 25.2989 14.6322 24.5961C15.5291 23.8443 16.1813 22.8249 16.5229 21.6412C16.782 21.7523 17.0245 21.8741 17.261 22.0115C17.4975 22.1476 17.7292 22.3005 17.9507 22.4653C16.1586 24.3274 15.9717 26.6964 16.5665 28.1308C17.0209 29.2278 17.9077 29.8567 19 29.8567C20.0922 29.8561 20.9796 29.2272 21.4341 28.1308C21.7721 27.3138 21.8349 26.3154 21.6098 25.3181C21.372 24.2646 20.8334 23.2805 20.0487 22.4653C20.2714 22.2993 20.5031 22.1464 20.7384 22.0109C20.9748 21.8741 21.2174 21.7529 21.4766 21.6412C22.2374 24.2796 24.4284 25.7021 26.1316 25.7027C27.1205 25.7027 27.9268 25.2499 28.4009 24.4283C28.8756 23.6065 28.8644 22.6821 28.3698 21.8251C27.603 20.497 25.9029 19.6383 24.0366 19.6383ZM26.1304 13.7231C26.4642 13.7231 26.9175 13.8186 27.1815 14.2767C27.4455 14.7335 27.3021 15.1736 27.1355 15.4627C26.6344 16.3304 25.3379 16.9371 23.9835 16.9371C23.5948 16.9371 23.2036 16.8894 22.819 16.795C23.2622 15.2979 24.6273 13.7231 26.1304 13.7231ZM14.0165 16.9365C12.662 16.9371 11.3656 16.331 10.8645 15.4633C10.6979 15.1742 10.5546 14.7341 10.8185 14.2767C11.0825 13.8186 11.5358 13.7231 11.8696 13.7231C13.3727 13.7231 14.7379 15.2979 15.181 16.795C14.7964 16.8888 14.4052 16.9365 14.0165 16.9365ZM13.1553 23.8872C12.714 24.1416 12.2697 24.276 11.869 24.276C11.5358 24.276 11.0825 24.1804 10.8185 23.7229C10.5546 23.2655 10.6979 22.8255 10.8645 22.537C11.3656 21.6687 12.6615 21.0625 14.0165 21.0625C14.4052 21.0625 14.797 21.1103 15.1816 21.2046C14.8448 22.3614 14.1108 23.3349 13.1553 23.8872ZM17.9949 10.1865C18.1621 9.8975 18.4715 9.55352 19 9.55352C19.4897 9.55352 19.8856 9.85808 20.1143 10.4111C20.5521 11.4687 20.3043 13.2298 18.9988 14.5902C18.7253 14.3047 18.4882 13.99 18.2941 13.6532C17.6169 12.4797 17.4939 11.0542 17.9949 10.1865ZM20.0051 27.8137C19.8378 28.1027 19.5285 28.4473 19 28.4473C18.5103 28.4473 18.1144 28.1422 17.8851 27.5892C17.4467 26.5315 17.6945 24.7698 19 23.4089C19.2741 23.6949 19.5106 24.0096 19.7052 24.3465C20.3831 25.5199 20.5061 26.946 20.0051 27.8137ZM21.1534 20.2438C20.7724 20.3973 20.3962 20.5812 20.0337 20.7901C19.6689 21.001 19.3212 21.2351 19 21.4871C18.6799 21.2363 18.3323 21.0022 17.9663 20.7901C17.6008 20.5794 17.2246 20.3961 16.8459 20.2432C16.9033 19.8365 16.9325 19.4184 16.9325 18.9998C16.9325 18.5812 16.9039 18.1602 16.8465 17.7559C17.2252 17.603 17.6014 17.4197 17.9663 17.2095C18.3276 17.001 18.6745 16.7669 18.9994 16.5131C19.3236 16.7663 19.6713 17.0004 20.0337 17.2095C20.3968 17.4191 20.7736 17.6024 21.1534 17.7559C21.0968 18.1638 21.0675 18.5818 21.0675 18.9998C21.0675 19.4178 21.0962 19.8395 21.1534 20.2438ZM27.1809 23.7235C26.9169 24.181 26.4636 24.2766 26.1304 24.2766C24.6279 24.2766 23.2616 22.7017 22.8184 21.2046C23.203 21.1103 23.5942 21.0625 23.9829 21.0625C25.3379 21.0625 26.6344 21.6687 27.1349 22.5364C27.3021 22.8255 27.4455 23.2661 27.1809 23.7235Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Commerce",
  category: "Commerce",
  tags: ["dark", "commerce", "support-ai", "editorial-serif", "warm-linen", "espresso"],
  shortTagsZh: ["桌面网站", "电商零售", "人文衬线", "暖亚麻灰"],
  shortTagsEn: ["Website", "Commerce", "Editorial Serif", "Warm Linen"],
  goodForZh: ["电商SaaS", "客服智能体", "B2B官网", "定价对比页"],
  goodForEn: ["Ecommerce SaaS", "AI Support Suites", "B2B Editorial Sites", "Pricing Comparisons"],
  notForZh: ["赛博游戏站", "高频金融盘", "极客黑终端"],
  notForEn: ["Cyber Gaming Sites", "Trading Terminals", "CLI Dev Consoles"],
  summaryZh:
    "以电影感暗调零售首屏与温润暖亚麻灰（#F3F1F0 / #F8F5F1）交替叙事，用 64px Featuredeck 人文衬线大标题、14px Red Hat Mono 等宽眉标与 #1B1A19 浓缩咖啡黑胶囊主钮，将冷峻电商 AI 客服塑造成高端消费杂志质感。",
  summaryEn:
    "Cinematic dark-espresso hero imagery transitioning into warm #F3F1F0 / #F8F5F1 linen canvases, paired with 64px Featuredeck editorial serif titles, crisp Red Hat Mono eyebrow tags, and understated #1B1A19 pill CTAs.",
  openFontAlt: "Newsreader + Inter + IBM Plex Mono",
  fonts: {
    display: "Featuredeck Web",
    body: "Inter",
    mono: "Red Hat Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "warm-linen-serif-commerce-ai",
  ctaLabel: "Discover pricing",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F1F0",
    elevated: "#F8F5F1",
    border: "#E3DDD6",
    ink: "#1B1A19",
    muted: "#5D6064",
    accent: "#1B1A19",
    accentFg: "#FCFAF8"
  },
  dark: {
    canvas: "#141312",
    surface: "#1B1A19",
    elevated: "#262422",
    border: "#3B3835",
    ink: "#FCFAF8",
    muted: "#B5B0A8",
    accent: "#E39B7E",
    accentFg: "#1B1A19"
  },
  rules: [
    "Anchor the top hero and bottom conversion/footer bands in rich #1B1A19 espresso darkness while keeping product storytelling, pricing matrices, and FAQs on airy #FFFFFF and #F3F1F0 warm-linen grounds.",
    "Pair refined regular-weight serif display titles (Featuredeck / Newsreader at 48–64px) with crisp 12–14px monospace section eyebrows (Red Hat Mono / IBM Plex Mono) for a calm magazine-meets-software voice.",
    "Style primary buttons as compact 39px full-pill controls in #1B1A19 espresso ink with #FCFAF8 alabaster text, reserving warm terracotta-blush tints solely for subtle UI highlights.",
    "Present pricing plans and add-ons cleanly side-by-side inside hairline-bordered white cards followed by an exhaustive structured comparison table and expandable FAQ."
  ],
  rulesZh: [
    "首屏与页尾采用电影感深浓缩咖啡黑（#1B1A19）压阵，中段产品功能、定价方案与常见问题舒展落于 #FFFFFF 与 #F3F1F0 暖亚麻灰画布。",
    "主标题采用 48～64px 常规字重人文衬线体（开源平替 Newsreader），眉标与数据角标搭配 12～14px 等宽体（平替 IBM Plex Mono），形成杂志与软件交融气质。",
    "主操作按钮统一收敛为 39px 高的 #1B1A19 全圆角胶囊配 #FCFAF8 米白文字，柔和赤陶暖粉仅作界面微光点缀。",
    "定价页以清爽细线白卡并列四档套餐及插件模块，下方衔接完整能力对比表与极简手风琴 FAQ。"
  ],
  antiAiRulesEn: [
    "NEVER drown customer-support AI tools in electric blue-purple chatbot gradients or floating robot avatars.",
    "NEVER swap Gorgias's calm warm-linen editorial palette (#F3F1F0 / #F8F5F1 / #1B1A19) for sterile cold-gray SaaS defaults.",
    "NEVER use loud neon red/green pricing highlights; differentiate tiers cleanly through typography, hairline rules, and pill contrast.",
    "NEVER hide plan feature limits behind vague modals; lay out the structured comparison table directly on the pricing canvas."
  ],
  antiAiRulesZh: [
    "严禁给电商客服智能体页面铺满刺眼蓝紫渐变或庸俗悬浮机器人头像。",
    "严禁将标志性的 #F3F1F0 / #F8F5F1 暖亚麻色系替换成冰冷千篇一律的冷灰 SaaS 模板。",
    "严禁给推荐套餐卡加荧光霓虹边框或爆炸贴纸，层级依靠字体落差、1px 细线与深浅胶囊区分。",
    "严禁隐藏定价细则，必须完整直出可读性极高的分档功能对比矩阵。"
  ],
  scraped: gorgiasScrapedData
};
