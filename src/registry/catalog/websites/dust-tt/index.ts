import type { CatalogBrandSpec } from "@/core/design-md";
import { dustTtScrapedData } from "./scraped";

export const dustTtSpec: CatalogBrandSpec = {
  id: "dust-tt",
  slug: "dust.tt",
  siteUrl: "https://dust.tt",
  name: "Dust",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/dust-tt/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 96 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="#FFAA0D" d="M84 0H72v24h12z"/><path fill="#E2F78C" d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12"/><path fill="#FFC3DF" d="M36 24c6.627 0 12-5.373 12-12S42.627 0 36 0 24 5.373 24 12s5.373 12 12 12"/><path fill="#418B5C" d="M12 0H0v24h12z"/><path fill="#E14322" d="M48 0H24v12h24z"/><path fill="#3B82F6" fill-rule="evenodd" d="M60 12a6 6 0 0 1 0-12h36v12z" clip-rule="evenodd"/><path fill="#9FDBFF" fill-rule="evenodd" d="M48 24V12h12a6 6 0 0 1 0 12z" clip-rule="evenodd"/></svg>',
  platformLabel: "Web · Multiplayer AI Platform",
  category: "AI & LLM",
  tags: ["ai", "light", "bauhaus", "pastel", "geist"],
  shortTagsZh: ["桌面网站", "人工智能", "浅色主调", "包豪斯粉彩"],
  shortTagsEn: ["Website", "AI & LLM", "Light-First", "Bauhaus Pastel"],
  goodForZh: ["协同AI站", "多代理平台", "团队工作台", "SaaS官网"],
  goodForEn: ["Multiplayer AI", "Team Agents", "Workspace SaaS", "B2B Landing"],
  notForZh: ["暗黑游戏站", "奢华复古风", "重图新闻门"],
  notForEn: ["Dark Gaming Portals", "Vintage Luxury", "Heavy News Sites"],
  summaryZh:
    "以轻快纯白画布（#FFFFFF / #FBFAF9）搭配明快包豪斯多色几何标志、晴空蓝（#E9F7FF / #1C91FF）、樱粉（#FFF1F7）等柔和色块、Geist 550 紧压标题及 #020618 深海蓝暗带收尾，将企业级 AI 协作做得灵动而克制。",
  summaryEn:
    "Bright #FFFFFF/#FBFAF9 canvas animated by a Bauhaus geometric mark, soft pastel sky (#E9F7FF) and blush (#FFF1F7) washes, tight 69px Geist 550 headlines, #1C91FF Geist Mono numerals, and a deep #020618 closing band.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "bauhaus-multiplayer-ai-light",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#FBFAF9",
    elevated: "#E9F7FF",
    border: "#E2E8F0",
    ink: "#191715",
    muted: "#57534D",
    accent: "#1C91FF",
    accentFg: "#04182D"
  },
  dark: {
    canvas: "#020618",
    surface: "#0F172A",
    elevated: "#1E293B",
    border: "#334155",
    ink: "#FFFFFF",
    muted: "#94A3B8",
    accent: "#60A5FA",
    accentFg: "#020618"
  },
  rules: [
    "Ground >= 80% of the viewport in bright #FFFFFF and #FBFAF9 neutrals, applying pastel sky (#E9F7FF), blush (#FFF1F7), and cream (#FEFFF0) gently as modular accents.",
    "Always pair #1C91FF sky-blue CTA fills with deep #04182D navy ink (not white text) for crisp WCAG readability.",
    "Use tight Geist 550 display typography (69px H1, 0.90 line-height, -0.04em tracking) alongside #1C91FF Geist Mono numbered kickers (01–04).",
    "Anchor the light scrolling experience with a single sharp #020618 deep-navy closing banner before returning to a clean white footer."
  ],
  rulesZh: [
    "保持 80% 以上画布为明亮纯白（#FFFFFF）与暖米白（#FBFAF9），仅在功能卡组轻盈点缀晴空蓝（#E9F7FF）、樱粉（#FFF1F7）等柔和粉彩。",
    "晴空电光蓝（#1C91FF）按钮底色必须配深海蓝黑字（#04182D），避免叠放白字导致对比度不足。",
    "大标题采用 69px Geist 550 紧凑字重（0.90 行高 / -0.04em 字距），并配合 #1C91FF 等宽数字序号（01–04）建立扫读韵律。",
    "长页末尾插入唯一一条 #020618 深海蓝通栏转化横幅，随后回归轻盈纯白页脚形成收放节奏。"
  ],
  antiAiRulesEn: [
    "NEVER drown Dust's playful Bauhaus light palette in smoky dark-mode neon purple glows.",
    "NEVER place white text over bright #1C91FF or pastel #E9F7FF surfaces.",
    "NEVER replace the clean flat geometric brand shapes with glossy 3D cartoon renders.",
    "NEVER stack heavy blurred drop shadows beneath hairline #EEEEEC feature cards."
  ],
  antiAiRulesZh: [
    "严禁把 Dust 明快的包豪斯粉彩白底改造成千篇一律的暗黑紫霓虹模板。",
    "严禁在亮天蓝（#1C91FF）或柔粉彩底色上使用白色文字。",
    "严禁用浮夸油腻的 3D 卡通形象替代扁平几何色块语言。",
    "严禁在 #EEEEEC 极淡细框卡片下叠加厚重模糊阴影。"
  ],
  scraped: dustTtScrapedData
};
