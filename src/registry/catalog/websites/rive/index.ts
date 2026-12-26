import type { CatalogBrandSpec } from "@/core/design-md";
import { riveScrapedData } from "./scraped";

export const riveSpec: CatalogBrandSpec = {
  id: "rive",
  slug: "rive.app",
  siteUrl: "https://rive.app",
  name: "Rive",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/rive/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><path d="M87.3 55.7c2.4-1.4 4.3-3.2 5.7-5.6q2.1-3.6 2.1-7.8V25.5c0-2.8-.7-5.4-2.1-7.7a16.1 16.1 0 0 0-5.7-5.6q-3.6-2.1-7.8-2.1H5v14.7h73.8c.8 0 1.5.7 1.5 1.5v15.3c0 .8-.7 1.5-1.5 1.5H32.6V58h16.2l27 32.1h19.3l-27-32.2h11.4q4.2 0 7.8-2.1Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Design",
  category: "Design",
  tags: ["dark", "design", "animation", "game-engine", "state-machine", "hud"],
  shortTagsZh: ["桌面网站", "设计创意", "纯黑引擎风", "状态机动效"],
  shortTagsEn: ["Website", "Design", "OLED Pitch-Black", "2D/3D Engine"],
  goodForZh: ["动效引擎站", "创意工具台", "游戏开发页", "状态机编辑器"],
  goodForEn: ["Animation Engines", "Creative Pro Tools", "Game UI Platforms", "Agentic CLI Showcases"],
  notForZh: ["政务办事厅", "母婴商城页", "传统律所站"],
  notForEn: ["Government Portals", "Baby Care Retail", "Traditional Law Firms"],
  summaryZh:
    "在 71% 绝对纯黑（#000000）无边框舞台上，以宽体机械大写标题、4px 锐角纯白等宽按钮与 1px 光谱细框提示词盒，烘托高饱和实时骨骼绑定与三维仪表盘状态机画面。",
  summaryEn:
    "Uncompromising #000000 OLED pitch-black stage pairing wide uppercase geometric display type, 4px solid-white monospace CTAs, and 1px spectrum-rimmed prompt boxes around live 2D/3D state-machine artboards.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "Orbitron",
    body: "Inter",
    mono: "PragmataPro VF",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["4px", "6px", "8px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 36, 56, 96],
  archetype: "oled-engine-hud-showcase",
  ctaLabel: "Start building free",
  light: {
    canvas: "#F5F5F7",
    surface: "#FFFFFF",
    elevated: "#EBEBEF",
    border: "#D8D8DF",
    ink: "#09090B",
    muted: "#52525B",
    accent: "#09090B",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#0E0E10",
    elevated: "#17171B",
    border: "#27272D",
    ink: "#FFFFFF",
    muted: "#A1A1AA",
    accent: "#38F2AF",
    accentFg: "#050506"
  },
  rules: [
    "Anchor the entire page on true #000000 pitch black with #0E0E10 card surfaces and `1px solid rgba(255,255,255,0.08)` hairlines so vibrant live artboards, bone rigs, and HUD telemetry command 100% of chromatic focus.",
    "Set section headlines in bold wide uppercase display typography (`Space Grotesk` uppercase fallback, 1.02 line-height, -0.03em tracking) paired with 12px–13px `JetBrains Mono` uppercase button labels and numbered `01–05` step rails.",
    "Use crisp 4px-radius #FFFFFF solid fills (#000000 ink) for primary CTAs and `rgba(255,255,255,0.05)` translucent 4px pills for secondary actions, reserving prismatic 1px spectrum rims strictly for copyable CLI/agent prompt boxes.",
    "When using neon mint #38F2AF for status checkmarks or dark-mode accent fills, always pair it with deep #050506 foreground ink (14.5:1 contrast) rather than white text."
  ],
  rulesZh: [
    "全站铺设 100% 纯黑 #000000 底板配 #0E0E10 炭黑卡面与 8% 透明度白细线，把全部色彩饱和度留给状态机骨骼舞台、游戏仪表盘与曲线编辑器。",
    "大标题一律采用紧凑全大写宽体机械字（开源平替 Space Grotesk 大写，行高 1.02，字距 -0.03em），搭配 12px～13px 等宽大写按钮文案与 01～05 编号导轨。",
    "主按钮采用 4px 硬朗圆角纯白实心块配纯黑字，次按钮采用 5% 白半透细框，仅在可复制的命令行与代理提示词外框点缀 1px 光谱细描边。",
    "暗色模式下使用 #38F2AF 霓虹薄荷青作为勾选徽章或强调填充时，前景文字必须采用 #050506 深黑墨色以保证 14.5:1 超高可读对比度。"
  ],
  antiAiRulesEn: [
    "NEVER wash out the #000000 stage with milky dark-blue or purple background fog; keep the canvas absolute #000000 so interactive artboards glow cleanly.",
    "NEVER use bubbly 24px pill buttons; Rive's pro-engine precision relies on tight 4px–6px corners and uppercase monospace labels.",
    "NEVER place white text on bright #38F2AF mint badges; always use #050506 dark ink on luminous accent fills.",
    "NEVER show static stock illustrations where editor chrome belongs; frame real state-machine node graphs, bone hierarchies, and `.rml` markup."
  ],
  antiAiRulesZh: [
    "严禁在 #000000 纯黑背景上涂抹灰蒙蒙的蓝紫雾气渐变，画布必须保持纯粹墨黑以凸显高反差动态画板。",
    "严禁使用圆鼓鼓的 24px 胶囊大按钮，专业图形引擎质感依赖 4px～6px 利落小圆角与全大写等宽字体标签。",
    "严禁在 #38F2AF 荧光薄荷青高亮底色上叠印白字，亮色强调块必须配 #050506 深黑前景字。",
    "严禁用空洞的抽象几何插画充数，功能区必须展示真实的状态机连线、骨骼权重网格与 `.rml` 声明源码。"
  ],
  scraped: riveScrapedData
};
