import type { CatalogBrandSpec } from "@/core/design-md";
import { nixosScrapedData } from "./scraped";

export const nixosSpec: CatalogBrandSpec = {
  id: "nixos",
  slug: "nixos.org",
  siteUrl: "https://nixos.org",
  name: "NixOS",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/nixos/cover.webp",
  logoUrl: "/catalog/nixos/logo.png",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "linux", "package-manager", "denim-blue", "reproducible"],
  shortTagsZh: ["开发工具", "操作系统", "丹宁蓝调", "冰蓝搜索带"],
  shortTagsEn: ["DevTools", "Linux & Nix", "Denim Blue", "Ice Search"],
  goodForZh: ["系统发行版", "包管理器页", "开源门户站", "技术文档页"],
  goodForEn: ["OS Distros", "Pkg Managers", "OSS Portals", "Dev Docs"],
  notForZh: ["霓虹暗黑风", "美妆电商网", "复古游戏站"],
  notForEn: ["Neon Dark UI", "Beauty Retail", "Retro Games"],
  summaryZh:
    "以沉稳冷静的丹宁蓝（#3B5487）、柔和冰蓝（#E8EFFC）与纯白（#FFFFFF）斜切几何带构建秩序井然的开源基础设施门户，搭配 16px 圆角深钴蓝卡片与 #15213A 藏蓝页脚。",
  summaryEn:
    "Pairs angled denim-blue (#3B5487) and soft ice-blue (#E8EFFC) geometric bands across a crisp 59.1% white canvas, anchored by 16px deep-cobalt quickstart cards and a #15213A navy footer.",
  openFontAlt: "Plus Jakarta Sans + Inter",
  fonts: {
    display: "Route159",
    body: "Roboto Flex Variable",
    mono: "Inter",
    tracking: "normal",
    serif: false
  },
  radiusScale: ["0px", "8px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "angled-denim-ice-blue-reproducible-os-portal",
  ctaLabel: "Explore",
  light: {
    canvas: "#FFFFFF",
    surface: "#E8EFFC",
    elevated: "#FFFFFF",
    border: "#C5D4EE",
    ink: "#15213A",
    muted: "#495A7A",
    accent: "#3B5487",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#10192B",
    surface: "#15213A",
    elevated: "#1F2F52",
    border: "#334873",
    ink: "#FFFFFF",
    muted: "#B4C4E0",
    accent: "#7FA5F0",
    accentFg: "#10192B"
  },
  rules: [
    "Build rhythmic structure using monochromatic cool blues — #3B5487 denim hero, #E8EFFC ice-blue search band, and #15213A navy footer — balanced by clean #FFFFFF whitespace.",
    "Use subtle diagonal band dividers to add crisp architectural motion without resorting to noisy gradients or floating blobs.",
    "Keep parallel product paths (Nix package manager vs NixOS distro) cleanly framed inside matched 16px-radius #28395F cards.",
    "Elevate package search prominently in its own bright #E8EFFC ice-blue band so developers can immediately browse 140,000+ entries."
  ],
  rulesZh: [
    "以同色系冷调蓝阶（#3B5487 丹宁蓝首屏、#E8EFFC 冰蓝搜索带、#15213A 深藏蓝页脚）搭配纯白留白构建秩序感。",
    "用克制的斜切色带边缘增加现代动势，摒弃杂乱渐变光晕与漂浮气泡。",
    "用等高对齐的 16px 圆角深钴蓝卡片（#28395F）并列区分包管理器与操作系统双路径。",
    "为 14 万级软件包搜索单独开辟柔和冰蓝通栏，核心工具入口一目了然。"
  ],
  antiAiRulesEn: [
    "NEVER swap NixOS's composed denim-and-ice-blue palette for neon purple or electric cyberpunk gradients.",
    "NEVER pile heavy gray drop shadows or glossy glass blurs onto clean diagonal blue bands.",
    "NEVER hide the prominent package-search entry behind marketing carousels or popups.",
    "NEVER mix decorative serif headlines into Route159's clean geometric technical voice."
  ],
  antiAiRulesZh: [
    "严禁用浮夸霓虹紫电音渐变破坏冷静克制的丹宁蓝与冰蓝体系。",
    "严禁在斜切蓝带与特性列上堆砌沉重黑影或毛玻璃发光框。",
    "严禁用营销轮播图或弹窗遮挡核心软件包搜索入口。",
    "严禁在几何技术字阶中混入多余的花哨装饰衬线体。"
  ],
  scraped: nixosScrapedData
};
