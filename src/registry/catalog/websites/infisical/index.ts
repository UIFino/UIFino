import type { CatalogBrandSpec } from "@/core/design-md";
import { infisicalScrapedData } from "./scraped";

export const infisicalSpec: CatalogBrandSpec = {
  id: "infisical",
  slug: "infisical.com",
  siteUrl: "https://infisical.com",
  name: "Infisical",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/infisical/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 36" fill="none"><path d="M17.5 6C11.15 6 6 11.37 6 18s5.15 12 11.5 12c4.42 0 8.15-2.46 10.62-6.18L35.88 12.18C38.35 8.46 42.08 6 46.5 6 52.85 6 58 11.37 58 18s-5.15 12-11.5 12c-4.42 0-8.15-2.46-10.62-6.18" stroke="currentColor" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M28.12 12.18C25.65 8.46 21.92 6 17.5 6" stroke="currentColor" stroke-width="5.2" stroke-linecap="round"/></svg>',
  platformLabel: "Web · Security",
  category: "Security",
  tags: ["light", "security", "secrets", "swiss-grid", "highlighter", "zero-radius"],
  shortTagsZh: ["桌面网站", "安全合规", "瑞士网格风", "荧光黄马克"],
  shortTagsEn: ["Website", "Security", "Swiss Blueprint", "Neon Highlighter"],
  goodForZh: ["密钥管理台", "安全基建站", "开发者工具", "代理权限页"],
  goodForEn: ["Secrets Platforms", "Security Infrastructure", "Agent Identity Vaults", "DevSecOps Portals"],
  notForZh: ["亲子游乐园", "婚纱摄影站", "美食甜品店"],
  notForEn: ["Kids Amusement Parks", "Wedding Photography", "Artisan Bakeries"],
  summaryZh:
    "在 #FFFFFF 纯白瑞士工程十字网格上，用 #F7FE62 荧光黄马克笔高亮核心词、0px 锐利直角黑白双按钮与像素阶梯咬合的 #111111 暗黑金库带，打造冷峻利落的安全基建美学。",
  summaryEn:
    "Razor-sharp Swiss blueprint aesthetic pairing a 1px #FFFFFF/#EEEEEE crosshair grid, #F7FE62 highlighter-yellow keyword marks, 0px rectangular CTAs, and pixel-stepped #111111 Agent Vault bands.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Alliance No.2",
    body: "Alliance No.2",
    mono: "JetBrains Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 64, 96],
  archetype: "swiss-grid-highlighter-security",
  ctaLabel: "Get started for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F6",
    elevated: "#EEEEEE",
    border: "#DFDFE2",
    ink: "#000000",
    muted: "#555555",
    accent: "#F7FE62",
    accentFg: "#000000"
  },
  dark: {
    canvas: "#111111",
    surface: "#18181B",
    elevated: "#222226",
    border: "#2E2E34",
    ink: "#FFFFFF",
    muted: "#A1A1AA",
    accent: "#F7FE62",
    accentFg: "#000000"
  },
  rules: [
    "Build the layout on an exposed 1px #EEEEEE architectural grid over pure #FFFFFF, marking key intersections with tiny square corner nodes and crisp dashed guidelines.",
    "Highlight 1–2 decisive words per section headline (`Developers`, `Agents`, `all-in-one`, `10 billion`) with a solid #F7FE62 fluorescent yellow block behind #000000 500-weight type (19.7:1 contrast).",
    "Keep primary and secondary CTAs strictly 0px border-radius (`height: 40px`): solid #000000 with `>` chevron for primary actions, and flat #EEEEEE with #000000 ink for expert consults.",
    "Break light-mode rhythm deliberately with a full-bleed #111111 dark Agent Vault band whose top and bottom edges interlock with the white canvas via 24px pixel-stepped notches."
  ],
  rulesZh: [
    "全站搭建在外露的 1px #EEEEEE 瑞士工程细线网格与 #FFFFFF 纯白底板上，关键交点点缀微小方格定位锚点与虚线标尺。",
    "每段 500 字重大标题仅挑 1～2 个核心词（如 Developers、Agents、10 billion）垫入 #F7FE62 荧光黄实心色带配 #000000 纯黑字。",
    "主次按钮一律采用 0px 绝对直角（高 40px，前置 `>` 箭头）：主按钮为 #000000 纯黑实心白字，次按钮为 #EEEEEE 浅灰实心黑字。",
    "在纯白长卷中段穿插全出血 #111111 深炭黑代理金库专区，上下边缘以 24px 像素方块阶梯与白底咬合过渡。"
  ],
  antiAiRulesEn: [
    "NEVER round Infisical's 0px buttons into pill or 12px SaaS shapes; zero-radius architectural discipline defines its entire security posture.",
    "NEVER print white text over #F7FE62 highlighter yellow; #F7FE62 is a high-luminance marker fill that strictly requires #000000 ink.",
    "NEVER scatter rainbow gradients across every card; restrict chromatic accents to #F7FE62 yellow highlights, dithered lime CTA textures, and semantic status tags.",
    "NEVER replace real audit-log tables (`SSH login to prod-db-01`, `14:32:08`, `Auto-revoke`) with abstract padlock icons."
  ],
  antiAiRulesZh: [
    "严禁把 0px 直角按钮改成圆润胶囊或 12px 圆角，零圆角工程纪律是整套安全基建辨识度的根基。",
    "严禁在 #F7FE62 荧光黄高亮块上使用白字，高亮底色必须搭配 #000000 纯黑前景字。",
    "严禁滥用廉价彩虹渐变背景，高饱和色彩严格克制在荧光黄词块、底部青柠点阵转化框与状态标签内。",
    "严禁用空洞的大号盾牌或挂锁插画充数，界面标本必须呈现真实的终端会话审计流、轮换策略与证书过期状态。"
  ],
  scraped: infisicalScrapedData
};
