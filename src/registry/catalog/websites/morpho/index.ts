import type { CatalogBrandSpec } from "@/core/design-md";
import { morphoScrapedData } from "./scraped";

export const morphoSpec: CatalogBrandSpec = {
  id: "morpho",
  slug: "morpho.org",
  siteUrl: "https://morpho.org",
  name: "Morpho",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/morpho/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 22 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.532 13.591V19.412C2.532 19.77 2.836 19.919 2.93 19.953C3.024 19.993 3.341 20.081 3.624 19.818L8.028 15.585C8.403 15.225 8.765 14.846 9.037 14.403C9.165 14.195 9.218 14.077 9.218 14.077C9.488 13.53 9.488 13.002 9.225 12.475C8.834 11.691 7.836 10.893 6.333 10.136L3.766 11.569C3.004 12.002 2.532 12.766 2.532 13.591Z" fill="#004EC3"/><path d="M0 0.643V6.748C0 7.512 0.512 8.188 1.24 8.405C3.72 9.121 8.04 10.663 9.085 12.928C9.22 13.225 9.301 13.516 9.328 13.82C10.022 12.556 10.339 11.102 10.191 9.628C9.988 7.539 8.883 5.639 7.158 4.429L1.004 0.122C0.896 0.041 0.768 0 0.64 0C0.532 0 0.438 0.021 0.337 0.075C0.135 0.19 0 0.399 0 0.643Z" fill="#5792FF"/><path d="M18.912 13.591V19.412C18.912 19.77 18.609 19.919 18.514 19.953C18.42 19.993 18.103 20.081 17.82 19.818L13.314 15.487C13.007 15.192 12.714 14.88 12.483 14.523C12.3 14.24 12.226 14.077 12.226 14.077C11.956 13.53 11.956 13.002 12.219 12.475C12.61 11.691 13.608 10.893 15.111 10.136L17.678 11.569C18.447 12.002 18.912 12.766 18.912 13.591Z" fill="#004EC3"/><path d="M21.448 0.642V6.748C21.448 7.512 20.936 8.188 20.208 8.404C17.728 9.121 13.408 10.662 12.363 12.927C12.228 13.225 12.147 13.516 12.12 13.82C11.426 12.556 11.109 11.102 11.258 9.628C11.46 7.539 12.565 5.639 14.29 4.429L20.444 0.122C20.552 0.041 20.68 0 20.808 0C20.915 0 21.01 0.02 21.111 0.074C21.313 0.189 21.448 0.399 21.448 0.642Z" fill="#5792FF"/></svg>',
  platformLabel: "Web · Institutional Onchain Credit Network",
  category: "Crypto",
  tags: ["crypto", "light", "institutional", "ice-blue", "cobalt", "blueprint"],
  shortTagsZh: ["链上信贷", "冰蓝网格", "蝴蝶钴蓝", "机构美学"],
  shortTagsEn: ["Onchain Credit", "Ice Grid", "Cobalt Blue", "Institutional"],
  goodForZh: ["机构级金融", "链上协议站", "清透浅蓝页", "资源文档站"],
  goodForEn: ["Institutional DeFi", "Credit Protocols", "Light Fintech", "Resource Hubs"],
  notForZh: ["赛博霓虹盘", "重电商促销", "暗黑游戏站"],
  notForEn: ["Cyberpunk Dexes", "Promo Stores", "Dark Gaming"],
  summaryZh:
    "清透冰蓝数学网格画布（#EDF3FE 占 70%）配纯净白浮卡（#FFFFFF）与蝴蝶钴蓝视觉方块（#3C80FF / #003185），用 300 纤细字重标题、实时美元存贷滚码与极简 Solidity 代码构建机构级信任美学。",
  summaryEn:
    "Crisp ice-blue coordinate-grid canvas (#EDF3FE at 70%) paired with pure-white surfaces (#FFFFFF) and luminous cobalt visual squares (#3C80FF / #003185), expressing institutional DeFi trust through 300-weight type and live TVL readouts.",
  openFontAlt: "Plus Jakarta Sans + IBM Plex Mono",
  fonts: {
    display: "FK Grotesk",
    body: "FK Grotesk",
    mono: "FK Grotesk Mono",
    tracking: "0em",
    serif: false
  },
  radiusScale: ["8px", "12px", "16px", "20px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 36, 56, 80],
  archetype: "institutional-ice-blueprint",
  ctaLabel: "Use Morpho",
  light: {
    canvas: "#EDF3FE",
    surface: "#FFFFFF",
    elevated: "#F4F7FF",
    border: "#D0DDF7",
    ink: "#15181A",
    muted: "#5B677E",
    accent: "#2563EB",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#081226",
    surface: "#0F1D3A",
    elevated: "#162952",
    border: "#253D6E",
    ink: "#EDF3FE",
    muted: "#9DB2D6",
    accent: "#5792FF",
    accentFg: "#081226"
  },
  rules: [
    "Maintain an ultra-clean ice-blue tint (#EDF3FE) with subtle #D0DDF7 blueprint grid hairlines so pure #FFFFFF cards and logos pop cleanly without heavy shadows.",
    "Use light 300–400 weight grotesk display headings paired with uppercase tracked monospace micro-eyebrows (IBM Plex Mono) for institutional clarity.",
    "Express onchain mechanics via calm luminous cobalt squares (#3C80FF to #003185) and clean Solidity source panels instead of noisy 3D token cartoons.",
    "Use pill-shaped buttons (#2563EB primary with white ink, #FFFFFF secondary with #D0DDF7 hairline) and crisp corner crosshairs around blueprint stages."
  ],
  rulesZh: [
    "主画布保持冷冽清爽的冰蓝底（#EDF3FE）与 #D0DDF7 精密工程细格，让纯白卡片与合作机构徽标零阴影自然浮起。",
    "主标题刻意克制在 300～400 轻盈字重，搭配全大写等宽小眉标（IBM Plex Mono）传达瑞士银行般的理性信任。",
    "用澄澈蝴蝶钴蓝发光几何方块（#3C80FF / #003185）与精炼 Solidity 合约代码展现协议本质，摒弃廉价币圈 3D 渲染。",
    "行动按钮统一为全圆胶囊（主蓝底白字 / 副白底蓝细线），关键图形外框点缀极细直角十字准星。"
  ],
  antiAiRulesEn: [
    "NEVER turn Morpho's crisp light ice-blue institutional palette into dark cyberpunk purple-green neon.",
    "NEVER swap the 300-weight FK Grotesk/Plus Jakarta Sans display rhythm for heavy 800-weight condensed banners.",
    "NEVER scatter floating 3D coins, rockets, or glowing laser grids across the hero stage.",
    "NEVER drop the subtle blueprint coordinate grid and tabular TVL readouts that anchor technical credibility."
  ],
  antiAiRulesZh: [
    "严禁把清透冰蓝的机构级视觉改成俗套暗黑赛博紫绿霓虹币圈模板。",
    "严禁把 300 轻盈字重的理性标题换成粗笨加粗的夸张营销大字。",
    "严禁堆砌悬浮 3D 硬币、火箭或发光粒子球，必须保持克制的纯几何蓝块与代码标本。",
    "严禁省略精密坐标细格与实时等宽存贷数值读数，削弱协议级透明信任感。"
  ],
  scraped: morphoScrapedData
};
