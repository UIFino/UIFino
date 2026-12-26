import type { CatalogBrandSpec } from "@/core/design-md";
import { pylonScrapedData } from "./scraped";

export const pylonSpec: CatalogBrandSpec = {
  id: "pylon",
  slug: "usepylon.com",
  siteUrl: "https://www.usepylon.com",
  name: "Pylon",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/pylon/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M23.6317 4.04813C21.0176 1.43673 17.5407 0 13.8416 0C10.1425 0 6.66563 1.43673 4.05335 4.04631C1.43923 6.65588 0 10.1249 0 13.8176C0 17.5102 1.43923 20.9792 4.05335 23.5888C6.66746 26.1984 10.1444 27.637 13.8434 27.637C17.5424 27.637 21.0194 26.2002 23.6336 23.5906C26.2477 20.9811 27.6869 17.512 27.6869 13.8194C27.6869 10.1268 26.2477 6.65771 23.6336 4.04813H23.6317ZM24.7956 13.8194C24.7956 19.2951 20.7128 23.9406 15.2863 24.6572V2.97792C20.7128 3.69445 24.7956 8.34185 24.7956 13.8176V13.8194ZM5.34389 6.9271C7.12273 4.74268 9.61936 3.34443 12.3987 2.97792V6.9271H5.34389ZM12.3987 9.81156V12.39H2.9831C3.09876 11.5067 3.32455 10.6398 3.65131 9.81156H12.3987ZM12.3987 15.2726V17.851H3.66233C3.3319 17.0227 3.10426 16.1559 2.98677 15.2726H12.3987ZM12.3987 20.7355V24.6572C9.63404 24.2925 7.14477 22.9034 5.36775 20.7355H12.3987Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Agentic B2B Support",
  category: "Enterprise",
  tags: ["enterprise", "light", "electric-violet", "swiss-grid", "hairline"],
  shortTagsZh: ["企业服务", "浅色主调", "电光紫调", "瑞士细格"],
  shortTagsEn: ["Enterprise", "Light-First", "Electric Violet", "Swiss Grid"],
  goodForZh: ["客服平台官网", "生态集成目录", "企业软件首页", "智能体产品站"],
  goodForEn: ["B2B Support Platforms", "Integration Directories", "Enterprise SaaS Landers", "Agentic Product Sites"],
  notForZh: ["柔和手绘消费", "古典长文杂志", "促销电商大屏"],
  notForEn: ["Playful Hand-Drawn Consumer", "Long-Form Literary Mags", "Flash-Sale E-Commerce"],
  summaryZh:
    "纯白瑞士网格底板（#FFFFFF）与高能量电光紫光束（#5D4DFC / #DBE1FF）形成犀利视觉反差，配纯黑悬浮顶栏、Die Grotesk 紧行高大标题、1px 虚线集成目录及斜箭头直角细框卡。",
  summaryEn:
    "Sharp Swiss-grid white canvas (#FFFFFF) punctuated by electric violet motion-streak stages (#5D4DFC / #DBE1FF), a floating pure-black navbar, tight Die Grotesk headlines, dashed integration directories, and crisp hairline cards.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Die Grotesk Vf Roman",
    body: "Die Grotesk Vf Roman",
    mono: "JetBrains Mono",
    tracking: "-0.015em",
    serif: false
  },
  radiusScale: ["0px", "4px", "6px", "12px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "swiss-violet-b2b-enterprise",
  ctaLabel: "Book a demo",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F8FC",
    elevated: "#DBE1FF",
    border: "#DFDFDF",
    ink: "#121212",
    muted: "#575757",
    accent: "#5D4DFC",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B0B0F",
    surface: "#121218",
    elevated: "#1C1B29",
    border: "#2A2A35",
    ink: "#F7F8FC",
    muted: "#A8A8B3",
    accent: "#5D4DFC",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Anchor body sections on pure #FFFFFF with 1px #DFDFDF solid or dashed Swiss grid hairlines; reserve electric violet (#5D4DFC) strictly for hero beams, interactive prompt stages, and hover borders.",
    "Set H1 (72px) and H2 (42px) in crisp neo-grotesk at 1.00 line-height with balanced 400–500 weight, pairing them with 11px uppercase monospace category indices.",
    "Keep card and button geometry razor-sharp (4px radius, zero drop shadow) and pair a floating pure-black #000000 top bar with high-contrast #121212 / #FFFFFF actions.",
    "Use periwinkle #DBE1FF with radial perspective vector lines to frame customer quotes and wireframed agent illustrations rather than generic stock photography."
  ],
  rulesZh: [
    "主体内容坚守纯白 #FFFFFF 画布与 1px #DFDFDF 实线/虚线瑞士网格，将电光紫 #5D4DFC 精准收束在首屏光束、交互控制台与卡片悬停描边。",
    "大标题（72px / 42px）采用 1.00 紧行高与 400–500 克制字重，辅以 11px 全大写等宽分类编号建立工程秩序感。",
    "按钮与内容卡统一采用 4px 锐利微圆角与零投影，顶栏以独立悬浮纯黑 #000000 胶囊条拉高黑白视觉反差。",
    "客户引言与智能体能力卡采用淡薰衣草蓝 #DBE1FF 放射透视底纹配单色线框图与双色调摄影，避免堆砌常规图库照。"
  ],
  antiAiRulesEn: [
    "NEVER turn sharp 4px hairline directory cards into bubbly 24px rounded glassmorphism containers with heavy drop shadows.",
    "NEVER apply multi-stop pink-cyan rainbow gradients over headlines; keep Pylon's chromatic accent strictly monochromatic electric violet (#5D4DFC / #DBE1FF).",
    "NEVER replace the floating pure-black #000000 navbar with a blurry white translucent strip that dilutes hero contrast.",
    "NEVER fill integration cards with dense paragraphs; preserve clean icon + name + concise summary + uppercase mono category taxonomy."
  ],
  antiAiRulesZh: [
    "严禁把 4px 锐利细框集成卡片改成 24px 大圆角毛玻璃重阴影气泡盒。",
    "严禁给标题或按钮套用粉青彩虹渐变，全站高饱和色彩严格锁死在电光紫 #5D4DFC 与淡紫 #DBE1FF 单色系。",
    "严禁把标志性的悬浮纯黑 #000000 导航条替换成灰蒙蒙的浅色半透明顶栏。",
    "严禁在集成网格与动态卡片内堆叠冗长段落，保持图标 + 精炼短句 + 右下 45 度跳转箭头的克制密度。"
  ],
  scraped: pylonScrapedData
};
