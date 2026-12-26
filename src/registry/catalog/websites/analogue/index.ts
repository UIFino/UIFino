import type { CatalogBrandSpec } from "@/core/design-md";
import { analogueScrapedData } from "./scraped";

export const analogueSpec: CatalogBrandSpec = {
  id: "analogue",
  slug: "analogue.co",
  siteUrl: "https://www.analogue.co",
  name: "Analogue",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/analogue/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><circle cx="17" cy="29" r="9.5" stroke="currentColor" stroke-width="3"/><circle cx="31" cy="19" r="9.5" stroke="currentColor" stroke-width="3"/><circle cx="24" cy="24" r="3.2" fill="currentColor"/></svg>',
  platformLabel: "Web · Hardware",
  category: "Hardware",
  tags: ["dark", "hardware", "fpga", "museum-minimalism", "macro-studio", "monochrome"],
  shortTagsZh: ["桌面网站", "智能硬件", "黑棚微距风", "博朗极简派"],
  shortTagsEn: ["Website", "Hardware", "Studio Macro", "Braun Minimalism"],
  goodForZh: ["旗舰硬件站", "声学相机店", "工业设计展", "芯片开发台"],
  goodForEn: ["Flagship Hardware", "Camera & Audio", "Industrial Monographs", "FPGA Platforms"],
  notForZh: ["团购拼单网", "儿童绘本端", "八卦资讯站"],
  notForEn: ["Flash Deal Marketplaces", "Kids Story Apps", "Tabloid News Portals"],
  summaryZh:
    "在极致的 #000000 暗房黑与 #FFFFFF 纯白影棚双极画布间切换，凭借博物馆级微距硬件光影、-0.05em 超紧字距几何无衬线大标与零装饰满圆胶囊购买钮，确立现代复古硬件重塑美学的最高基准。",
  summaryEn:
    "Achromatic #000000 and #FFFFFF museum-grade hardware gallery pairing dramatic low-key studio macro photography, tightly tracked `-0.05em` geometric display type, and distraction-free pill CTAs.",
  openFontAlt: "Plus Jakarta Sans + Inter + IBM Plex Mono",
  fonts: {
    display: "Circular XX",
    body: "Circular XX",
    mono: "Suisse Intl Mono",
    tracking: "-0.05em",
    serif: false
  },
  radiusScale: ["0px", "12px", "20px", "999px"],
  defaultRadius: "999px",
  spacingScale: [4, 8, 16, 24, 40, 64, 96, 144],
  archetype: "monochrome-museum-hardware-monograph",
  ctaLabel: "Explore Now",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F5F5",
    elevated: "#EAEAEA",
    border: "#DCDCDC",
    ink: "#000000",
    muted: "#595959",
    accent: "#000000",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#0F0F10",
    elevated: "#1A1A1C",
    border: "#2B2B2E",
    ink: "#FFFFFF",
    muted: "#9A9AA0",
    accent: "#FFFFFF",
    accentFg: "#000000"
  },
  rules: [
    "Restrict the entire chrome palette to pure #000000 studio black, #FFFFFF stark white, and #EAEAEA neutral aluminum gray so hardware industrial finishes command 100% of color attention.",
    "Set hero and console titles in medium-weight geometric sans (`Circular XX` / `Plus Jakarta Sans` 500, 47px–54px) with aggressive `-0.05em` (`-2.6px`) negative letter-spacing.",
    "Compose each console chapter (Analogue 3D, Pocket, Mega Sg, Super Nt) as a full-viewport studio lighting study with a centered 2-line caption and a single `41px`-tall `999px` pill CTA.",
    "Present FPGA engineering specs—zero-emulation transistor counts, 4K CRT reference scalers, and 615 PPI LCD subpixels—in clean tabular rows divided by 1px #2B2B2E hairlines."
  ],
  rulesZh: [
    "全站界面骨架严守 #000000 纯黑、#FFFFFF 纯白与 #EAEAEA 阳极氧化灰无彩色体系，把色彩焦点百分百让位给限定版硬件机身与屏幕实拍。",
    "主机名称与首屏标题采用 500 字重几何无衬线体（开源平替 Plus Jakarta Sans，47px～54px），配合极具建筑张力的 -0.05em 紧凑负字距。",
    "每个硬件世代（Analogue 3D、Pocket、Mega Sg）独立成屏，以影棚侧逆光微距渲染衬托两行极简说明与单枚 41px 高满圆胶囊按钮。",
    "FPGA 零模拟晶体管架构与 615 PPI 屏幕像素规格统一使用 1px 细横线参数表冷峻罗列。"
  ],
  antiAiRulesEn: [
    "NEVER introduce retro 8-bit arcade neon gradients, pixel-art confetti, or nostalgic crt scanline gimmicks over the UI chrome; Analogue treats classic consoles like Leica cameras.",
    "NEVER crowd product heroes with countdown timers, discount badges, or multi-button comparison bars.",
    "NEVER use loose letter-spacing on headlines or rounded bubbly fonts; precision requires tight `-0.05em` geometric grotesks.",
    "NEVER wrap studio hardware renders inside bordered gray SaaS cards with drop shadows."
  ],
  antiAiRulesZh: [
    "严禁使用怀旧街机霓虹渐变、像素彩带或廉价扫描线滤镜装饰界面，必须像对待徕卡相机一样以现代工业藏品规格呈现复古主机。",
    "严禁在产品首屏堆砌倒计时促销条、折扣角标或多按钮参数比价栏。",
    "严禁将大标题字距放宽或使用圆头卡通字体，必须保持 -0.05em 紧致精密感。",
    "严禁把影棚级硬件微距大片装进带投影的圆角灰框卡片中。"
  ],
  scraped: analogueScrapedData
};
