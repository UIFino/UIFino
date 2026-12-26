import type { CatalogBrandSpec } from "@/core/design-md";
import { livekitScrapedData } from "./scraped";

export const livekitSpec: CatalogBrandSpec = {
  id: "livekit",
  slug: "livekit.io",
  siteUrl: "https://livekit.io",
  name: "LiveKit",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/livekit/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 210 49" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M8.42129 0.5H0.365692V47.7521H29.5892V40.8509H8.42129V0.5Z"/><path fill="currentColor" d="M42.8865 22.0111H35.0809V47.7498H42.8865V22.0111Z"/><path fill="currentColor" d="M65.8647 46.8174L55.9365 14.2383H48.1309L58.5593 47.7506H73.1702L83.5986 14.2383H75.73L65.8647 46.8174Z"/><path fill="currentColor" d="M102.963 13.4957C92.8455 13.4957 86.4143 20.7087 86.4143 30.9665C86.4143 41.1635 92.6584 48.5 102.963 48.5C110.829 48.5 116.512 45.0181 118.635 37.8678H110.698C109.512 41.1008 107.325 43.0318 103.016 43.0318C98.2708 43.0318 94.9626 39.7361 94.3384 33.2719H119.191C119.309 32.4478 119.371 31.6165 119.376 30.784C119.378 20.3343 112.884 13.4957 102.963 13.4957ZM94.3995 27.8571C95.2127 21.8282 98.3968 18.9677 102.963 18.9677C107.769 18.9677 111.016 22.5105 111.392 27.8571H94.3995Z"/><path fill="currentColor" d="M165.02 0.5H154.904L135.298 22.137V0.5H127.242V47.7521H135.298V23.878L156.903 47.7521H167.205L144.602 22.8821L165.02 0.5Z"/><path fill="currentColor" d="M178.504 14.2383H170.698V39.977H178.504V14.2383Z"/><path fill="currentColor" d="M35.0818 14.2383H27.2763V22.0101H35.0818V14.2383Z"/><path fill="currentColor" d="M186.311 39.9799H178.506V47.7516H186.311V39.9799Z"/><path fill="currentColor" d="M209.634 39.9799H201.829V47.7516H209.634V39.9799Z"/><path fill="currentColor" d="M209.633 22.0116V14.2398H201.828V0.5H194.022V14.2398H186.217V22.0116H194.022V39.9804H201.828V22.0116H209.633Z"/></svg>',
  platformLabel: "Web · Real-Time Voice & Video AI",
  category: "AI & LLM",
  tags: ["ai", "dark", "voice", "cyan", "realtime", "devtools"],
  shortTagsZh: ["桌面网站", "人工智能", "纯黑电青标", "语音智能体"],
  shortTagsEn: ["Website", "AI & LLM", "Void & Cyan", "Voice AI"],
  goodForZh: ["语音AI平台", "实时通信站", "开发者官网", "API定价页"],
  goodForEn: ["Voice AI Sites", "WebRTC Infra", "Dev Platforms", "Usage Pricing"],
  notForZh: ["母婴生活站", "食品零售页", "纸媒画册站"],
  notForEn: ["Family Retail", "Food Brands", "Print Lookbooks"],
  summaryZh:
    "以深邃纯黑（#070707 / 98.1%）为舞台，搭配 1px 深灰网格线（#202020）、300 轻字重几何标题与标志性电青（#20D5F9）信号光晕，聚焦实时语音、视频与具身智能体基础设施。",
  summaryEn:
    "Ultra-dark obsidian canvas (#070707, 98.1%) etched with 1px #202020 structural hairlines, 300-weight display typography, and sharp #20D5F9 signal cyan for real-time voice, video, and physical AI infrastructure.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "Public Sans",
    body: "Public Sans",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["4px", "8px", "12px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "obsidian-cyan-realtime-voice-ai-infra",
  ctaLabel: "Start building",
  light: {
    canvas: "#F8FAFB",
    surface: "#FFFFFF",
    elevated: "#EAF4F7",
    border: "#D2DCE0",
    ink: "#070707",
    muted: "#4E5D63",
    accent: "#007C99",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#070707",
    surface: "#111111",
    elevated: "#1A1A1A",
    border: "#2A2A2A",
    ink: "#FFFFFF",
    muted: "#9E9E9E",
    accent: "#20D5F9",
    accentFg: "#041A20"
  },
  rules: [
    "Anchor the entire experience on pure #070707 void (98%+) etched strictly with 1px #202020 hairlines and whisper-faint #051518 cyan ambient washes.",
    "Use crisp 4px architectural radii for buttons and terminal cards, keeping interactive chrome tightly disciplined.",
    "Set headlines in calm 300-weight geometric sans (48px H1 / 36px H2, -1.2px tracking, Space Grotesk fallback) to project precision engineering.",
    "Reserve electric cyan (#20D5F9 on dark, #007C99 on light) strictly for active metrics, live voice indicators, and primary CTAs."
  ],
  rulesZh: [
    "全站以极净纯黑（#070707 / 98%+）打底，辅以 1px #202020 细网格线与极克制的 #051518 暗青环境光晕。",
    "主按钮与代码终端统一采用 4px 锐利微圆角，维持冷静精密的工程师工具气质。",
    "标题选用 300 轻字重几何无衬线（48px / 36px，负字距 -1.2px，开源平替 Space Grotesk），拉开高端硬件级辨识度。",
    "电青强调色（暗底 #20D5F9 / 浅底合规 #007C99）严格聚焦于实时指示灯、关键数据与核心行动按钮。"
  ],
  antiAiRulesEn: [
    "NEVER pair bright #20D5F9 cyan buttons with white text — always use dark #041A20 ink for crisp readability.",
    "NEVER dilute LiveKit's surgical obsidian-cyan aesthetic with loud purple-pink AI gradients.",
    "NEVER inflate disciplined 4px rectangular buttons into puffy rounded SaaS pills.",
    "NEVER strip the interactive code walkthroughs and voice-pipeline architecture diagrams out of the dark narrative."
  ],
  antiAiRulesZh: [
    "严禁在明亮 #20D5F9 电青按钮上配白字，须严格搭配深墨 #041A20 确保对比清晰。",
    "严禁混入俗套紫粉 AI 渐变破坏冷冽精密的黑青基调。",
    "严禁把克制 4px 矩形按钮改成臃肿圆胶囊。",
    "严禁抽离交互式代码演示与语音链路架构图。"
  ],
  scraped: livekitScrapedData
};
