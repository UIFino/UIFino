import type { CatalogBrandSpec } from "@/core/design-md";
import { lithicScrapedData } from "./scraped";

export const lithicSpec: CatalogBrandSpec = {
  id: "lithic",
  slug: "lithic.com",
  siteUrl: "https://www.lithic.com",
  name: "Lithic",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/lithic/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 100 17" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M82.932 8.5002C82.932 3.55725 86.8188 0.790039 91.5716 0.790039C96.0076 0.790039 99.6409 3.47275 99.9789 7.21165H95.4162C95.1838 5.85973 93.6418 4.52894 91.5716 4.52894C89.4381 4.52894 87.3891 5.85973 87.3891 8.47907C87.3891 11.1829 89.4381 12.4926 91.5716 12.4926C93.6418 12.4926 95.1838 11.1618 95.4162 9.76762H100C99.6409 13.9079 96.0076 16.2315 91.5716 16.2315C86.8188 16.2315 82.932 13.2108 82.932 8.5002Z"/><path d="M77.1148 1.10691H81.5719V15.8935H77.1148V1.10691Z"/><path d="M75.7543 1.10691V15.8935H71.276V10.1479H64.3263V15.8935H59.8692V1.10691H64.3263V6.55683H71.276V1.10691H75.7543Z"/><path d="M58.5234 1.10691V4.69794H52.9468V15.8935H48.4685V4.69794H42.8919V1.10691H58.5234Z"/><path d="M37.0746 1.10691H41.5317V15.8935H37.0746V1.10691Z"/><path d="M27.1535 12.218L35.7298 12.1968V15.8935H22.6964V1.12802H27.1535V12.218Z"/><path d="M0 4.46558C3.10519 4.52895 4.4571 3.53614 4.52048 1.10691H8.53398V4.31771C8.53398 4.69794 8.2805 4.88805 8.15376 4.97255L4.4571 7.71863C4.37261 7.782 3.90789 8.16223 3.27418 8.16223H0V4.46558ZM17.7439 4.46558V8.16223H14.4697C13.836 8.16223 13.3713 7.782 13.2868 7.71863L9.59017 4.97255C9.48455 4.88805 9.20994 4.69794 9.20994 4.31771V1.10691H13.2234C13.2868 3.53614 14.6387 4.52895 17.7439 4.46558ZM0 12.5348V8.83819H3.27418C3.92901 8.83819 4.37261 9.21842 4.4571 9.28179L8.15376 12.0279C8.25937 12.1124 8.53398 12.2814 8.53398 12.6827V15.8935H4.52048C4.4571 13.4643 3.10519 12.4715 0 12.5348ZM17.7439 12.5348C14.6387 12.4715 13.2868 13.4643 13.2234 15.8935H9.20994V12.6827C9.20994 12.2814 9.48455 12.1124 9.59017 12.0279L13.2868 9.28179C13.3713 9.21842 13.836 8.83819 14.4697 8.83819H17.7439V12.5348Z"/></svg>',
  platformLabel: "Web · Card Issuing",
  category: "Fintech",
  tags: ["fintech", "dark", "card-issuing", "orange", "warm-stone", "monument"],
  shortTagsZh: ["桌面网站", "金融支付", "纯黑亮橙", "发卡基建"],
  shortTagsEn: ["Website", "Fintech", "Black Orange", "Card Issuing"],
  goodForZh: ["发卡平台站", "金融科技页", "支付架构站", "企业卡片页"],
  goodForEn: ["Card Issuing Platforms", "Enterprise Payments", "Processor APIs", "Corporate Cards"],
  notForZh: ["儿童教育", "柔和博客", "生鲜电商"],
  notForEn: ["Kids Apps", "Soft Blogs", "Grocery E-Commerce"],
  summaryZh:
    "将 #000000 极致纯黑硬件卡光影舞台与 #FFFFFF / #F6F3EE 暖石白画布强势交替，配 64px ABC Monument Grotesk（Space Grotesk）紧字距标题、#FF6600 信号橙全圆角胶囊与 #EEC07A 暖金索引，展现精工发卡基础设施气质。",
  summaryEn:
    "Alternates pitch-black #000000 hardware-card stages with crisp #FFFFFF and #F6F3EE warm-stone canvases, pairing tight 64px Monument Grotesk headlines with #FF6600 orange pills and #EEC07A gold micro accents.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "ABC Monument Grotesk",
    body: "ABC Monument Grotesk",
    mono: "monospace",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["4px", "8px", "12px", "160px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "obsidian-orange-card-issuing",
  ctaLabel: "Contact us",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F3EE",
    elevated: "#F6F1FE",
    border: "#E5DFD6",
    ink: "#000000",
    muted: "#595550",
    accent: "#C94B00",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#141414",
    elevated: "#261E12",
    border: "#332E28",
    ink: "#FFFFFF",
    muted: "#A8A39B",
    accent: "#FF6600",
    accentFg: "#0A0A0A"
  },
  rules: [
    "Alternate stark #000000 pitch-black macro card stages with warm #F6F3EE stone and pure #FFFFFF bands to pace technical issuing specs.",
    "Use #FF6600 signal orange with crisp #0A0A0A ink (6.7:1 contrast) on dark surfaces, stepping down to #C94B00 burnt orange with white text on light surfaces (4.7:1).",
    "Set Monument Grotesk display headlines (64px H1, 32px H2) at 500 weight with tight -0.02em tracking and crisp 1.00 hero line-height.",
    "Separate dark modular service grids using delicate 10% white hairlines and subtle #EEC07A warm-gold numeric labels."
  ],
  rulesZh: [
    "以 #000000 纯黑实体卡光影舞台与 #FFFFFF / #F6F3EE 暖石白内容区强烈交替，突出精工制造与底层金融双重气质。",
    "深底使用 #FF6600 信号橙配 #0A0A0A 黑字（6.7:1），浅底收敛至 #C94B00 焦橙配白字（4.7:1），双模严格达标 AA。",
    "64px 首屏大标题采用 500 字重、1.00 紧行高与 -0.02em 负字距，搭配干净利落的全圆角胶囊操作按钮。",
    "暗色六格模块化发卡服务统一使用 10% 透明白细线与 #EEC07A 暖金编号索引，摒弃厚重阴影。"
  ],
  antiAiRulesEn: [
    "NEVER pair pure white text with bright #FF6600 orange pills; use #0A0A0A on #FF6600 or darken to #C94B00 for white text.",
    "NEVER swap Lithic's warm obsidian-gold-orange card hardware palette for generic blue-purple SaaS gradients.",
    "NEVER replace tactile macro embossed card photography with flat cartoon wallet clip-art.",
    "NEVER clutter pitch-black dark bands with glowing neon borders or noisy drop shadows."
  ],
  antiAiRulesZh: [
    "严禁在明亮 #FF6600 信号橙按钮上使用纯白文字，深底须配 #0A0A0A，浅底须加深为 #C94B00。",
    "严禁用千篇一律的紫蓝渐变替代 Lithic 标志性的纯黑、暖金与信号橙金属卡配色。",
    "严禁用扁平卡通钱包插画替代极具质感的微距浮雕实体银行卡光影摄影。",
    "严禁在纯黑区块叠加刺眼霓虹发光描边或多余外投影。"
  ],
  scraped: lithicScrapedData
};
