import type { CatalogBrandSpec } from "@/core/design-md";
import { porterRunScrapedData } from "./scraped";

const PORTER_LOGO_SVG =
  '<svg viewBox="-7.3055 -4.286 1200 208.572" role="img" aria-label="Porter"><clipPath id="porter-view"><rect x="-7.3055" y="-4.286" width="1200" height="208.572"/></clipPath><g clip-path="url(#porter-view)"><g><clipPath id="porter-c0"><rect x="-27.3055" y="0" width="241" height="200"/></clipPath><rect x="-7.3055" y="0" width="201" height="200" fill="#FFEA4B"/><g clip-path="url(#porter-c0)"><path d="M121.429 114.286L54.286 114.286L54.286 200L25.714 200L25.714 0L121.429 0Q151.714 0 168.714 15.143Q185.714 30.286 185.714 57.143Q185.714 84 168.714 99.143Q151.714 114.286 121.429 114.286ZM54.286 90L121.429 90Q139.714 90 148.429 81.143Q157.143 72.286 157.143 57.143Q157.143 42 148.429 33.143Q139.714 24.286 121.429 24.286L54.286 24.286Z" fill="#000000"/></g></g><g><clipPath id="porter-c1"><rect x="372.6945" y="0" width="241" height="200"/></clipPath><rect x="392.6945" y="0" width="201" height="200" fill="#FFEA4B"/><g clip-path="url(#porter-c1)"><path d="M453.246 90L520.389 90Q538.675 90 547.389 81.143Q556.104 72.286 556.104 57.143Q556.104 42 547.389 33.143Q538.675 24.286 520.389 24.286L453.246 24.286ZM520.389 114.286L506.104 114.286L591.818 200L553.246 200L468.961 114.286L453.246 114.286L453.246 200L424.675 200L424.675 0L520.389 0Q550.675 0 567.675 15.143Q584.675 30.286 584.675 57.143Q584.675 84 567.675 99.143Q550.675 114.286 520.389 114.286Z" fill="#000000"/></g></g><g><clipPath id="porter-c2"><rect x="572.6945" y="0" width="241" height="200"/></clipPath><rect x="592.6945" y="0" width="201" height="200" fill="#FFEA4B"/><g clip-path="url(#porter-c2)"><path d="M769.104 0L769.104 24.286L701.961 24.286L701.961 200L673.389 200L673.389 24.286L606.246 24.286L606.246 0Z" fill="#000000"/></g></g><g><clipPath id="porter-c3"><rect x="772.6945" y="0" width="241" height="200"/></clipPath><rect x="792.6945" y="0" width="201" height="200" fill="#FFEA4B"/><g clip-path="url(#porter-c3)"><path d="M809.318 200L809.318 0L949.318 0L949.318 24.286L837.889 24.286L837.889 84.286L943.604 84.286L943.604 108.571L837.889 108.571L837.889 175.714L949.318 175.714L949.318 200Z" fill="#000000"/></g></g><g><clipPath id="porter-c4"><rect x="972.6945" y="0" width="240" height="200"/></clipPath><rect x="992.6945" y="0" width="200" height="200" fill="#FFEA4B"/><g clip-path="url(#porter-c4)"><path d="M1021.104 90L1088.246 90Q1106.532 90 1115.246 81.143Q1123.961 72.286 1123.961 57.143Q1123.961 42 1115.246 33.143Q1106.532 24.286 1088.246 24.286L1021.104 24.286ZM1088.246 114.286L1073.961 114.286L1159.675 200L1121.104 200L1036.818 114.286L1021.104 114.286L1021.104 200L992.532 200L992.532 0L1088.246 0Q1118.532 0 1135.532 15.143Q1152.532 30.286 1152.532 57.143Q1152.532 84 1135.532 99.143Q1118.532 114.286 1088.246 114.286Z" fill="#000000"/></g></g><g><rect x="192.6945" y="0" width="201" height="200" fill="#FFEA4B"/><path d="M192.6945 0h40v40h-40ZM207.6945 15h10v10h-10ZM352.6945 0h40v40h-40ZM367.6945 15h10v10h-10ZM232.6945 40h40v40h-40ZM247.6945 55h10v10h-10ZM272.6945 40h40v40h-40ZM287.6945 55h10v10h-10ZM312.6945 40h40v40h-40ZM327.6945 55h10v10h-10ZM232.6945 80h40v40h-40ZM247.6945 95h10v10h-10ZM312.6945 80h40v40h-40ZM327.6945 95h10v10h-10ZM232.6945 120h40v40h-40ZM247.6945 135h10v10h-10ZM272.6945 120h40v40h-40ZM287.6945 135h10v10h-10ZM312.6945 120h40v40h-40ZM327.6945 135h10v10h-10ZM192.6945 160h40v40h-40ZM207.6945 175h10v10h-10ZM352.6945 160h40v40h-40ZM367.6945 175h10v10h-10Z" fill="#000000" fill-rule="evenodd"/></g></g></svg>';

export const porterRunSpec: CatalogBrandSpec = {
  id: "porter-run",
  slug: "porter.run",
  siteUrl: "https://porter.run",
  name: "Porter",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/porter-run/cover.webp",
  logoSvg: PORTER_LOGO_SVG,
  platformLabel: "Web · Infra",
  category: "Infra",
  tags: ["light", "infra", "kubernetes", "industrial", "yellow", "sharp-corners"],
  shortTagsZh: ["容器云基建", "工业亮黄块", "零圆角硬边", "像素点阵标"],
  shortTagsEn: ["Cloud Infra", "Signal Yellow", "Zero Radius", "Pixel Matrix"],
  goodForZh: ["云基建官网", "部署平台页", "定价计算器", "工程工具站"],
  goodForEn: ["Cloud Infra", "Deploy PaaS", "Pricing Calc", "Dev Systems"],
  notForZh: ["柔美花艺站", "手绘插画网", "圆润社交页"],
  notForEn: ["Soft Floral", "Hand-Drawn", "Round Social"],
  summaryZh:
    "鲜明的工业制图美学容器云官网：以纯白与浅灰（#FFFFFF / #F4F5F6）为画布，穿插冰青蓝（#BFF9F3）部署带与信号亮黄（#FFEA4B）证言区块，全面执行 0px 直角与像素网格插画，配合扩展体无衬线与等宽数据排版。",
  summaryEn:
    "Industrial blueprint-style PaaS site pairing pure white (#FFFFFF) and #F4F5F6 grids with #BFF9F3 mint-cyan and #FFEA4B signal-yellow bands, strict 0px sharp corners, pixel-grid diagrams, and extended sans + mono typography.",
  openFontAlt: "Space Grotesk + JetBrains Mono",
  fonts: {
    display: "Riforma LL Extended",
    body: "Riforma Mono LL Extended",
    mono: "Riforma Mono LL Extended",
    tracking: "tight",
    serif: false
  },
  radiusScale: ["0px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "sharp-industrial-signal-yellow-cloud-infra",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F5F6",
    elevated: "#FAFCFD",
    border: "#CACACA",
    ink: "#000000",
    muted: "#44535C",
    accent: "#FFEA4B",
    accentFg: "#000000"
  },
  dark: {
    canvas: "#0B0E11",
    surface: "#161B20",
    elevated: "#1F272E",
    border: "#2D3944",
    ink: "#F4F6F8",
    muted: "#9CAAB5",
    accent: "#FFEA4B",
    accentFg: "#0B0E11"
  },
  rules: [
    "Enforce strict 0px border-radius across buttons, cards, pricing tables, and calculator modules to maintain blueprint precision.",
    "Anchor neutral #FFFFFF/#F4F5F6 sections with bold color slabs in signal yellow (#FFEA4B) and ice cyan (#BFF9F3).",
    "Always pair #FFEA4B signal-yellow fills with #000000 ink (17.5:1 contrast) — never place white text on yellow surfaces.",
    "Combine tight-tracked wide display headings (76px, -0.02em) with crisp 14px monospace body metadata."
  ],
  rulesZh: [
    "全站按钮、卡片、定价阶梯与计算器模块严格执行 0px 直角，保持工业工程图纸般利落。",
    "在纯净白灰基底（#FFFFFF / #F4F5F6）上成块穿插信号亮黄（#FFEA4B）与冰青（#BFF9F3）色带。",
    "信号黄（#FFEA4B）背景一律搭配纯黑 #000000 文字（对比度 17.5:1），严禁在黄底放白字。",
    "用紧字距宽体大标题（76px / -0.02em）反衬 14px 等宽技术正文与参数。"
  ],
  antiAiRulesEn: [
    "NEVER soften buttons or cards with rounded-xl pills; zero-radius sharp geometry defines Porter.",
    "NEVER put white ink over #FFEA4B signal yellow — enforce pure black ink.",
    "NEVER scatter blurry drop shadows behind pixel-grid modules; use crisp 1px #CACACA/#000000 borders.",
    "NEVER replace the stark black pricing calculator band with pastel gradients."
  ],
  antiAiRulesZh: [
    "严禁给按钮或卡片擅自添加圆角胶囊，零圆角硬边是 Porter 的核心识别语言。",
    "严禁在信号黄（#FFEA4B）底色上使用白字，必须配纯黑前景色。",
    "严禁在像素网格卡片背后堆砌高斯投影，仅用清晰 1px 描边分区。",
    "严禁用柔和粉彩渐变破坏定价页硬核纯黑计算器区块。"
  ],
  scraped: porterRunScrapedData
};
