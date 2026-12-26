import type { CatalogBrandSpec } from "@/core/design-md";
import { golangScrapedData } from "./scraped";

export const golangSpec: CatalogBrandSpec = {
  id: "golang",
  slug: "go.dev",
  siteUrl: "https://go.dev",
  name: "Go",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/golang/cover.webp",
  logoUrl: "/catalog/golang/logo.svg",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "programming-language", "go-cyan", "pragmatic", "sandbox"],
  shortTagsZh: ["开发工具", "编程语言", "海青蓝主色", "务实交互窗"],
  shortTagsEn: ["DevTools", "Go Language", "Go Cyan", "Live Sandbox"],
  goodForZh: ["语言门户站", "开源工具页", "交互教程页", "开发者文档"],
  goodForEn: ["Language Sites", "OSS Portals", "Live Tutorials", "Dev Docs"],
  notForZh: ["奢华暗夜风", "潮牌电商站", "霓虹赛博风"],
  notForEn: ["Noir Luxury", "Streetwear", "Cyber Neon"],
  summaryZh:
    "以经典海青蓝（#007D9C）顶栏/首屏配合高反差明黄（#FDDD00）启动主钮，中段大比例纯白承载企业徽标墙、浅奶黄（#FFFFDD）可运行代码窗与简洁灰框用例卡，彰显务实高效的工程美学。",
  summaryEn:
    "Pairs iconic Go-cyan (#007D9C) top bands and #FDDD00 yellow CTAs with a crisp 71.4% white documentation canvas, a pragmatic #FFFFDD runnable sandbox, and a grounded #253443 navy footer.",
  openFontAlt: "Work Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Work Sans",
    body: "Inter",
    mono: "SFMono-Regular",
    tracking: "normal",
    serif: false
  },
  radiusScale: ["0px", "4px", "4px", "8px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "pragmatic-go-cyan-yellow-gopher-language-portal",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F8F8",
    elevated: "#FFFFFF",
    border: "#C6C8CA",
    ink: "#202224",
    muted: "#555759",
    accent: "#006B86",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#16202A",
    surface: "#1F2D3B",
    elevated: "#283A4C",
    border: "#3A5066",
    ink: "#FFFFFF",
    muted: "#B2C2D1",
    accent: "#57D2F2",
    accentFg: "#16202A"
  },
  rules: [
    "Anchor top navigation and hero identity in iconic Go cyan (#007D9C / #006B86) paired directly with a high-contrast #FDDD00 Get Started button using black ink.",
    "Include an immediately runnable code sandbox (#FFFFDD cream panel) on the landing page to showcase simplicity firsthand.",
    "Organize ecosystem categories inside restrained 4px-radius #FFFFFF cards with 1px #C6C8CA hairline borders and zero drop shadows.",
    "Close with a solid #253443 deep-navy sitemap footer keeping every documentation and governance link plainly accessible."
  ],
  rulesZh: [
    "以经典 Go 青蓝（#007D9C / #006B86）主导顶栏与首屏，配纯黑文字的明黄（#FDDD00）启动主钮。",
    "在首页直接内嵌浅奶黄（#FFFFDD）可运行代码演练窗，让开发者零门槛感受语言简洁度。",
    "应用场景与热门包卡片统一采用 4px 圆角与 1px #C6C8CA 细灰框，摒弃多余浮夸阴影。",
    "底部以扎实深海军蓝（#253443）多栏页脚稳稳收束文档、包库与社区治理入口。"
  ],
  antiAiRulesEn: [
    "NEVER swamp Go's clean pragmatic cyan-and-white portal in dark purple AI neon gradients.",
    "NEVER put white text on bright #FDDD00 yellow buttons where legibility collapses.",
    "NEVER replace the authentic runnable code sandbox with a decorative static hero mockup.",
    "NEVER soften disciplined 4px rectangular cards into oversized bubbly SaaS blobs."
  ],
  antiAiRulesZh: [
    "严禁用浮夸暗紫 AI 渐变淹没务实清爽的海青蓝与纯白门户气质。",
    "严禁在明亮黄 #FDDD00 按钮上使用对比度极低的浅色白字。",
    "严禁将真实可运行代码演练窗替换成纯装饰性静态假界面图。",
    "严禁将利落克制的 4px 工程卡片膨胀成圆滚滚的浮夸 SaaS 气泡。"
  ],
  scraped: golangScrapedData
};
