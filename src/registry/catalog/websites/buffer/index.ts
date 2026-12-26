import type { CatalogBrandSpec } from "@/core/design-md";
import { bufferScrapedData } from "./scraped";

export const bufferSpec: CatalogBrandSpec = {
  id: "buffer",
  slug: "buffer.com",
  siteUrl: "https://buffer.com",
  name: "Buffer",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/buffer/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 132 36" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M1 9.34 15.17 2l14.322 7.34-14.322 7.366L1 9.34ZM86.068 12.909v-.175c0-2.421 1.425-3.195 3.823-3.02V5.294c-5.746-.35-8.47 2.521-8.47 7.439v.175h-2.598v4.418h3.598v13.38h4.647v-13.38h5.346v13.38h4.647v-13.38h3.823v-4.418h-3.823v-.175c0-2.421 1.4-3.195 3.823-3.02V5.294c-5.746-.35-8.47 2.521-8.47 7.439v.175h-5.346Z"/><path fill-rule="evenodd" d="M53.588 17.751c1.474-1.173 2.374-2.845 2.374-4.992 0-4.169-3.398-7.014-7.67-7.014h-9.92v24.912h10.72c4.371 0 7.87-2.946 7.87-7.214-.05-2.571-1.35-4.543-3.374-5.692Zm-5.271-7.388c1.599 0 2.698 1.173 2.698 2.745 0 1.573-1.15 2.746-2.698 2.746h-4.972v-5.491h4.972Zm.75 15.726h-5.722v-5.866h5.721c1.7 0 2.923 1.248 2.923 2.92 0 1.698-1.224 2.946-2.923 2.946Z"/><path d="M71.451 12.883v9.61c0 3.096-1.698 4.419-3.972 4.419-2.099 0-3.573-1.248-3.573-3.67V12.883H59.26v10.933c0 4.743 2.973 7.364 6.82 7.364 2.424 0 4.298-.898 5.348-2.496v1.997h4.647V12.883H71.45Z"/><path fill-rule="evenodd" d="M119.147 23.667h-13.592c.675 2.346 2.623 3.345 5.047 3.345 1.824 0 3.273-.749 4.047-1.773l3.748 2.122c-1.674 2.422-4.372 3.82-7.845 3.82-6.046 0-9.869-4.094-9.869-9.411 0-5.317 3.848-9.41 9.519-9.41 5.322 0 9.119 4.168 9.119 9.41 0 .699-.075 1.298-.174 1.897Zm-8.945-7.14c-2.498 0-4.197 1.324-4.722 3.595h9.194c-.574-2.57-2.523-3.594-4.472-3.594Z"/><path d="M126.044 15.954v-3.07h-4.648v17.798h4.648V22.17c0-3.745 3.048-4.818 5.471-4.519v-5.117c-2.273 0-4.547.999-5.471 3.42ZM15.17 29.301 5.503 24.06 1 26.493l14.17 7.676 14.322-7.676-4.553-2.434-9.77 5.242Z"/><path d="m5.503 15.787 9.667 4.754 9.769-4.754 4.553 2.218-14.322 6.973L1 18.005l4.503-2.218Z"/></svg>',
  platformLabel: "Web · Social Publishing Platform",
  category: "Content & Community",
  tags: ["light", "pastel", "friendly", "pine-green", "mint", "social"],
  shortTagsZh: ["桌面网站", "内容社区", "柔彩明快", "薄荷主调"],
  shortTagsEn: ["Website", "Community", "Pastel Ivory", "Mint CTA"],
  goodForZh: ["社媒工具站", "内容排期页", "定价对比表", "更新日志页"],
  goodForEn: ["Social Tools", "Publishing Apps", "Pricing Matrix", "Release Logs"],
  notForZh: ["暗黑金融盘", "工业终端页", "硬核游戏站"],
  notForEn: ["Dark Trading", "Terminal Ops", "Hardcore Gaming"],
  summaryZh:
    "亲和力拉满的现代社媒协作官网：以温润暖白（#FEFDFB）为基底，穿插薄荷绿（#B0EC9C）、柔琥珀（#FFD88A）与淡桃粉卡片，配深林绿（#213130）稳重字色与厚重页脚，明快而不轻浮。",
  summaryEn:
    "Warm approachable social publishing workspace uniting #FEFDFB ivory paper, soft mint (#B0EC9C), amber (#FFD88A), and blush feature cards anchored by deep #213130 pine typography and footers.",
  openFontAlt: "Plus Jakarta Sans + Figtree + JetBrains Mono",
  fonts: {
    display: "Stolzl",
    body: "Figtree",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["8px", "10px", "16px", "24px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 16, 24, 32, 48, 72, 112],
  archetype: "warm-pastel-social-workspace",
  ctaLabel: "Get started",
  light: {
    canvas: "#FEFDFB",
    surface: "#F4F3EE",
    elevated: "#FFFFFF",
    border: "#E4E3DD",
    ink: "#213130",
    muted: "#4A5655",
    accent: "#B0EC9C",
    accentFg: "#213130"
  },
  dark: {
    canvas: "#1A2423",
    surface: "#213130",
    elevated: "#2A3C3B",
    border: "#3A4E4C",
    ink: "#FEFDFB",
    muted: "#B4C2C0",
    accent: "#B0EC9C",
    accentFg: "#14201F"
  },
  rules: [
    "Build the calm base canvas in #FEFDFB warm ivory paired with deep #213130 pine ink and #E4E3DD soft beige hairlines instead of sterile pure-white / pure-black contrast.",
    "Use #B0EC9C mint green as the signature primary CTA fill paired strictly with deep #213130 ink (>10:1 WCAG AAA contrast) rather than low-contrast white labels.",
    "Color-code major capability cards with gentle print-like pastels (#B0EC9C mint, #FFD88A amber, #F3BDFF blush, #9FEAE2 aqua) while anchoring high-trust closing sections in solid #213130.",
    "Keep buttons crisply approachable at 10px corner radius (`height: 55px`) with smooth `150ms ease-out` color shifts and flat tonal elevation."
  ],
  rulesZh: [
    "主画布采用温和 #FEFDFB 暖象牙白配 #213130 深林绿墨色与 #E4E3DD 柔米细边，营造松弛友好的创作者品牌温度。",
    "#B0EC9C 薄荷绿作为标志性主行动按钮底色，前景文字严守深林绿 #213130（对比度超 10:1 WCAG AAA），严禁叠白字融底。",
    "核心功能卡片以低饱和糖果粉彩区分模块（薄荷 #B0EC9C、暖黄 #FFD88A、浅粉 #F3BDFF、冰青 #9FEAE2），底部用整段 #213130 深林绿压稳重心。",
    "按钮保持利落亲和的 10px 圆角（高 55px）与 150ms ease-out 轻量悬停变色，摒弃厚重弥散阴影。"
  ],
  antiAiRulesEn: [
    "NEVER put white text on #B0EC9C mint green CTAs; always pair pastel accents with deep #213130 pine ink.",
    "NEVER swap the harmonious warm-ivory + pine-green palette for harsh electric blue-and-purple SaaS defaults.",
    "NEVER coat pastel bento cards in heavy dark drop shadows; separate surfaces cleanly using #E4E3DD 1px borders and tonal warmth.",
    "NEVER crowd the hero with opaque dark popups or noisy ticker banners; preserve the floating pastel post card balance."
  ],
  antiAiRulesZh: [
    "严禁在明亮薄荷绿 #B0EC9C 按钮上叠印白字，必须搭配深林绿 #213130 前景字。",
    "严禁把标志性的暖象牙白 + 深林绿体系换成随处可见的高饱和电光蓝紫 SaaS 默认色。",
    "严禁给粉彩功能卡片堆叠脏重黑阴影，依靠 1px #E4E3DD 浅边与柔和色温差拉开层次。",
    "严禁在首屏插入遮挡视线的营销弹窗或跑马灯横条，保留四周漂浮社媒小卡的呼吸感。"
  ],
  scraped: bufferScrapedData
};
