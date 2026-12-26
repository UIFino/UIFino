import type { CatalogBrandSpec } from "@/core/design-md";
import { modalScrapedData } from "./scraped";

export const modalSpec: CatalogBrandSpec = {
  id: "modal",
  slug: "modal.com",
  siteUrl: "https://modal.com",
  name: "Modal",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/modal/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 323 169" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M130.748 3.51562L161.264 56.2499L98.4038 165.234C97.1382 167.344 94.8881 168.75 92.3569 168.75H35.4032C34.1375 168.75 32.8719 168.469 31.8875 167.765C30.9031 167.203 29.9188 166.219 29.3562 165.234L0.949716 116.016C-0.315921 113.906 -0.315921 111.094 0.949716 108.984L61.8409 3.51562C62.4035 2.39062 63.3878 1.54687 64.3722 0.984374C65.3566 0.421875 66.6222 0 67.8879 0H124.701C127.232 0 129.482 1.40625 130.748 3.51562ZM321.578 108.984L260.687 3.51562C260.124 2.39062 259.14 1.54687 258.155 0.984374C257.171 0.421875 255.905 0 254.64 0H197.827C195.295 0 193.045 1.40625 191.78 3.51562L161.264 56.2499L224.124 165.234C225.389 167.344 227.639 168.75 230.171 168.75H286.984C288.249 168.75 289.515 168.469 290.499 167.765C291.484 167.203 292.468 166.219 293.031 165.234L321.437 116.016C322.703 113.906 322.703 111.094 321.437 108.984H321.578Z" fill="#62DE61"/><path d="M96.2838 56.2499H161.253L130.737 3.51562C129.471 1.40625 127.221 0 124.69 0H67.8775C66.6118 0 65.3462 0.28125 64.3618 0.984374L96.2838 56.2499Z" fill="url(#modal-g0)"/><path d="M96.2934 56.248L64.3714 0.982422C63.387 1.54492 62.4026 2.5293 61.8401 3.51367L0.949223 108.982C-0.316408 111.092 -0.316408 113.904 0.949223 116.014L29.3556 165.232C29.9181 166.357 30.9025 167.201 31.8869 167.764L96.2934 56.248Z" fill="url(#modal-g1)"/><path d="M161.26 56.25H96.2908L31.8843 167.765C32.8687 168.328 34.1343 168.75 35.3999 168.75H92.2127C94.7439 168.75 96.9939 167.344 98.2596 165.234L161.119 56.25H161.26Z" fill="#09AF58"/><path d="M321.569 116.016C322.132 114.891 322.554 113.766 322.554 112.5H258.71L226.788 167.766C227.772 168.328 229.038 168.75 230.303 168.75H287.116C289.647 168.75 291.897 167.344 293.163 165.234L321.569 116.016Z" fill="#09AF58"/><path d="M197.822 0C196.556 0 195.291 0.28125 194.306 0.984374L258.713 112.5H322.557C322.557 111.234 322.275 110.109 321.572 108.984L260.681 3.51562C259.416 1.40625 257.166 0 254.635 0H197.822Z" fill="url(#modal-g2)"/><path d="M226.793 167.764L258.715 112.498L194.308 0.982422C193.324 1.54492 192.339 2.5293 191.777 3.51367L161.261 56.248L224.121 165.232C224.683 166.357 225.668 167.201 226.652 167.764H226.793Z" fill="url(#modal-g3)"/><defs><linearGradient id="modal-g0" x1="136.925" y1="70.3124" x2="88.6904" y2="-13.0783" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#BFF9B4"/><stop offset="1" stop-color="#80EE64"/></linearGradient><linearGradient id="modal-g1" x1="7.55863" y1="153.701" x2="87.8552" y2="14.482" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#80EE64"/><stop offset="0.18" stop-color="#7BEB63"/><stop offset="0.36" stop-color="#6FE562"/><stop offset="0.55" stop-color="#5ADA60"/><stop offset="0.74" stop-color="#3DCA5D"/><stop offset="0.93" stop-color="#18B759"/><stop offset="1" stop-color="#09AF58"/></linearGradient><linearGradient id="modal-g2" x1="299.072" y1="126.14" x2="218.635" y2="-13.0785" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#BFF9B4"/><stop offset="1" stop-color="#80EE64"/></linearGradient><linearGradient id="modal-g3" x1="250.277" y1="154.264" x2="169.981" y2="15.0445" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#80EE64"/><stop offset="0.18" stop-color="#7BEB63"/><stop offset="0.36" stop-color="#6FE562"/><stop offset="0.55" stop-color="#5ADA60"/><stop offset="0.74" stop-color="#3DCA5D"/><stop offset="0.93" stop-color="#18B759"/><stop offset="1" stop-color="#09AF58"/></linearGradient></defs></svg>',
  platformLabel: "Web · Serverless AI Cloud",
  category: "AI & LLM",
  tags: ["ai-cloud", "serverless-gpu", "neon-lime", "obsidian-green", "pill-cta"],
  shortTagsZh: ["桌面网站", "人工智能", "墨绿荧光风", "胶囊按钮组"],
  shortTagsEn: ["Website", "AI Cloud", "Obsidian Lime", "Pill CTAs"],
  goodForZh: ["算力云平台", "模型推理站", "开发者官网", "按量定价页"],
  goodForEn: ["GPU Cloud", "Model Inference", "Developer Sites", "Usage Pricing"],
  notForZh: ["医疗温和风", "传统银行", "复古手绘风"],
  notForEn: ["Soft Medical", "Legacy Banking", "Hand-Drawn Art"],
  summaryZh:
    "以墨绿曜石黑（#040804，31%）与石墨深炭（#181818，30.2%）构建沉稳硬核的 AI 算力基座，用高对比荧光绿（#7FEE64）公告条、立体几何标志与等距线框图打造强辨识度，配合 48px 全圆角灰白胶囊按钮（#E3E5E1）与等宽计费明细表。",
  summaryEn:
    "Hardcore AI compute aesthetic anchored on obsidian green-black (#040804, 31%) and charcoal (#181818, 30.2%), punctuated by a neon-lime (#7FEE64) announcement strip, isometric 3D green marks, 48px pill CTAs (#E3E5E1), and monospace GPU rate tables.",
  openFontAlt: "DM Sans + JetBrains Mono",
  fonts: {
    display: "ABC Diatype",
    body: "ABC Diatype",
    mono: "DM Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["8px", "12px", "24px", "48px"],
  defaultRadius: "48px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "obsidian-lime-ai-cloud",
  ctaLabel: "Sign up",
  light: {
    canvas: "#F7F8F6",
    surface: "#FFFFFF",
    elevated: "#ECEDE9",
    border: "#D5D8D2",
    ink: "#10120F",
    muted: "#525650",
    accent: "#166E2D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#040804",
    surface: "#10120F",
    elevated: "#1A1C19",
    border: "#2B2F29",
    ink: "#E3E5E1",
    muted: "#A8ABA6",
    accent: "#7FEE64",
    accentFg: "#040804"
  },
  rules: [
    "Layer #040804 obsidian green-black, #10120F moss-slate panels, and #181818 charcoal surfaces for deep low-glare developer immersion.",
    "Reserve high-energy #7FEE64 neon lime strictly for the top announcement strip, brand glyph, and active data highlights—paired with #040804 dark ink.",
    "Use full-pill 48px border-radius #E3E5E1 off-white primary buttons with #10120F ink for unmistakable contrast against dark sections.",
    "Format GPU pricing rates, latency figures, and CLI snippets in monospace (JetBrains Mono alt) with strict tabular alignment."
  ],
  rulesZh: [
    "以 #040804 墨绿曜石黑、#10120F 灰绿面板与 #181818 深炭色分层铺底，营造低眩光的开发者算力质感。",
    "高能量荧光绿（#7FEE64）严格限定于顶部公告条、立体品牌标与关键状态强调，且前景字必须使用深墨色 #040804。",
    "暗色区块主行动按钮采用 48px 全圆角灰白胶囊（#E3E5E1）配 #10120F 深字，对比锐利。",
    "GPU 秒级单价、延迟数据与命令行片段统一使用等宽字体（JetBrains Mono 平替）保持列对齐。"
  ],
  antiAiRulesEn: [
    "NEVER swap Modal's signature green-black #040804 tint for cliché purple/indigo cyberpunk gradients.",
    "NEVER place white text directly over bright #7FEE64 neon lime fills; always enforce #040804 dark foreground ink.",
    "NEVER drown the dark canvas with loud thick borders; keep card outlines at subtle 5% white opacity.",
    "NEVER replace the crisp full-pill 48px CTA geometry with squared boxy SaaS buttons."
  ],
  antiAiRulesZh: [
    "严禁把标志性的墨绿曜石底色（#040804）替换成陈词滥调的紫蓝赛博霓虹渐变。",
    "严禁在明亮荧光绿（#7FEE64）色块上放置白字，必须使用 #040804 深黑前景保证清晰可读。",
    "严禁在暗色背景使用刺眼粗灰边框，卡片描边应克制在 5% 透明白细线。",
    "严禁将标志性的 48px 全圆角胶囊按钮改成笨重的方角后台按钮。"
  ],
  scraped: modalScrapedData
};
