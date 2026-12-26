import type { CatalogBrandSpec } from "@/core/design-md";
import { prismaScrapedData } from "./scraped";

export const prismaSpec: CatalogBrandSpec = {
  id: "prisma",
  slug: "prisma.io",
  siteUrl: "https://www.prisma.io",
  name: "Prisma",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/prisma/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M21.8068 18.2848L13.5528.7565c-.207-.4382-.639-.7273-1.1286-.7541-.5023-.0293-.9523.213-1.2062.6253L2.266 15.1271c-.2773.4518-.2718 1.0091.0158 1.4555l4.3759 6.7786c.2608.4046.7127.6388 1.1823.6388.1332 0 .267-.0188.3987-.0577l12.7019-3.7568c.3891-.1151.7072-.3904.8737-.7553s.1633-.7828-.0075-1.1454zm-1.8481.7519L9.1814 22.2242c-.3292.0975-.6448-.1873-.5756-.5194l3.8501-18.4386c.072-.3448.5486-.3996.699-.0803l7.1288 15.138c.1344.2856-.019.6224-.325.7128z"/></svg>',
  platformLabel: "Web · TypeScript Data Infra",
  category: "Infra",
  tags: ["infra", "light", "orm", "prism-ribbon", "clean-white"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "白底棱镜彩"],
  shortTagsEn: ["Website", "Infra", "Light-First", "White & Prism"],
  goodForZh: ["ORM工具", "数据库平台", "全栈托管云", "开发者文档"],
  goodForEn: ["ORM Tooling", "Postgres Platforms", "Full-Stack Clouds", "Developer Docs"],
  notForZh: ["暗黑游戏站", "奢华复古", "促销电商"],
  notForEn: ["Dark Gaming", "Vintage Luxury", "Flash-Sale Retail"],
  summaryZh:
    "高纯净纯白主画布（#FFFFFF）搭配几何感 Sora 500 居中标题与高反差纯黑胶囊按钮（#151515），仅在首屏与收尾横幅处以柔和青蓝（#7CE7EF）、珊瑚粉（#FF9FA3）与暖琥珀（#F8DA85）棱镜光带点睛。",
  summaryEn:
    "Ultra-clean #FFFFFF canvas pairing geometric 500-weight Sora headings and solid #151515 pill CTAs, accented solely at hero and closing bands by soft cyan (#7CE7EF), coral (#FF9FA3), and amber (#F8DA85) prism ribbons.",
  openFontAlt: "Sora + Inter + JetBrains Mono",
  fonts: {
    display: "Sora",
    body: "Inter",
    mono: "Inter",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["6px", "12px", "16px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "typescript-infra",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9FAF5",
    elevated: "#F1F2EE",
    border: "#E5E5E5",
    ink: "#151515",
    muted: "#646567",
    accent: "#0B6B74",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0F1115",
    surface: "#161920",
    elevated: "#20242E",
    border: "#2D3340",
    ink: "#F9FAF5",
    muted: "#A0A8B8",
    accent: "#7CE7EF",
    accentFg: "#0F1115"
  },
  rules: [
    "Keep >= 88% of viewport area in pure white (#FFFFFF) and warm off-white (#F9FAF5) separated strictly by crisp 1px #E5E5E5 structural hairlines.",
    "Confine the multi-hue prism wash (coral #FF9FA3, cyan #7CE7EF, amber #F8DA85) to hero edge ribbons and the closing CTA banner rather than tinting every card.",
    "Style primary actions as crisp solid #151515 full-pill buttons (9999px radius, #F9FAF5 ink) so chromatic accents stay purely atmospheric.",
    "Pair geometric Sora 500 display headings (62px / 48px) with neutral 16px Inter copy and tabular JetBrains Mono snippets for schema and CLI steps."
  ],
  rulesZh: [
    "保持 88% 以上页面为纯白（#FFFFFF）与微暖白（#F9FAF5）留白画布，功能模块统一以 1px #E5E5E5 细线边界分隔。",
    "珊瑚粉（#FF9FA3）、冰青蓝（#7CE7EF）与琥珀金（#F8DA85）棱镜柔彩仅克制用于首屏边缘与底部转化横幅，避免每张卡片色彩泛滥。",
    "主行动按钮统一采用高反差纯黑全圆角胶囊（#151515 底配 #F9FAF5 字），让彩色棱镜始终退居氛围层。",
    "标题采用 Sora 500 几何体（62px / 48px），正文配清爽 16px Inter，Schema 与命令片段统一用等宽 JetBrains Mono。"
  ],
  antiAiRulesEn: [
    "NEVER apply rainbow prism gradients directly onto body text or H1 headlines; keep headings crisp #151515 deep ink.",
    "NEVER fill content cards with heavy blurred pastel shadows; keep crisp flat 1px #E5E5E5 borders on white.",
    "NEVER replace Prisma's real CLI workflows, vendor cost comparisons, and schema demos with stock developer portraits.",
    "NEVER place low-contrast cyan or pastel pink text directly on #FFFFFF; use deep teal #0B6B74 or #151515 ink for interactive links."
  ],
  antiAiRulesZh: [
    "严禁把彩虹棱镜渐变直接涂在 H1 或正文字体上，主标题必须保持纯粹利落的 #151515 墨黑。",
    "严禁给功能卡片叠加厚重彩色发光阴影，坚持白底 1px #E5E5E5 极简细框秩序。",
    "严禁用空洞的人物摆拍图库替代真实 CLI 流程、架构成本对比表与 Schema 代码演示。",
    "严禁在纯白底上直接使用浅青或粉红文字，交互强调统一采用高对比深青（#0B6B74）或墨黑。"
  ],
  scraped: prismaScrapedData
};
