import type { CatalogBrandSpec } from "@/core/design-md";
import { matrixOrgScrapedData } from "./scraped";

export const matrixOrgSpec: CatalogBrandSpec = {
  id: "matrix-org",
  slug: "matrix.org",
  siteUrl: "https://matrix.org",
  name: "Matrix.org",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/matrix-org/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="currentColor"><path d="M 30,2.0000001 V 30 h -1 -2 v 2 h 5 V -3.3333334e-8 L 27,0 v 2 z"/><path d="M 9.9515939,10.594002 V 12.138 h 0.043994 c 0.3845141,-0.563728 0.8932271,-1.031728 1.4869981,-1.368 0.580003,-0.322998 1.244999,-0.485 1.993002,-0.485 0.72,0 1.376999,0.139993 1.971998,0.42 0.595,0.279004 1.047001,0.771001 1.355002,1.477001 0.338003,-0.500001 0.795999,-0.941 1.376999,-1.323001 0.579999,-0.382998 1.265998,-0.574 2.059998,-0.574 0.602003,0 1.160002,0.074 1.674002,0.220006 0.514,0.148006 0.953998,0.382998 1.321999,0.706998 0.36601,0.322999 0.653001,0.746 0.859,1.268002 0.205001,0.521998 0.307994,1.15 0.307994,1.887001 v 7.632997 h -3.127 v -6.463997 c 0,-0.383002 -0.01512,-0.743002 -0.04399,-1.082003 -0.02079,-0.3072 -0.103219,-0.607113 -0.242003,-0.881998 -0.133153,-0.25081 -0.335962,-0.457777 -0.584001,-0.596002 -0.257008,-0.146003 -0.605998,-0.220006 -1.046997,-0.220006 -0.440002,0 -0.796003,0.085 -1.068,0.253002 -0.272013,0.170003 -0.485001,0.390002 -0.639001,0.662003 -0.159119,0.287282 -0.263585,0.601602 -0.307994,0.926997 -0.05197,0.346923 -0.07801,0.697217 -0.07801,1.048002 v 6.353999 h -3.128005 v -6.398 c 0,-0.338003 -0.0072,-0.673001 -0.02116,-1.004001 -0.01134,-0.313663 -0.07487,-0.623229 -0.187994,-0.915999 -0.107943,-0.276623 -0.300435,-0.512126 -0.550001,-0.673001 -0.25799,-0.168 -0.636,-0.253002 -1.134999,-0.253002 -0.198123,0.0083 -0.394383,0.04195 -0.584002,0.100006 -0.258368,0.07446 -0.498455,0.201827 -0.704999,0.373985 -0.227981,0.183987 -0.421999,0.449 -0.583997,0.794003 -0.161008,0.345978 -0.242003,0.797998 -0.242003,1.356998 v 6.618999 H 6.99942 V 10.590001 Z"/><path d="M 2,2.0000001 V 30 h 3 v 2 H 0 V 9.2650922e-8 L 5,0 v 2 z"/></svg>',
  platformLabel: "Web · Open Protocol",
  category: "Content & Community",
  tags: ["community", "protocol", "decentralized", "monochrome", "docs"],
  shortTagsZh: ["桌面网站", "内容社区", "方括号极简", "开放协议站"],
  shortTagsEn: ["Website", "Community", "Open Protocol", "Stark Mono"],
  goodForZh: ["开放协议站", "技术文档站", "基金会官网", "社区新闻页"],
  goodForEn: ["Open Protocols", "Tech Docs", "Foundations", "Dev News"],
  notForZh: ["美妆零售站", "儿童启蒙页", "糖果色产品"],
  notForEn: ["Beauty Retail", "Kids Apps", "Pastel Consumer"],
  summaryZh:
    "安全去中心化通讯协议 Matrix.org 官方门户：极致克制的纯黑（#000000）与纯白（#FFFFFF）高反差交替，搭配标志性方括号 `[m]` 徽标、药丸形黑色主按钮与极简星轨节点图解，兼具工程严谨与基金会公信力。",
  summaryEn:
    "Open decentralized communications standard Matrix.org balances stark #000000 horizon heroes and footers against crisp #FFFFFF editorial sections, anchored by the iconic bracketed [m] monogram, pill CTAs, and clean constellation graphics.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Helvetica Neue",
    body: "Helvetica Neue",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "6px", "12px", "9999px"],
  defaultRadius: "9999px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "stark-protocol-foundation",
  ctaLabel: "Start a conversation",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F8F8",
    elevated: "#FFFFFF",
    border: "#D2D2D2",
    ink: "#000000",
    muted: "#595959",
    accent: "#006E9C",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#121212",
    elevated: "#1E1E1E",
    border: "#333333",
    ink: "#FFFFFF",
    muted: "#B3B3B3",
    accent: "#FFCB00",
    accentFg: "#000000"
  },
  rules: [
    "Alternate stark #000000 protocol bands with crisp #FFFFFF documentation sections so the visual language feels authoritative and uncluttered.",
    "Use generous full-pill primary buttons (radius 9999px, 2px solid borders) to echo Matrix's iconic minimalist identity.",
    "Frame developer docs (/docs) in a calm left-rail navigation + wide white prose canvas with restrained #006E9C link highlights.",
    "Apply amber-gold (#FFCB00) constellation node accents sparingly against pure black to symbolize federated message routing."
  ],
  rulesZh: [
    "采用锋利的纯黑（#000000）协议声明带与纯白（#FFFFFF）技术内容区强烈交替，尽显权威秩序感。",
    "主按钮统一使用饱满全胶囊圆角（9999px）搭配 2px 利落描边，强化极简工程特征。",
    "文档页采用左侧稳定目录栏配宽敞白底正文区，仅用克制深蓝（#006E9C）高亮超链接。",
    "在纯黑背景节点星轨图上极克制点缀琥珀黄（#FFCB00），象征去中心化网络路由。"
  ],
  antiAiRulesEn: [
    "NEVER drown Matrix's stark black-and-white protocol identity in glowing purple SaaS fog.",
    "NEVER replace crisp Helvetica/Inter grotesque discipline with decorative marketing serifs.",
    "NEVER clutter open-standard docs pages with floating popup chat widgets or noisy banners.",
    "NEVER drop the signature square-bracket [m] logo framing when rendering monochrome marks."
  ],
  antiAiRulesZh: [
    "严禁在冷峻黑白开放协议站中堆砌浮夸紫粉 SaaS 发光渐变。",
    "严禁用花哨装饰衬线体替换干练克制的新怪诞无衬线排版。",
    "严禁在技术文档阅读页叠加弹窗聊天浮窗或喧哗推广横条。",
    "严禁丢失标志性方括号 `[m]` 徽标结构。"
  ],
  scraped: matrixOrgScrapedData
};
