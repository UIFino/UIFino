import type { CatalogBrandSpec } from "@/core/design-md";
import { pleoScrapedData } from "./scraped";

export const pleoSpec: CatalogBrandSpec = {
  id: "pleo",
  slug: "pleo.io",
  siteUrl: "https://www.pleo.io",
  name: "Pleo",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/pleo/cover.webp",
  logoSvg: '<svg viewBox="0 0 1888 662" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M1558.95 661.861C1745.27 661.861 1888 517.346 1888 330.93C1888 144.515 1745.27 0 1558.95 0C1372.62 0 1229.89 144.515 1229.89 330.93C1229.89 517.346 1372.62 661.861 1558.95 661.861ZM0 649.889H119.656V442.096C155.553 464.329 196.578 473.735 238.457 473.735C372.643 473.735 476.914 371.121 476.914 236.867C476.914 102.614 372.643 0 238.457 0C107.69 0 0 102.614 0 236.867V649.889ZM238.457 355.729C171.792 355.729 121.365 303.567 121.365 236.867C121.365 170.168 171.792 118.006 238.457 118.006C305.123 118.006 355.549 170.168 355.549 236.867C355.549 303.567 305.123 355.729 238.457 355.729ZM533.324 649.889H870.07V531.883H652.98V11.9716H533.324V649.889ZM1198.27 661.861L1199.98 543.854C1100.83 543.854 1019.64 481.431 999.982 388.223H1164.94V273.637H999.982C1019.64 180.43 1100.83 118.006 1199.98 118.006L1199.12 0C1012.8 0 870.07 144.515 870.07 330.93C870.07 519.056 1014.51 661.861 1198.27 661.861ZM1558.95 543.854C1439.29 543.854 1351.26 450.647 1351.26 330.93C1351.26 211.214 1439.29 118.006 1558.95 118.006C1678.6 118.006 1766.63 211.214 1766.63 330.93C1766.63 450.647 1678.6 543.854 1558.95 543.854Z" fill="currentColor"></path></svg>',
  platformLabel: "Web · Business Spend",
  category: "Fintech",
  tags: ["fintech", "light", "pink", "scandi", "expense", "corporate-card"],
  shortTagsZh: ["桌面网站", "金融支付", "北欧粉黑", "企业费控"],
  shortTagsEn: ["Website", "Fintech", "Nordic Pink", "Spend Platform"],
  goodForZh: ["企业费控站", "商务卡平台", "财务自动化", "欧洲金融站"],
  goodForEn: ["Business Spend", "Corporate Cards", "Finance Automation", "European Fintech"],
  notForZh: ["硬核量化端", "古典奢侈品", "政务档案库"],
  notForEn: ["Quant Terminals", "Heritage Luxury", "Archive Portals"],
  summaryZh:
    "北欧极简冷白画布（#EEF4F4 / #FAFCFC）撞色哑光炭黑（#131414）与招牌泡泡糖粉（#FEB6FE），结尾以通栏巨幅粉色 PLEO 字标页脚收束，兼具冷静金融秩序与鲜明品牌记忆。",
  summaryEn:
    "Unites cool Nordic neutrals (#EEF4F4 / #FAFCFC) with matte #131414 charcoal bands and signature #FEB6FE bubblegum-pink accents, anchored by an oversized pink PLEO watermark footer.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Pleo Scandi Gellix Headline",
    body: "Pleo Scandi Gellix Headline",
    mono: "JetBrains Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["8px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "nordic-pink-business-spend",
  ctaLabel: "Get started",
  light: {
    canvas: "#FAFCFC",
    surface: "#EEF4F4",
    elevated: "#E1E6E6",
    border: "#D5DDDD",
    ink: "#131414",
    muted: "#525B5B",
    accent: "#131414",
    accentFg: "#FEB6FE"
  },
  dark: {
    canvas: "#101111",
    surface: "#1A1C1C",
    elevated: "#242727",
    border: "#323636",
    ink: "#FAFCFC",
    muted: "#A3ADAD",
    accent: "#FEB6FE",
    accentFg: "#131414"
  },
  rules: [
    "Pair pastel #FEB6FE bubblegum-pink buttons and highlights strictly with deep #131414 charcoal ink (11.72:1 contrast).",
    "Keep >= 60% of the canvas in cool Nordic #EEF4F4 / #FAFCFC neutrals so dark AI bands and pink callouts stay sharp.",
    "Use full-pill 9999px primary buttons with refined 400-weight Scandi display typography rather than heavy bold.",
    "Close with a grounded #131414 multi-column footer crowned by an architectural pink brand wordmark."
  ],
  rulesZh: [
    "招牌泡泡糖粉 #FEB6FE 按钮与高亮区严格搭配 #131414 深炭黑文字（11.72:1 对比度），严禁粉底配白字。",
    "保持 60% 以上北欧冷灰白留白基底，衬托深黑 AI 管控区块与粉色视觉锚点。",
    "主操作采用全圆角 9999px 胶囊按钮配 400 常规字重北欧大标题，简洁克制。",
    "页脚采用 #131414 深黑多列地图搭配巨幅粉色 PLEO 字标，形成强力记忆点。"
  ],
  antiAiRulesEn: [
    "NEVER pair white text on pastel #FEB6FE pink buttons or badges.",
    "NEVER swamp calm Nordic grids in glowing neon magenta gradients.",
    "NEVER replace crisp real expense/accounting UI previews with generic floating 3D cards.",
    "NEVER inflate serene 400-weight Scandi headlines to loud 900 bold weights."
  ],
  antiAiRulesZh: [
    "严禁在明亮 #FEB6FE 粉色按钮或标签上配纯白文字。",
    "严禁把克制的北欧冷白网格染成廉价赛博霓虹洋红渐变。",
    "严禁用抽象 3D 浮空卡片替代真实的报销审批与 ERP 对账界面。",
    "严禁把 400 常规字重北欧主标粗暴拉到 900 超粗黑体。"
  ],
  scraped: pleoScrapedData
};
