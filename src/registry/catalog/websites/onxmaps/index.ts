import type { CatalogBrandSpec } from "@/core/design-md";
import { onxmapsScrapedData } from "./scraped";

export const onxmapsSpec: CatalogBrandSpec = {
  id: "onxmaps",
  slug: "onxmaps.com",
  siteUrl: "https://www.onxmaps.com",
  name: "onX Maps",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/onxmaps/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 80 34" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M22.5615 22.25H25.4371V11.25H22.4842V17.4337L17.9998 11.25H15.1246V22.25H18.0776V16.0667L22.5615 22.25ZM5.50416 19.4905C3.98677 19.4905 2.93915 18.3714 2.93915 16.7479C2.93915 15.1244 3.98677 14.0053 5.50416 14.0053C7.02154 14.0053 8.06916 15.1286 8.06916 16.7479C8.06916 18.3671 7.02154 19.4905 5.50416 19.4905ZM5.5 22.25C8.71769 22.25 11 19.9144 11 16.7479C11 13.5814 8.71769 11.2458 5.5 11.25C2.28231 11.25 0 13.5814 0 16.7479C0 19.9144 2.28231 22.25 5.5 22.25Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M36 33.25H69V0.25H36V33.25ZM60.0645 21.3688L57.1209 24.3125L52.5022 19.6937L47.883 24.3125L44.9395 21.3688L49.5581 16.75L44.9395 12.1307L47.883 9.1875L52.5022 13.8059L57.1209 9.1875L60.0645 12.1307L55.4458 16.75L60.0645 21.3688Z" fill="currentColor"></path></svg>',
  platformLabel: "Web · Consumer & Travel",
  category: "Consumer & Travel",
  tags: ["dark", "outdoor", "gps-maps", "rugged", "color-coded", "bold-grotesk"],
  shortTagsZh: ["桌面网站", "户外导航", "硬朗炭黑", "语义多色标"],
  shortTagsEn: ["Website", "Outdoor GPS", "Obsidian Dark", "Color-Coded"],
  goodForZh: ["户外工具站", "地图应用页", "探险装备网", "多产品矩阵"],
  goodForEn: ["Outdoor Apps", "GPS Tooling", "Gear Brands", "Product Suites"],
  notForZh: ["柔粉美妆网", "儿童绘本站", "极简书刊页"],
  notForEn: ["Pastel Beauty", "Kids Books", "Minimal Zines"],
  summaryZh:
    "以深炭黑（#111111/#222222）首屏与页脚筑牢硬核户外工具气质，中段切换 #F4F4F4 与纯白高对比图文带，并用橙红（#FF3300）、琥珀橙（#FF9F0E）与天蓝（#087AFF）语义色精确区分四款 GPS 应用矩阵。",
  summaryEn:
    "Grounds its multi-app outdoor suite in rugged #111111/#222222 hero and footer bands paired with crisp #F4F4F4 white editorial sections and distinct color-coded accents (#FF3300, #FF9F0E, #087AFF).",
  openFontAlt: "Archivo + Inter",
  fonts: {
    display: "Atlas Grotesk Web",
    body: "Roboto",
    mono: "Inter",
    tracking: "normal",
    serif: false
  },
  radiusScale: ["0px", "4px", "5px", "8px"],
  defaultRadius: "5px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "rugged-obsidian-color-coded-outdoor-gps",
  ctaLabel: "Learn More",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F4F4",
    elevated: "#FFFFFF",
    border: "#DCDCDC",
    ink: "#111111",
    muted: "#555555",
    accent: "#B83000",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111111",
    surface: "#1C1C1C",
    elevated: "#262626",
    border: "#383838",
    ink: "#FFFFFF",
    muted: "#A3A3A3",
    accent: "#FF9F0E",
    accentFg: "#111111"
  },
  rules: [
    "Anchor navigation, hero, conservation banners, and footers in rugged #111111 / #222222 dark tones contrasted cleanly against bright #FFFFFF / #F4F4F4 content bands.",
    "Assign one unmistakable semantic hue per product line (#FF3300 Hunt, #FF9F0E Offroad, #087AFF Backcountry, #7DAD21 Fish) strictly on badges, underlines, and small CTAs.",
    "Set headings in heavy 900-weight grotesque type (Archivo fallback) with crisp 5px button radii to evoke tactical field instrumentation.",
    "Overlay bold white editorial headlines over vertical outdoor photography using rich bottom dark scrims rather than heavy card boxes."
  ],
  rulesZh: [
    "以硬朗深炭黑（#111111 / #222222）铺陈导航、首屏、公益带与页脚，与中段白灰（#FFFFFF / #F4F4F4）评价长卷形成强节奏反差。",
    "严格为四款户外应用分配专属语义色（#FF3300 狩猎、#FF9F0E 越野、#087AFF 徒步、#7DAD21 垂钓），仅用于徽标、下划线与行动按钮。",
    "各级标题统一采用 900 超粗无衬线字重（开源平替 Archivo）与干脆的 5px 按钮圆角，塑造专业户外装备质感。",
    "五列资讯竖图摒弃繁复边框，靠底部深色渐变遮罩保障白字在复杂地形实拍上清晰锐利。"
  ],
  antiAiRulesEn: [
    "NEVER soften onX's rugged 5px-radius outdoor buttons into fluffy 999px lifestyle pills.",
    "NEVER blend all four semantic product colors into a single rainbow gradient background.",
    "NEVER put bright white text on bright #FF9F0E amber buttons — use dark #111111 ink for unmistakable contrast.",
    "NEVER swap authentic field-tested GPS device mockups and rugged terrain photos with generic vector mountains."
  ],
  antiAiRulesZh: [
    "严禁将硬朗的 5px 圆角户外装备按钮软化成软萌全圆角胶囊。",
    "严禁将四条产品线的独立语义色糊成花哨彩虹渐变背景。",
    "严禁在明亮琥珀橙 #FF9F0E 按钮上使用对比度不足的小号白字，须配深黑 #111111 墨字。",
    "严禁用廉价扁平矢量山峰插画替代真实的户外地形实拍与离线地图手机界面。"
  ],
  scraped: onxmapsScrapedData
};
