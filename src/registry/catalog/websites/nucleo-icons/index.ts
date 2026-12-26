import type { CatalogBrandSpec } from "@/core/design-md";
import { nucleoIconsScrapedData } from "./scraped";

export const nucleoIconsSpec: CatalogBrandSpec = {
  id: "nucleo-icons",
  slug: "nucleoapp.com",
  siteUrl: "https://nucleoapp.com",
  name: "Nucleo",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/nucleo-icons/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><g fill="currentColor"><path fill-opacity="0.4" d="M22.5 20a3.002 3.002 0 0 1-6 0 3.002 3.002 0 0 1 6 0z"/><path d="M32.504 4.333a2.997 2.997 0 0 1 1.499 2.598v19.706a3.002 3.002 0 0 1-1.5 2.599l-4.005 2.312-8.998-5.195 5.5-3.176V0l7.504 4.333z"/><path d="M14.003 40V16.824l5.5-3.176-8.998-5.195L6.5 10.765A2.998 2.998 0 0 0 5 13.364V33.07a3 3 0 0 0 1.499 2.598L14.003 40z"/></g></svg>',
  platformLabel: "Web · Icon Bundle & Manager",
  category: "Design",
  tags: ["light", "minimal", "icons", "violet", "swiss", "geist"],
  shortTagsZh: ["桌面网站", "设计创意", "图标商店", "冷灰极简"],
  shortTagsEn: ["Website", "Design", "Icon Library", "Swiss Minimal"],
  goodForZh: ["图标资产站", "桌面工具页", "设计系统库", "极简定价页"],
  goodForEn: ["Icon Foundries", "Mac Utility Sites", "Design Assets", "Clean Pricing"],
  notForZh: ["政务门户站", "娱乐直播页", "高饱和促销"],
  notForEn: ["Gov Portals", "Live Streams", "Flash Sales"],
  summaryZh:
    "冷静克制的瑞士图标工具站典范：93% 以上留给纯净白（#FFFFFF）与浅雾灰（#EFF0F0），以宽体全大写 Mona Sans Expanded 标题配 Geist 细排，仅用一抹高纯度电紫（#7653FD）点亮主操作胶囊。",
  summaryEn:
    "Precision minimalist icon foundry anchored by #FFFFFF and #EFF0F0 neutral tiles, wide uppercase Mona Sans Expanded display statements, crisp Geist copy, and surgical #7653FD violet pill CTAs.",
  openFontAlt: "Syne + Geist + Geist Mono",
  fonts: {
    display: "Mona Sans Expanded",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["8px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 86],
  archetype: "swiss-minimal-icon-foundry",
  ctaLabel: "Get Nucleo",
  light: {
    canvas: "#FFFFFF",
    surface: "#EFF0F0",
    elevated: "#FAFAFA",
    border: "#E5E5E7",
    ink: "#0A0A0B",
    muted: "#545455",
    accent: "#7653FD",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C0C0E",
    surface: "#16161A",
    elevated: "#202026",
    border: "#2E2E36",
    ink: "#FAFAFB",
    muted: "#A1A1AA",
    accent: "#9175FF",
    accentFg: "#0A061A"
  },
  rules: [
    "Keep > 92% of the layout in crisp #FFFFFF and soft #EFF0F0 neutrals so intricate SVG icon grids stay instantly scannable without chromatic noise.",
    "Reserve #7653FD violet strictly for primary conversion pills and subtle pricing highlights; pair with #FFFFFF ink in light mode (>4.6:1 WCAG AA).",
    "Contrast wide uppercase display statements (`Syne` fallback) with tight-tracked 15px–19px `Geist` technical descriptions for razor-sharp foundry authority.",
    "Use layered soft elevation (`0 2px 4px` + `0 8px 8px` at 3–4% opacity) on floating pill controls rather than heavy borders."
  ],
  rulesZh: [
    "保持 92% 以上画面为 #FFFFFF 纯白与 #EFF0F0 浅雾灰中性色，确保上千枚 SVG 图标样本轮廓清晰无色彩干扰。",
    "#7653FD 电光紫仅用于主转化胶囊与买断定价焦点，亮色模式下搭配纯白文字确保 WCAG AA 清晰可读。",
    "用全大写宽体展示字（开源平替 Syne）与紧字距 15px～19px Geist 参数正文形成鲜明的工业工具站质感。",
    "悬浮胶囊按钮采用多层极轻投影（3%～4% 不透明度）塑造微妙浮起感，杜绝厚重黑边框。"
  ],
  antiAiRulesEn: [
    "NEVER swamp icon showcase grids with rainbow gradient backgrounds behind every tile.",
    "NEVER bloat Nucleo's centered-mark minimal topbar into a heavy two-row utility ribbon.",
    "NEVER drop the wide uppercase statement hierarchy in favor of generic soft rounded sans headlines.",
    "NEVER add noisy testimonial star stickers or countdown timers to the serene pricing screen."
  ],
  antiAiRulesZh: [
    "严禁在每个图标展示卡片背后叠加彩色渐变，保持浅雾灰中性衬底。",
    "严禁把居中几何标的极简顶栏塞成臃肿的双行菜单条。",
    "严禁把极具辨识度的宽体全大写宣言标题改成平庸常规体。",
    "严禁在买断制定价页堆砌浮夸倒计时或促销爆款角标。"
  ],
  scraped: nucleoIconsScrapedData
};
