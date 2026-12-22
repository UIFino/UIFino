import type { CatalogBrandSpec } from "@/core/design-md";
import { lottiefilesScrapedData } from "./scraped";

export const lottiefilesSpec: CatalogBrandSpec = {
  id: "lottiefiles",
  slug: "lottiefiles.com",
  siteUrl: "https://lottiefiles.github.io/lottie-docs/",
  name: "Lottie Docs",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/lottiefiles/cover.jpg",
  logoUrl: "/catalog/lottiefiles/mark.png",
  platformLabel: "Web · Motion design reference",
  category: "Design",
  tags: [
    "motion design",
    "Lottie animation",
    "keyframes",
    "precomposition",
    "format documentation"
  ],
  shortTagsZh: [
    "动效规范",
    "逐帧示例",
    "资产说明",
    "动画预览"
  ],
  shortTagsEn: [
    "Motion docs",
    "Keyframes",
    "Asset types",
    "Live specimen"
  ],
  goodForZh: [
    "示例式指南",
    "动效文档",
    "格式参考"
  ],
  goodForEn: [
    "Example guides",
    "Motion documentation",
    "Format references"
  ],
  notForZh: [
    "商品商城",
    "摄影图集",
    "营销落地页"
  ],
  notForEn: [
    "Product stores",
    "Photo galleries",
    "Sales landing pages"
  ],
  summaryZh: "本条目是 LottieFiles 发布的动画格式文档，不是其商业素材市场。弹跳球示例把预览与关键帧分解相连，入门和资产篇给出关键概念。浅色是实拍，深色为图鉴适配。许可与采集说明：/catalog/lottiefiles/ATTRIBUTION.txt。",
  summaryEn: "This is the animation-format reference published by LottieFiles, not its commercial library. The bouncing ball pairs native playback with a keyframe walkthrough; Introduction and Assets ground the format vocabulary. Light is captured, dark is an adaptation. License and sources: /catalog/lottiefiles/ATTRIBUTION.txt.",
  openFontAlt: "Outfit + Inter + JetBrains Mono",
  fonts: {
    display: "Arboria",
    body: "Karla",
    mono: "Hack",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: [
    "0px",
    "4px"
  ],
  defaultRadius: "0px",
  spacingScale: [
    8,
    10,
    16,
    20,
    24,
    28,
    32,
    48
  ],
  archetype: "animated-format-reference",
  ctaLabel: "Guide",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F6F8",
    elevated: "#FCFDFF",
    border: "#CCCCCC",
    ink: "#343838",
    muted: "#4C5863",
    accent: "#00C1A2",
    accentFg: "#20272C"
  },
  dark: {
    canvas: "#161C20",
    surface: "#20272C",
    elevated: "#29333B",
    border: "#46545E",
    ink: "#EDF1F3",
    muted: "#BBC8D0",
    accent: "#74EAD4",
    accentFg: "#162321"
  },
  rulesZh: [
    "动画示例放在概念之前，再逐步讲外层、图层、形状和关键帧。",
    "正文和代码保持同一阅读对齐；让内部代码区处理长行。",
    "顶栏容纳全站栏目与搜索，页内目录和阅读区分别组织。",
    "用 36px Arboria 当桌面主标题，正文 Karla 16px，JSON 示例用 Hack 14px。"
  ],
  rules: [
    "Show the playback specimen before explaining top-level data, layers, shapes and keyframes.",
    "Align prose and code to a single reading column; let source panels handle their own long lines.",
    "Keep site sections and search in the top bar while the section index remains independent.",
    "Use measured 36px Arboria titles, 16px Karla prose and 14px Hack for JSON examples."
  ],
  antiAiRulesZh: [
    "不要把动画格式文档画成购买素材的商品墙。",
    "不要将全部动画属性塞入同一张无注释时序图。",
    "不要把青色铺成整页背景，只让它标示链接和交互。",
    "不要拿桌面截图裁出手机原型，保留真实菜单和独立阅读区。"
  ],
  antiAiRulesEn: [
    "Do not turn format documentation into a purchasable asset gallery.",
    "Do not compress every property into one unlabeled timeline.",
    "Do not tint the whole page mint; keep it for links and interaction.",
    "Do not crop a desktop capture to fake the original mobile menu and reading column."
  ],
  scraped: lottiefilesScrapedData
};
