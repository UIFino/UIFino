import type { CatalogBrandSpec } from "@/core/design-md";
import { nextjsScrapedData } from "./scraped";

export const nextjsSpec: CatalogBrandSpec = {
  id: "nextjs",
  slug: "nextjs.org",
  siteUrl: "https://nextjs.org",
  name: "Next.js",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/nextjs/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 278 56" fill="currentColor"><path d="M184.65.02h48.38v8.93h-19.19v46.98h-9.6V8.95h-19.59zM105.08.02v8.93H66.3v14.37h31.19v8.93H66.3V47h38.78v8.93H56.7V.02zM129.24.05h-12.56l44.98 55.9h12.6l-22.5-27.93L174.24.1 161.67.1l-16.2 20.1zM142.13 39.98l-6.3-7.82L116.65 56h12.6z"/><path fill-rule="evenodd" d="M57.04 55.93 12 0H0v55.91h9.6V11.95l35.38 43.98z" clip-rule="evenodd"/><path d="M235.2 55.6q-1.05 0-1.8-.74a2.4 2.4 0 0 1-.75-1.77q0-1.02.74-1.75.75-.73 1.8-.73 1.02 0 1.77.73a2.4 2.4 0 0 1 .41 3 2.6 2.6 0 0 1-2.18 1.25M251.57 32.04h4.25v16.38q0 2.26-.96 3.88a6.5 6.5 0 0 1-2.68 2.5 9 9 0 0 1-3.99.86 9 9 0 0 1-3.73-.73 6 6 0 0 1-2.63-2.18 6.3 6.3 0 0 1-.97-3.6h4.26q0 .95.42 1.63.42.69 1.14 1.04a4 4 0 0 0 1.67.37 3.3 3.3 0 0 0 1.75-.43q.71-.42 1.09-1.27a5 5 0 0 0 .38-2.07zM273.32 38.45a3.1 3.1 0 0 0-1.35-2.32 5.3 5.3 0 0 0-3.1-.84q-1.34 0-2.3.4t-1.47 1.08q-.5.69-.52 1.56 0 .74.35 1.26.34.54.93.9.58.38 1.3.63.72.24 1.44.42l2.22.55q1.33.3 2.58.83 1.24.52 2.23 1.32a5.71 5.71 0 0 1 2.14 4.56q0 2.05-1.06 3.6a7 7 0 0 1-3.07 2.42q-2 .88-4.84.88-2.76 0-4.78-.85a7 7 0 0 1-3.17-2.45 7 7 0 0 1-1.23-3.94h4.22a3.5 3.5 0 0 0 2.5 3.23q1.09.4 2.42.4 1.4 0 2.46-.42 1.06-.4 1.65-1.16.6-.74.62-1.74-.02-.92-.55-1.51-.53-.6-1.48-1t-2.22-.73l-2.7-.68a11 11 0 0 1-4.6-2.25 5.1 5.1 0 0 1-1.7-4q0-2.07 1.14-3.61a7.4 7.4 0 0 1 3.1-2.4q1.97-.87 4.45-.87 2.5 0 4.41.86a7 7 0 0 1 2.99 2.38 6 6 0 0 1 1.12 3.49z"/></svg>',
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "minimal", "grid", "devtools", "vercel"],
  shortTagsZh: ["桌面网站", "开发工具", "极简浅白", "工程网格"],
  shortTagsEn: ["Website", "DevTools", "Light Minimal", "Hairline Grid"],
  goodForZh: ["框架官网", "技术文档", "产品介绍", "开源门户"],
  goodForEn: ["Framework Landing", "Developer Docs", "Engineering Showcase", "Open-Source Portal"],
  notForZh: ["潮流潮牌", "餐饮预约", "暗黑游戏"],
  notForEn: ["Streetwear Fashion", "Restaurant Booking", "Neon Gaming Sites"],
  summaryZh:
    "极简建筑浅灰底板（#FAFAFA）叠加 1px #E6E6E6 精密网格、Geist 紧密负字距 64px 大字标题与单点高纯度电钴蓝（#0057FF）主推卡，现代 React 工程框架与三栏技术文档标杆。",
  summaryEn:
    "Architectural #FAFAFA light canvas ruled by 1px #E6E6E6 structural hairlines, tight-tracked 64px Geist typography, stark black/white CTAs, and a single electric cobalt (#0057FF) release tile.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "GeistSans",
    body: "GeistSans",
    mono: "Geist Mono",
    tracking: "-0.06em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "devtools-framework",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F2F2F2",
    border: "#E6E6E6",
    ink: "#171717",
    muted: "#4D4D4D",
    accent: "#0057FF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0A0A",
    surface: "#111111",
    elevated: "#1A1A1A",
    border: "#262626",
    ink: "#EDEDED",
    muted: "#A1A1A1",
    accent: "#0057FF",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Maintain >= 95% monochrome architectural whitespace (#FAFAFA canvas, #FFFFFF surfaces, #171717 ink) and restrict #0057FF electric cobalt strictly to one featured release bento tile.",
    "Set H1 (64px) and H2 (56px) in Geist at 450 medium weight with 1.00 line-height and aggressive -0.06em negative letter-spacing.",
    "Define bento cards, search triggers, and 3-column docs panes using 1px #E6E6E6 hairlines rather than drop shadows or heavy gray fills.",
    "Render CLI install commands, keyboard shortcuts (Cmd+K), and version badges in 12px Geist Mono with slight positive tracking (+0.05em)."
  ],
  rulesZh: [
    "全页 95% 以上保持建筑黑白灰（#FAFAFA 底板、#FFFFFF 卡片、#171717 字色），电钴蓝（#0057FF）仅克制地落在右下角单张主推版本卡片上。",
    "H1（64px）与 H2（56px）采用 Geist 450 适中字重，行高紧收至 1.00 并施加 -0.06em 紧凑负字距，塑造 Vercel 系建筑排版张力。",
    "特性矩阵、⌘K 搜索框与三栏技术文档统一用 1px #E6E6E6 浅灰细线区隔，避免弥散阴影与厚重灰色背景块。",
    "CLI 安装指令、快捷键徽标与更新标签统一采用 12px Geist Mono 等宽字体并微放 +0.05em 字距。"
  ],
  antiAiRulesEn: [
    "NEVER wash the #FAFAFA architectural hero in pastel purple/blue mesh blobs or neon gradients.",
    "NEVER apply heavy multi-layered drop shadows under feature bento cards; rely strictly on 1px #E6E6E6 border contrast.",
    "NEVER replace real customer site previews and code diagrams with decorative 3D floating shapes or generic developer avatars.",
    "NEVER bloat button border-radius into bubbly pills on the Next.js docs or header controls; keep crisp 6px–8px architectural corners."
  ],
  antiAiRulesZh: [
    "严禁在 #FAFAFA 浅白建筑首屏铺设粉紫弥散光斑或多彩渐变背景。",
    "严禁给便当卡片叠加厚重多层弥散投影，仅靠 1px #E6E6E6 细线与纯白卡面建立清晰层次。",
    "严禁使用 3D 悬浮几何球或 AI 风格程序员插画替代真实的标杆网站截屏与架构示意图。",
    "严禁将顶栏检索框与主次操作按钮改成臃肿大圆角胶囊，保持 6px–8px 利落建筑圆角。"
  ],
  scraped: nextjsScrapedData
};
