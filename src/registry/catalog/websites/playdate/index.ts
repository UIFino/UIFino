import type { CatalogBrandSpec } from "@/core/design-md";
import { playdateScrapedData } from "./scraped";

export const playdateSpec: CatalogBrandSpec = {
  id: "playdate",
  slug: "play.date",
  siteUrl: "https://play.date",
  name: "Playdate",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/playdate/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><rect x="7" y="5" width="30" height="38" rx="5" stroke="currentColor" stroke-width="3"/><rect x="12" y="10" width="20" height="15" rx="1.5" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.2"/><path d="M16 33h-5m2.5-2.5v5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="25.5" cy="34.5" r="2" fill="currentColor"/><circle cx="30.5" cy="31.5" r="2" fill="currentColor"/><path d="M37 22h5v9a2 2 0 0 1-2 2h-1" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="41" cy="34.5" r="2.2" fill="currentColor"/></svg>',
  platformLabel: "Web · Hardware",
  category: "Hardware",
  tags: ["light", "hardware", "handheld", "chrome-yellow", "playful-industrial", "1bit-pixel"],
  shortTagsZh: ["桌面网站", "智能硬件", "铬黄掌机风", "波普趣味体"],
  shortTagsEn: ["Website", "Hardware", "Chrome Yellow", "Playful Industrial"],
  goodForZh: ["创意掌机站", "潮玩硬件店", "独立游戏社", "极客开发台"],
  goodForEn: ["Boutique Hardware", "Indie Game Systems", "Creative Gadgets", "SDK Portals"],
  notForZh: ["政务审批网", "重症监护端", "大宗期货台"],
  notForEn: ["Gov Compliance Portals", "ICU Clinical Monitors", "Commodity Trading Desks"],
  summaryZh:
    "以标志性 #FFC833 高饱和铬黄机身色撞击 #6C00FF 电光紫季播色带与 #E8E4DA 暖灰工程底板，配圆润厚重的 Roobert 几何无衬线大字与 1-bit 黑白像素墨水屏特写，将手摇柄掌机做成一件充满童趣的工业潮玩。",
  summaryEn:
    "Joyful Teenage Engineering × Panic industrial showcase pairing #FFC833 chrome-yellow color blocks, #6C00FF season-pass purple bands, chunky `Roobert` 800 display type, and 1-bit monochrome screen photography.",
  openFontAlt: "Plus Jakarta Sans + DM Sans + Space Mono",
  fonts: {
    display: "Roobert",
    body: "Roobert",
    mono: "Panic Sans Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["6px", "10px", "16px", "24px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 112],
  archetype: "playful-industrial-handheld-showcase",
  ctaLabel: "Order Now",
  light: {
    canvas: "#F5F3EE",
    surface: "#FFFFFF",
    elevated: "#E8E4DA",
    border: "#D2CEC3",
    ink: "#312F28",
    muted: "#5C5950",
    accent: "#FFC833",
    accentFg: "#1F1D18"
  },
  dark: {
    canvas: "#212223",
    surface: "#2B2D2F",
    elevated: "#36393C",
    border: "#484C50",
    ink: "#F5F3EE",
    muted: "#B3B6BA",
    accent: "#FFC833",
    accentFg: "#1F1D18"
  },
  rules: [
    "Alternate full-bleed solid pigment chapters (#FFC833 chrome yellow, #7A8085 cool slate, #6C00FF season purple, #E8E4DA warm putty, and #212223 dark carbon) instead of floating cards on white.",
    "Set section headlines in heavy geometric sans-serif (`Roobert` / `Plus Jakarta Sans` 700–800, 56px–68px, 1.0 line-height) in warm #312F28 charcoal or pure #FFFFFF.",
    "Celebrate tactile industrial mechanics—macro photography of the fold-out aluminum crank, 1-bit reflective LCD dithering, and purple magnetic covers—at 1:1 physical scale.",
    "Keep CTAs punchy and toy-like with crisp 6px–10px corners, solid #FFC833 or #FFFFFF fills, zero drop shadows, and conversational microcopy (`Notify Me!`, `Wait! No spoilers, please!`)."
  ],
  rulesZh: [
    "采用整屏高纯度专色色块章节交替叙事（#FFC833 掌机铬黄、#7A8085 板岩蓝灰、#6C00FF 季播电光紫、#E8E4DA 暖灰胶壳与 #212223 暗炭底），拒绝白底小碎卡。",
    "章节主标题采用圆润厚重的几何无衬线粗体（开源平替 Plus Jakarta Sans 700–800，56px～68px，紧凑 1.0 行高），墨色选用温润 #312F28 深褐黑或纯白。",
    "以微距棚拍直面金属折叠手摇柄、无背光高反差 1-bit 黑白像素屏与磁吸保护套的机械结构细节。",
    "行动按钮采用利落 6px～10px 小圆角实心色块，零模糊阴影，搭配朋友聊天式幽默文案。"
  ],
  antiAiRulesEn: [
    "NEVER add neon cyberpunk glow shadows, glassmorphism blur cards, or dark-blue SaaS gradients; Playdate's palette is matte injection-molded ABS plastic and print ink.",
    "NEVER use thin 300-weight hairline typography or corporate enterprise jargon; headlines must feel friendly, bold, and physical.",
    "NEVER clutter the 1-bit game previews with RGB UI chrome; preserve the stark black-and-silver pixel contrast of the reflective screen.",
    "NEVER stack uniform 3-column SaaS feature icon boxes where macro hardware photography and playful asymmetric callouts belong."
  ],
  antiAiRulesZh: [
    "严禁添加赛博霓虹发光阴影、毛玻璃模糊卡片或科技蓝紫渐变，所有色块必须呈现哑光注塑外壳与丝网印刷质感。",
    "严禁使用纤细字重或生硬的企业级推销黑话，标题必须厚重饱满、语气真诚有趣。",
    "严禁在 1-bit 黑白像素游戏画面周围堆砌花哨彩色边框，保持反射式黑白点阵屏的纯粹对比度。",
    "严禁用千篇一律的三列小图标功能框替代微距硬件摄影与不对称趣味图解。"
  ],
  scraped: playdateScrapedData
};
