import type { CatalogBrandSpec } from "@/core/design-md";
import { secureframeScrapedData } from "./scraped";

export const secureframeSpec: CatalogBrandSpec = {
  id: "secureframe",
  slug: "secureframe.com",
  siteUrl: "https://secureframe.com",
  name: "Secureframe",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/secureframe/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 54 56" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19.9128 0C8.83332 0.486789 0 9.62337 0 20.8231C0 25.574 1.62201 30.1577 4.55904 33.8338H12.7412L10.2871 31.3796C7.48706 28.5798 5.91431 24.7825 5.91431 20.8231C5.91431 12.5779 12.5982 5.89392 20.8434 5.89392H53.2991V0H19.9128Z" fill="#0FD082"/><path d="M28.9354 33.8338H20.5712L14.2016 27.4647C12.4402 25.7032 11.4508 23.3142 11.4508 20.8231C11.4508 15.6356 15.656 11.4304 20.8434 11.4304H53.2991V17.3447H20.8434C18.9222 17.3447 17.3651 18.902 17.3651 20.8231C17.3651 21.7456 17.7315 22.6303 18.3839 23.2826L28.9354 33.8338Z" fill="#0FD082"/><path d="M33.3863 56C44.4658 55.5132 53.2991 46.3766 53.2991 35.1769C53.2991 30.426 51.6771 25.8423 48.7401 22.1662H40.5579L43.012 24.6204C45.812 27.4202 47.3848 31.2175 47.3848 35.1769C47.3848 43.4221 40.7009 50.1061 32.4557 50.1061H0V56H33.3863Z" fill="#0FD082"/><path d="M24.3643 22.1662H32.7279L39.0975 28.5353C40.8589 30.2968 41.8483 32.6858 41.8483 35.1769C41.8483 40.3644 37.6431 44.5696 32.4557 44.5696H0V38.6553H32.4557C34.3769 38.6553 35.934 37.098 35.934 35.1769C35.934 34.2544 35.5676 33.3697 34.9152 32.7174L24.3643 22.1662Z" fill="#0FD082"/></svg>',
  platformLabel: "Web · Compliance",
  category: "Security",
  tags: ["security", "compliance", "emerald", "deep-teal", "enterprise"],
  shortTagsZh: ["安全合规", "明暗交替", "翡翠绿标", "审计矩阵"],
  shortTagsEn: ["Security", "Compliance", "Emerald", "Dark-Light Rhythm"],
  goodForZh: ["合规安全官网", "企业定价矩阵", "审计控制台", "信任中心页"],
  goodForEn: ["Security Compliance Sites", "Enterprise Pricing Matrix", "Audit Dashboards", "Trust Centers"],
  notForZh: ["潮流艺术展", "轻食生活志", "二次元社区"],
  notForEn: ["Avant-Garde Art Galleries", "Lifestyle Food Blogs", "Gaming Fan Communities"],
  summaryZh:
    "纯白首屏与深青黑（#091922）整幅叙事带清晰交替，以高明度翡翠绿（#0FD082）点亮合规达标进度环、勾选图标与行动按钮，配合 84px 紧行高 Halyard 展示字与 6px 利落圆角，构建可信赖的企业级安全合规秩序。",
  summaryEn:
    "Crisp white hero stages alternating with full-bleed deep teal-slate (#091922) bands, anchored by high-visibility emerald (#0FD082) readiness rings and checkmarks, tight 84px display type, and sharp 6px button corners.",
  openFontAlt: "Plus Jakarta Sans + IBM Plex Mono",
  fonts: {
    display: "halyardDisplay",
    body: "halyardText",
    mono: "IBM Plex Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["0px", "6px", "12px", "9999px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "emerald-teal-compliance",
  ctaLabel: "Schedule a demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F4F2",
    elevated: "#ECF7F2",
    border: "#DDE3E6",
    ink: "#091922",
    muted: "#4A5962",
    accent: "#0FD082",
    accentFg: "#091922"
  },
  dark: {
    canvas: "#091922",
    surface: "#12242E",
    elevated: "#223038",
    border: "#2E3B43",
    ink: "#FFFFFF",
    muted: "#B5BABD",
    accent: "#0FD082",
    accentFg: "#091922"
  },
  rules: [
    "Alternate crisp #FFFFFF and warm #F5F4F2 stages with full-bleed #091922 deep teal-slate sections and #223038 elevated bento cards to separate compliance workflows clearly.",
    "Reserve high-energy emerald (#0FD082) for readiness progress rings, pricing checkmarks, and primary highlights, ALWAYS pairing it with deep #091922 foreground text for > 9:1 contrast.",
    "Set hero H1 at 84px with ultra-tight 0.95 line-height and -0.01em tracking, contrasting cleanly against 16px body copy and structured 5-column compliance matrices.",
    "Keep primary action buttons disciplined at 6px corner radius and 56px touch height rather than bubbly full pills, reinforcing enterprise audit precision."
  ],
  rulesZh: [
    "以纯白（#FFFFFF）和浅暖石（#F5F4F2）与整幅深青黑（#091922）及深灰绿卡面（#223038）规律交替，清晰切分合规流程与技术背书段落。",
    "高明度翡翠绿（#0FD082）仅聚焦于达标进度环、方案对账勾号与核心行动点，且必须配深青黑文字（#091922）确保 9:1 以上可读对比度。",
    "首屏主标题放大至 84px 并把行高收紧至 0.95、字距收紧至 -0.01em，与 16px 清晰正文及五列特性矩阵形成干练层次。",
    "主行动按钮坚守 6px 利落小圆角与 56px 稳重高度，避免过度圆润的胶囊化造型，传递企业安全审计的专业克制感。"
  ],
  antiAiRulesEn: [
    "NEVER place white text directly over #0FD082 emerald buttons or banners; always pair bright emerald backgrounds with #091922 deep ink.",
    "NEVER replace Secureframe's live framework readiness rings and audit matrices with generic glowing padlocks or floating 3D cyber shields.",
    "NEVER wash the #091922 deep teal-slate bands into neon blue-purple cyber gradients or glassmorphic blur soup.",
    "NEVER inflate 6px enterprise button corners into 24px+ pill buttons that dilute the disciplined architectural grid."
  ],
  antiAiRulesZh: [
    "严禁在 #0FD082 亮翡翠绿按钮或横幅上放置白色文字导致融底，必须使用 #091922 深青黑前景字。",
    "严禁用泛滥的发光挂锁或 3D 霓虹盾牌插画取代真实的 SOC 2 / ISO 27001 进度环与控制项表格界面。",
    "严禁把沉稳的 #091922 深青黑底板改涂成蓝紫霓虹赛博渐变或重度毛玻璃光斑背景。",
    "严禁将克制的 6px 按钮与 12px 卡片圆角随意拉大成膨胀大胶囊，破坏安全合规产品的严谨网格气质。"
  ],
  scraped: secureframeScrapedData
};
