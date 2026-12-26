import type { CatalogBrandSpec } from "@/core/design-md";
import { monadScrapedData } from "./scraped";

export const monadSpec: CatalogBrandSpec = {
  id: "monad",
  slug: "monad.xyz",
  siteUrl: "https://www.monad.xyz",
  name: "Monad",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/monad/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 126 24" fill="currentColor" aria-hidden="true"><path d="M11.782 0C8.37963 0 0 8.53443 0 11.9999C0 15.4654 8.37963 24 11.782 24C15.1844 24 23.5642 15.4653 23.5642 11.9999C23.5642 8.53458 15.1845 0 11.782 0ZM9.94598 18.8619C8.51124 18.4637 4.65378 11.5912 5.04481 10.1299C5.43584 8.66856 12.1834 4.73984 13.6181 5.1381C15.0529 5.5363 18.9104 12.4087 18.5194 13.87C18.1283 15.3314 11.3807 19.2602 9.94598 18.8619Z"/><path d="M40.0336 14.6596V14.6552L33.339 2.07919C33.2072 1.83164 32.843 1.89093 32.7935 2.16797L29.4595 20.8455C29.4268 21.0285 29.5649 21.197 29.7476 21.197H32.3271C32.4686 21.197 32.5899 21.0939 32.6151 20.9521L34.5567 10.0541L39.7754 20.1872C39.8851 20.4001 40.1843 20.4001 40.294 20.1872L45.5127 10.0541L47.4543 20.9521C47.4795 21.0939 47.6008 21.197 47.7423 21.197H50.3218C50.5045 21.197 50.6425 21.0285 50.6099 20.8455L47.2759 2.16797C47.2264 1.89093 46.8622 1.83164 46.7304 2.07919L40.0336 14.6596Z"/><path d="M61.4561 2.43127C56.1457 2.43127 51.9858 6.63421 51.9858 12.0007C51.9858 17.3673 56.1457 21.5726 61.4561 21.5726C66.7526 21.5726 70.9022 17.3684 70.9022 12.0007C70.9022 6.63304 66.7526 2.43127 61.4561 2.43127ZM61.4561 18.3683C57.9931 18.3683 55.28 15.571 55.28 12.0007C55.28 8.43046 57.9931 5.63551 61.4561 5.63551C64.9052 5.63551 67.608 8.43163 67.608 12.0007C67.608 15.5699 64.9052 18.3683 61.4561 18.3683Z"/><path d="M85.4983 14.1957L74.394 2.02247C74.2129 1.82394 73.8867 1.95445 73.8867 2.22543V20.8989C73.8867 21.0636 74.0178 21.1971 74.1795 21.1971H76.864C77.0257 21.1971 77.1567 21.0636 77.1567 20.8989V9.78456L88.2365 21.9807C88.4174 22.1799 88.7442 22.0495 88.7442 21.7782V3.10474C88.7442 2.94005 88.6131 2.80655 88.4514 2.80655H85.7911C85.6294 2.80655 85.4983 2.94005 85.4983 3.10474V14.1957Z"/><path d="M91.5906 21.1971H94.4731C94.5873 21.1971 94.691 21.1295 94.7389 21.024L96.8982 16.261H103.803L105.914 21.0217C105.961 21.1285 106.066 21.1971 106.181 21.1971H109.308C109.524 21.1971 109.666 20.9672 109.572 20.7692L100.713 2.09692C100.607 1.87232 100.292 1.87232 100.186 2.09692L91.327 20.7692C91.2331 20.9672 91.3747 21.1971 91.5906 21.1971ZM98.2519 13.3058L100.398 8.56257L102.504 13.3058H98.2519Z"/><path d="M116.57 2.80627H112.14C111.978 2.80627 111.847 2.93978 111.847 3.10446V20.8986C111.847 21.0633 111.978 21.1968 112.14 21.1968H116.57C122.061 21.1968 125.474 17.6733 125.474 12.0004C125.474 6.32744 122.061 2.80627 116.57 2.80627ZM116.57 18.0417H115.141V5.93685H116.57C120.135 5.93685 122.18 8.14707 122.18 12.0004C122.18 15.8396 120.135 18.0417 116.57 18.0417Z"/></svg>',
  platformLabel: "Web · L1 Blockchain",
  category: "Crypto",
  tags: ["crypto", "light", "institutional", "violet", "layer-1", "minimal"],
  shortTagsZh: ["桌面网站", "加密前沿", "清冷白紫", "机构公链"],
  shortTagsEn: ["Website", "Crypto", "Cool Violet", "Layer 1"],
  goodForZh: ["公链官网页", "机构金融站", "协议数据页", "开发者文档"],
  goodForEn: ["Institutional L1s", "Financial Protocols", "Performance Specs", "Chain Ecosystems"],
  notForZh: ["迷因代币站", "娱乐社交页", "复古印刷风"],
  notForEn: ["Meme Coin Sites", "Social Entertainment", "Vintage Print"],
  summaryZh:
    "摒弃传统加密暗黑霓虹套路，以 93% 以上冷雪白（#FAFAFC / #FFFFFF / #F4F4F8）建立机构级克制秩序，局部以 #6E54FF 品牌紫与 #E4FF3F 微点缀激活节奏，搭配 brittiSans 与 Roboto Mono 清晰数据排版。",
  summaryEn:
    "Breaks away from dark crypto clichés with >93% cool off-white neutrality (#FAFAFC / #FFFFFF / #F4F4F8), disciplined #6E54FF brand-violet highlights, subtle #E4FF3F lime micro-cues, and Swiss-crisp tabular metrics.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "brittiSans",
    body: "Inter",
    mono: "Roboto Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "institutional-cool-white-l1-chain",
  ctaLabel: "Get in touch",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F3FF",
    elevated: "#E9E9F5",
    border: "#DFDCF0",
    ink: "#141122",
    muted: "#57526E",
    accent: "#5A3CE8",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C0917",
    surface: "#161128",
    elevated: "#20193B",
    border: "#2B234A",
    ink: "#F5F3FF",
    muted: "#A8A1C7",
    accent: "#9F87FF",
    accentFg: "#100826"
  },
  rules: [
    "Maintain >= 90% calm #FAFAFC and #FFFFFF surfaces so the #6E54FF violet showcase card acts as a deliberate focal anchor.",
    "Pair 500-weight brittiSans-style headings with uppercase +0.08em Roboto Mono eyebrow tags and tabular numerals.",
    "Anchor primary buttons in compact 32px full-pill graphite (#26262B) rather than loud saturated neon boxes.",
    "In dark mode, strictly pair #9F87FF bright-violet accents with #100826 dark ink for WCAG AAA legibility."
  ],
  rulesZh: [
    "保持 90% 以上清朗 #FAFAFC 与 #FFFFFF 留白基底，让 #6E54FF 品牌紫卡片成为克制的视觉锚点。",
    "采用 500 字重清爽无衬线标题搭配 +0.08em 大写等宽眉题与表格对齐数字，强化机构级信任感。",
    "主操作按钮使用克制的 32px 全圆角深墨灰（#26262B）胶囊，避免廉价高饱和发光按钮。",
    "深色模式下亮紫 #9F87FF 高亮色严格搭配 #100826 深墨字，确保清晰可读。"
  ],
  antiAiRulesEn: [
    "NEVER flood institutional blockchain layouts with dark glowing mesh blobs or flying 3D coins.",
    "NEVER place white text over bright #E4FF3F lime or #9F87FF dark-mode violet highlights.",
    "NEVER inflate compact 1px-bordered KPI strips into thick shadowed dashboard widgets.",
    "NEVER trade calm editorial photography for generic sci-fi hologram stock art."
  ],
  antiAiRulesZh: [
    "严禁在机构级公链页面堆砌暗黑霓虹网格、发光球体或旋转 3D 金币。",
    "严禁在亮青柠 #E4FF3F 或深色模式亮紫 #9F87FF 上使用纯白文字。",
    "严禁把 1px 细线性能指标条改成臃肿厚阴影的后台卡片。",
    "严禁用廉价科幻全息插画取代真实团队、会议与行业媒体实拍图。"
  ],
  scraped: monadScrapedData
};
