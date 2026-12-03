import type { CatalogBrandSpec } from "@/core/design-md";
import { airbnbAppScreens } from "./screens";

export const airbnbAppSpec: CatalogBrandSpec = {
  id: "airbnb-app",
  slug: "airbnb.ios",
  name: "Airbnb",
  kind: "app",
  defaultTheme: "light",
  logoUrl: "/catalog/apps/airbnb-app/icon.png",
  platformLabel: "iOS · Travel",
  category: "Consumer & Travel",
  tags: ["mobile", "ios", "light", "travel", "photo-led", "rounded"],
  shortTagsZh: ["移动应用", "旅行预订", "图片主导", "大圆角"],
  shortTagsEn: ["iOS App", "Travel", "Photo-Led", "Big Radii"],
  goodForZh: ["旅行预订", "本地体验", "民宿房源", "图片列表"],
  goodForEn: ["Travel Booking", "Local Experiences", "Stay Listings", "Photo Feeds"],
  notForZh: ["数据看板", "文字长文", "工具后台"],
  notForEn: ["Data Dashboards", "Long-Form Reading", "Admin Tools"],
  summaryZh:
    "近白画布（#FBFBFB）上全靠大图说话：药丸形搜索框带柔和阴影，横滑卡片图 14pt 圆角，标题 22pt 半粗、文字 #222222，主色就是近黑，没有彩色按钮。",
  summaryEn:
    "A near-white canvas (#FBFBFB) where photos do the talking: a shadowed pill search bar, swipeable cards with ~14pt-radius images, 22pt semibold headers in #222222 and near-black as the only action color.",
  openFontAlt: "Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "Airbnb Cereal",
    body: "Airbnb Cereal",
    mono: "SF Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["8px", "14px", "20px", "9999px"],
  defaultRadius: "14px",
  spacingScale: [4, 8, 12, 16, 24, 32, 40],
  archetype: "mobile-feed",
  ctaLabel: "Start your search",
  light: {
    canvas: "#FBFBFB",
    surface: "#F5F4EC",
    elevated: "#EBEAEA",
    border: "#D6D3CB",
    ink: "#222222",
    muted: "#6E6E6E",
    accent: "#222222",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#141414",
    surface: "#1F1F1E",
    elevated: "#2B2B2A",
    border: "#3C3B38",
    ink: "#FBFBFB",
    muted: "#A3A3A3",
    accent: "#FBFBFB",
    accentFg: "#222222"
  },
  rules: [
    "Let photos carry the screen: card images fill the full card width with ~14pt corners, and text sits below on the bare #FBFBFB canvas with no card frame.",
    "Make search a full-width pill about 58pt tall with a soft shadow, a centered magnifier and 'Start your search' in #222222 at 15pt.",
    "Set section headers at ~22pt semibold in #222222 with a small round arrow button at the right edge, and card titles at ~15pt with 13pt gray #6E6E6E metadata.",
    "Place 36pt category chips in a horizontal row, each a pill with a colorful 3D icon; the selected chip gains an inset shadow instead of a color change."
  ],
  rulesZh: [
    "让照片撑起整屏：卡片图片铺满卡片宽度，圆角约 14pt，文字直接放在 #FBFBFB 画布上，不加卡片边框。",
    "搜索是整宽药丸形，高约 58pt，带柔和阴影，放大镜居中，「Start your search」用 #222222、15pt。",
    "分区标题约 22pt 半粗、#222222，右端放一个小圆形箭头按钮；卡片标题约 15pt，附加信息 13pt、灰色 #6E6E6E。",
    "分类 chip 高约 36pt，横向排成一行，每个都是带彩色 3D 图标的药丸；选中态靠内凹阴影，不换颜色。"
  ],
  antiAiRulesEn: [
    "NEVER replace photography with gradient blocks or flat illustrations; every listing card leads with a real photo.",
    "NEVER use sharp 0-4pt corners on listing images; keep them near 14pt and search at full pill radius.",
    "NEVER color the primary buttons with a saturated brand fill in neutral UI; actions stay near-black #222222 on near-white.",
    "NEVER crowd the metadata line: price, rating and beds stay one 13pt gray line under a 15pt title."
  ],
  antiAiRulesZh: [
    "严禁用渐变色块或扁平插画代替摄影，每张房源卡都以真实照片开头。",
    "严禁给房源图用 0～4pt 的直角，圆角保持约 14pt，搜索框用完整药丸圆角。",
    "严禁在中性界面里给主按钮铺饱和品牌色，操作色保持近黑 #222222。",
    "严禁把附加信息堆满：价格、评分、床位只占 15pt 标题下的一行 13pt 灰字。"
  ],
  appCapture: {
    ...airbnbAppScreens,
    ptWidth: 393,
    measuredThemes: ["light"],
    measuredColors: [
      { roleZh: "画布底", roleEn: "Canvas", cssVar: "--brand-canvas", hex: "#FBFBFB", share: "57.5%" },
      { roleZh: "标签底", roleEn: "Chip tint", cssVar: "--brand-chip", hex: "#BCECF4", share: "5.0%" },
      { roleZh: "卡片面", roleEn: "Surface", cssVar: "--brand-surface", hex: "#F5F4EC", share: "4.1%" },
      { roleZh: "浮层面", roleEn: "Elevated", cssVar: "--brand-elevated", hex: "#EBEAEA", share: "3.4%" },
      { roleZh: "正文字", roleEn: "Ink", cssVar: "--brand-ink", hex: "#222222", share: "1.1%" },
      { roleZh: "分割线", roleEn: "Border", cssVar: "--brand-border", hex: "#D6D3CB", share: "0.8%" },
      { roleZh: "次要字", roleEn: "Muted", cssVar: "--brand-muted", hex: "#6E6E6E", share: "0.4%" }
    ],
    measuredTypography: [
      {
        level: "Section Header",
        detectedFamily: "Airbnb Cereal",
        freeAlternative: "Plus Jakarta Sans",
        size: "22pt",
        weight: "600",
        lineHeight: "28pt",
        tracking: "-0.01em",
        cssSnippet: "font-size: 22px; font-weight: 600; line-height: 28px;"
      },
      {
        level: "Card Title",
        detectedFamily: "Airbnb Cereal",
        freeAlternative: "Plus Jakarta Sans",
        size: "15pt",
        weight: "500",
        lineHeight: "18pt",
        tracking: "0",
        cssSnippet: "font-size: 15px; font-weight: 500; line-height: 18px;"
      },
      {
        level: "Metadata",
        detectedFamily: "Airbnb Cereal",
        freeAlternative: "Plus Jakarta Sans",
        size: "13pt",
        weight: "400",
        lineHeight: "17pt",
        tracking: "0",
        cssSnippet: "font-size: 13px; line-height: 17px; color: var(--brand-muted);"
      },
      {
        level: "Search Label",
        detectedFamily: "Airbnb Cereal",
        freeAlternative: "Plus Jakarta Sans",
        size: "16pt",
        weight: "500",
        lineHeight: "20pt",
        tracking: "0",
        cssSnippet: "font-size: 16px; font-weight: 500; line-height: 20px;"
      }
    ],
    measuredGeometry: [
      {
        targetZh: "搜索框",
        targetEn: "Search Pill",
        radius: "9999px",
        border: "none",
        shadow: "0 2pt 12pt rgba(0, 0, 0, 0.12)",
        extra: "58pt tall, 24pt side margin, label centered",
        cssSnippet: "height: 58px; border-radius: 9999px; box-shadow: 0 2px 12px rgba(0,0,0,0.12);"
      },
      {
        targetZh: "房源图",
        targetEn: "Listing Image",
        radius: "14pt",
        border: "none",
        shadow: "none",
        extra: "square cards ~108pt wide, heart icon 8pt from the top right",
        cssSnippet: "border-radius: 14px; aspect-ratio: 1 / 1; object-fit: cover;"
      },
      {
        targetZh: "分类标签",
        targetEn: "Category Chip",
        radius: "9999px",
        border: "none",
        shadow: "0 1pt 6pt rgba(0, 0, 0, 0.12)",
        extra: "36pt tall, 22pt icon, 8pt gap between chips",
        cssSnippet: "height: 36px; border-radius: 9999px; box-shadow: 0 1px 6px rgba(0,0,0,0.12);"
      }
    ]
  }
};
