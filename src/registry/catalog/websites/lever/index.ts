import type { CatalogBrandSpec } from "@/core/design-md";
import { leverScrapedData } from "./scraped";

export const leverSpec: CatalogBrandSpec = {
  id: "lever",
  slug: "lever.co",
  siteUrl: "https://www.lever.co",
  name: "Lever",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/lever/cover.webp",
  logoUrl: "/catalog/lever/logo.png",
  platformLabel: "Web · Modern Recruiting ATS",
  category: "Enterprise",
  tags: ["enterprise", "recruiting", "ats", "deep-teal", "pill-cta"],
  shortTagsZh: ["企业服务", "招聘管理", "深墨湖绿", "胶囊按钮"],
  shortTagsEn: ["Enterprise", "Recruiting", "Deep Teal", "ATS Suite"],
  goodForZh: ["招聘软件官网", "人力协同平台", "企业证言长页", "效能数据展示"],
  goodForEn: ["Recruiting ATS", "HR Platforms", "B2B Proof Pages", "KPI Landings"],
  notForZh: ["重金属暗黑站", "时尚杂志画册", "极客代码文档"],
  notForEn: ["Heavy Dark Sites", "Fashion Zines", "CLI Docs"],
  summaryZh:
    "以纯净白（#FFFFFF）主画布承接 72px 深墨绿（#134E4A）粗体大标题与关键效能数据，中段整幅切入高信赖感深墨绿招聘套件卡片，辅以冰薄荷（#CCFBF1）细框证言与湖绿（#2A7A72）全圆角胶囊主按钮。",
  summaryEn:
    "Pairs a bright #FFFFFF canvas and 72px deep-teal (#134E4A) typography with full-bleed forest-teal recruiting bands, crisp #CCFBF1 mint-outlined proof cards, and elevated #2A7A72 pill CTAs for poised enterprise HR clarity.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "Onest",
    body: "Onest",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "12px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "deep-teal-recruiting-ats",
  ctaLabel: "Request Demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9FAFB",
    elevated: "#F0FDFA",
    border: "#CCFBF1",
    ink: "#134E4A",
    muted: "#3B5B56",
    accent: "#2A7A72",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#09211F",
    surface: "#134E4A",
    elevated: "#1A5F5A",
    border: "#2D7A73",
    ink: "#FFFFFF",
    muted: "#B5DCD6",
    accent: "#5EEAD4",
    accentFg: "#09211F"
  },
  rules: [
    "Establish calm hiring authority by anchoring headings and full-bleed feature suites in deep forest teal (#134E4A).",
    "Elevate primary pill CTAs (#2A7A72, 9999px radius) with a soft tinted shadow matching the teal hue rather than flat gray.",
    "Frame white editorial quote and resource cards using crisp 1px #CCFBF1 mint borders for delicate structure.",
    "Balance dark #134E4A feature bands against 55%+ crisp #FFFFFF whitespace and scannable KPI stats (50%, 75%, 4x)."
  ],
  rulesZh: [
    "以沉稳深墨绿（#134E4A）统领标题色系与全幅功能带，传递专业可靠的招聘系统气质。",
    "全圆角湖绿主按钮（#2A7A72）配同色系柔和微投影，替代生硬纯黑投影。",
    "评价卡片与精选文章统一采用 1px 冰薄荷（#CCFBF1）细描边构建轻盈层级。",
    "深绿套件长带与 55% 以上纯白留白交替出现，突出 50%、75%、4x 等直观效能数据。"
  ],
  antiAiRulesEn: [
    "NEVER swap Lever's poised #134E4A forest teal for loud neon cyberpunk green.",
    "NEVER set white text on pale #5EEAD4 dark-mode accents; pair with #09211F ink.",
    "NEVER flatten the signature 9999px pill Request Demo buttons into rigid 0px rectangles.",
    "NEVER clutter the G2 leader badge row with competing rainbow card backgrounds."
  ],
  antiAiRulesZh: [
    "严禁用刺眼荧光赛博绿替代沉稳耐看的深墨森林绿（#134E4A）。",
    "严禁在暗色亮薄荷（#5EEAD4）按钮上放置白字，必须配 #09211F 深墨字。",
    "严禁将标志性全圆角胶囊演示按钮生硬压成 0px 直角。",
    "严禁在权威徽章行叠加杂乱彩色卡片背景，保持纯净低噪秩序。"
  ],
  scraped: leverScrapedData
};
