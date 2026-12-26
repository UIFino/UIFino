import type { CatalogBrandSpec } from "@/core/design-md";
import { pocketbaseScrapedData } from "./scraped";

export const pocketbaseSpec: CatalogBrandSpec = {
  id: "pocketbase",
  slug: "pocketbase.io",
  siteUrl: "https://pocketbase.io",
  name: "PocketBase",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/pocketbase/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M5.684 12a.632.632 0 0 1-.631-.632V4.421c0-.349.282-.632.631-.632h2.37c.46 0 .889.047 1.287.139.407.084.758.23 1.053.44.303.202.541.475.715.82.173.335.26.75.26 1.246 0 .479-.092.894-.273 1.247a2.373 2.373 0 0 1-.715.869 3.11 3.11 0 0 1-1.053.503c-.398.11-.823.164-1.273.164h-.46a.632.632 0 0 0-.632.632v1.52a.632.632 0 0 1-.632.631Zm1.279-4.888c0 .349.283.632.632.632h.343c1.04 0 1.56-.437 1.56-1.31 0-.428-.135-.73-.404-.907-.26-.176-.645-.264-1.156-.264h-.343a.632.632 0 0 0-.632.631Zm6.3 13.098a.632.632 0 0 1-.631-.631v-6.947a.63.63 0 0 1 .631-.632h2.203c.44 0 .845.034 1.216.1.38.06.708.169.984.328.276.16.492.37.647.63.164.26.246.587.246.982 0 .185-.03.37-.09.554a1.537 1.537 0 0 1-.26.516 1.857 1.857 0 0 1-1.076.7.031.031 0 0 0-.023.03c0 .015.01.028.025.03.591.111 1.04.32 1.346.626.311.31.466.743.466 1.297 0 .42-.082.78-.246 1.083a2.153 2.153 0 0 1-.685.755 3.4 3.4 0 0 1-1.036.441 5.477 5.477 0 0 1-1.268.139zm1.271-5.542c0 .349.283.631.632.631h.21c.465 0 .802-.088 1.009-.264.207-.176.31-.424.31-.743 0-.302-.107-.516-.323-.642-.207-.135-.535-.202-.984-.202h-.222a.632.632 0 0 0-.632.632Zm0 3.463c0 .349.283.631.632.631h.39c1.019 0 1.528-.369 1.528-1.108 0-.36-.125-.621-.376-.78-.241-.16-.625-.24-1.152-.24h-.39a.632.632 0 0 0-.632.632zM1.389 0C.629 0 0 .629 0 1.389V15.03a1.4 1.4 0 0 0 1.389 1.39H8.21a.632.632 0 0 0 .63-.632.632.632 0 0 0-.63-.63H1.389c-.078 0-.125-.05-.125-.128V1.39c0-.078.047-.125.125-.125H15.03c.078 0 .127.047.127.125v6.82a.632.632 0 0 0 .631.63.632.632 0 0 0 .633-.63V1.389A1.4 1.4 0 0 0 15.032 0ZM15.79 7.578a.632.632 0 0 0-.632.633.632.632 0 0 0 .631.63h6.822c.078 0 .125.05.125.128V22.61c0 .078-.047.125-.125.125H8.97c-.077 0-.127-.047-.127-.125v-6.82a.632.632 0 0 0-.631-.63.632.632 0 0 0-.633.63v6.822A1.4 1.4 0 0 0 8.968 24h13.643c.76 0 1.389-.629 1.389-1.389V8.97a1.4 1.4 0 0 0-1.389-1.39Z"/></svg>',
  platformLabel: "Web · Embedded Backend",
  category: "Infra",
  tags: ["infra", "open-source", "minimal-docs", "sky-ice", "sqlite"],
  shortTagsZh: ["桌面网站", "数据基建", "冰蓝极简风", "开源文档"],
  shortTagsEn: ["Website", "Infra", "Sky Minimal", "Open Docs"],
  goodForZh: ["开源项目", "单文件工具", "文档站点", "极客产品"],
  goodForEn: ["Open-Source Tools", "Compact Landing", "API Docs", "Indie Backends"],
  notForZh: ["浮夸营销", "潮流电商", "暗黑游戏"],
  notForEn: ["Hype Marketing", "Fashion DTC", "Dark Gaming"],
  summaryZh:
    "堪称开源后端的极简教科书：清爽晴空冰蓝（#B8DBE5）首屏托起实时后台实景，纯白（#FFFFFF）正文零冗余装饰，配合利落 2px 炭黑（#25272D）描边按钮与浅灰代码框，克制而诚恳。",
  summaryEn:
    "Textbook open-source minimalism pairing a serene #B8DBE5 sky-ice hero and embedded admin preview with crisp #FFFFFF documentation, sharp 2px #25272D controls, and quiet #E8EAEE code blocks.",
  openFontAlt: "IBM Plex Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Source Sans Pro",
    body: "Source Sans Pro",
    mono: "Ubuntu Mono",
    tracking: "-0.015em",
    serif: false
  },
  radiusScale: ["2px", "4px", "6px", "8px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "minimal-open-source-docs",
  ctaLabel: "Live demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#E8EAEE",
    elevated: "#B8DBE5",
    border: "#D9DDE2",
    ink: "#25272D",
    muted: "#58666F",
    accent: "#25272D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#14161A",
    surface: "#1E2128",
    elevated: "#292E37",
    border: "#3B424E",
    ink: "#F4F6F9",
    muted: "#A6B0BD",
    accent: "#B8DBE5",
    accentFg: "#14161A"
  },
  rules: [
    "Keep marketing copy ultra-concise and let a real live-dashboard screenshot anchor the calm #B8DBE5 hero.",
    "Use crisp 2px #25272D borders and tight 4px corners on buttons, code frames, and documentation callouts.",
    "Reserve #FFFFFF and #E8EAEE for frictionless SDK reading and technical installation guides.",
    "Pair humanist sans prose (IBM Plex Sans / Inter alt) with legible JetBrains Mono code blocks and zero gratuitous animations."
  ],
  rulesZh: [
    "保持极致克制的开源文案，将首屏焦点直接交给晴空冰蓝（#B8DBE5）上的真实管理后台截图。",
    "所有按钮、代码框与文档提示卡均采用利落 2px 炭黑描边与 4px 紧凑圆角。",
    "大面积留用 #FFFFFF 纯白与 #E8EAEE 浅灰保障 SDK 示例与安装文档零干扰阅读。",
    "人文无衬线正文（IBM Plex Sans / Inter 平替）搭配清晰 JetBrains Mono 代码块，杜绝炫技动效。"
  ],
  antiAiRulesEn: [
    "NEVER bloat PocketBase's crisp 1-page simplicity into a noisy 15-section enterprise funnel.",
    "NEVER inject purple-blue glowing AI gradients over the calm #B8DBE5 sky hero.",
    "NEVER replace sharp 2px outlined buttons with soft drop-shadowed SaaS pills.",
    "NEVER invent fake marketing metrics or stock photography."
  ],
  antiAiRulesZh: [
    "严禁把精炼直白的单页开源官网扩写成冗长夸张的营销漏斗。",
    "严禁在清爽 #B8DBE5 冰蓝首屏叠涂紫蓝发光 AI 渐变。",
    "严禁把干练 2px 炭黑描边方框改成带厚阴影的大圆胶囊。",
    "严禁堆砌虚构增长数字或通用商务摄影。"
  ],
  scraped: pocketbaseScrapedData
};
