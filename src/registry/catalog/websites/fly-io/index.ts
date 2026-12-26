import type { CatalogBrandSpec } from "@/core/design-md";
import { flyIoScrapedData } from "./scraped";

export const flyIoSpec: CatalogBrandSpec = {
  id: "fly-io",
  slug: "fly.io",
  siteUrl: "https://fly.io",
  name: "Fly.io",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/fly-io/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M27.857.094c-.308.035-.788.086-1.071.112-.283.034-.575.068-.643.094-.069.017-.283.051-.472.086-1.174.171-3.068.694-4.285 1.191-.952.394-2.297 1.037-2.7 1.286-3.06 1.954-4.526 3.403-6.326 6.266a44.17 44.17 0 00-.651 1.285c-.712 1.449-1.158 2.803-1.475 4.5-.025.12-.077.352-.12.515-.043.162-.094.591-.128.942-.026.352-.069.806-.095 1.003-.077.609-.094 2.109-.025 2.735.154 1.362.154 1.397.403 2.442.205.832 1.054 3.283 1.328 3.806.103.189.18.36.189.386.034.197 1.123 2.271 1.748 3.334.429.729.78 1.337.78 1.354 0 .018.043.078.086.138a6.6 6.6 0 01.377.531c1.372 2.117 3.746 5.28 5.349 7.14.317.369.745.883.96 1.131.6.72 1.174 1.372 1.843 2.1a137.078 137.078 0 003.24 3.403c.505.506.917.935.917.952 0 .008-.42.437-.926.96-2.571 2.614-3.377 5.023-2.58 7.645.154.506.626 1.526.763 1.655.026.025.163.197.3.385.908 1.218 2.631 2.229 4.157 2.426.583.077 1.886.077 2.4 0 .934-.137 1.997-.574 2.863-1.174 1.388-.969 2.408-2.683 2.588-4.354.155-1.355-.034-2.392-.651-3.669-.497-1.046-1.054-1.783-2.16-2.914-.463-.472-.857-.883-.866-.917-.017-.052.686-.806 2.966-3.18 2.057-2.143 4.697-5.263 6.737-7.972 1.149-1.526 2.88-4.046 3.334-4.86.12-.214.283-.506.369-.643 1.886-3.18 3.171-6.291 3.54-8.614.026-.163.069-.394.094-.514.155-.755.206-2.315.103-3.652-.06-.925-.428-3.145-.626-3.797a13.618 13.618 0 01-.162-.6c-.163-.78-.952-2.588-1.646-3.806-1.397-2.451-3.609-4.697-6.137-6.222-.883-.532-2.46-1.286-3.232-1.552a7.185 7.185 0 01-.694-.257c-.069-.034-.746-.223-1.5-.411-1.303-.335-1.98-.463-3.034-.575A88.965 88.965 0 0132.4.12c-.369-.077-3.96-.094-4.543-.026zM29.4 23.331c0 10.663-.017 19.363-.034 19.346-.189-.214-2.503-4.86-3.309-6.634-.934-2.066-.926-2.049-1.5-3.48-1.071-2.649-2.194-5.992-2.571-7.689-.635-2.803-.772-3.917-.763-6.188 0-1.526.051-2.537.163-3.343.025-.163.06-.472.085-.686.026-.214.06-.446.086-.514.017-.069.052-.283.086-.472.197-1.371.917-3.6 1.577-4.911 1.234-2.434 3.094-4.106 5.186-4.646.334-.085.694-.163.805-.163l.189-.008v19.388zm7.414-18.6c1.466.498 3.643 1.706 4.646 2.563.6.515 2.006 1.989 2.28 2.383.146.214.283.412.317.437.12.103.797 1.32 1.14 2.057.403.858.832 2.126.994 2.915.052.257.12.565.138.685.317 1.578.36 4.089.085 5.349-.6 2.794-2.125 6-4.62 9.686-1.088 1.603-.977 1.448-1.885 2.665-.669.892-2.82 3.609-2.958 3.729-.025.026-.385.429-.788.9a115.48 115.48 0 01-2.692 3.009c-.137.145-.462.488-.72.754-.248.266-.471.48-.48.463-.017-.017.043-.163.12-.326.086-.163.54-1.071 1.012-2.014a72.562 72.562 0 001.886-3.943c1.285-2.829 2.957-7.252 3.411-9.043.026-.069.154-.574.3-1.114.146-.54.283-1.089.3-1.217a2.62 2.62 0 01.129-.446c.042-.129.068-.223.042-.223-.017 0 0-.12.043-.274.043-.146.103-.429.129-.617.026-.198.068-.472.103-.609.205-1.046.265-2.057.24-4.114-.017-1.226-.043-2.323-.069-2.443a8.409 8.409 0 01-.094-.729c-.034-.283-.069-.608-.086-.728-.026-.12-.06-.335-.086-.472-.12-.797-.171-1.02-.368-1.843-.806-3.394-2.383-6.137-4.483-7.825l-.377-.3.806.205c.445.12 1.165.326 1.585.48zm-6.24 45.858c.583.54 1.397 1.585 1.629 2.108.557 1.26-.163 2.606-1.552 2.897-.411.086-1.2.035-1.611-.103-.557-.18-1.217-.814-1.346-1.285-.145-.532-.111-1.063.112-1.535.394-.848 1.825-2.442 2.194-2.442.094 0 .351.162.574.36z" fill="currentColor" fill-rule="nonzero"/></svg>',
  platformLabel: "Web · Edge Compute Cloud",
  category: "Infra",
  tags: ["infra", "light", "serif", "violet", "edge-vm"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "衬线柔紫"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Editorial Violet"],
  goodForZh: ["边缘云官网", "微虚机平台", "按量定价页", "代理沙箱站"],
  goodForEn: ["Edge Cloud Sites", "Micro-VM Platforms", "Usage Pricing", "Agent Sandboxes"],
  notForZh: ["暗黑金融盘", "促销电商站", "新闻资讯网"],
  notForEn: ["Dark Trading Terminals", "Flash-Sale E-Commerce", "News Portals"],
  summaryZh:
    "通透纯白画布（#FFFFFF）与柔薰衣草紫卡片（#FAF8FF）之间穿插 #1E1442 深靛紫插叙暗带，配 Mackinac 温暖编辑衬线大标题、深紫墨字（#22183C）与电光紫（#7C3AED）主动作，打破千篇一律的冷硬黑底云官网套路。",
  summaryEn:
    "Airy #FFFFFF canvas and #FAF8FF lavender surfaces punctuated by #1E1442 deep-indigo bands, pairing warm Mackinac editorial serif display type (#22183C) with #7C3AED violet accents.",
  openFontAlt: "Fraunces + Bricolage Grotesque + JetBrains Mono",
  fonts: {
    display: "Mackinac",
    body: "Fricolage Grotesque",
    mono: "ui-monospace",
    tracking: "-0.04em",
    serif: true
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "edge-cloud-serif-light",
  ctaLabel: "Sign Up",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAF8FF",
    elevated: "#F2EEFC",
    border: "#E7E6F4",
    ink: "#22183C",
    muted: "#564C73",
    accent: "#7C3AED",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#191034",
    surface: "#1E1442",
    elevated: "#2A1F54",
    border: "#382B66",
    ink: "#FAF8FF",
    muted: "#A39AC1",
    accent: "#A78BFA",
    accentFg: "#191034"
  },
  rules: [
    "Keep >= 75% of the marketing surface in crisp #FFFFFF and #FAF8FF lavender-white, punctuating long scroll depth with deliberate #1E1442 / #191034 deep-plum bands.",
    "Pair warm 500-weight Mackinac editorial serif display titles (68px H1, -0.04em tracking, #22183C plum ink) with geometric Bricolage Grotesque labels and JetBrains Mono terminals.",
    "Frame workload cards and pricing tiers with 1px #E7E6F4 lavender hairlines and 16px corners rather than heavy drop shadows.",
    "Reserve #7C3AED violet for primary actions and KPI callouts, using #F86D60 coral exclusively on the compact asymmetric header Sign Up pill."
  ],
  rulesZh: [
    "保持 75% 以上画面为通透 #FFFFFF 纯白与 #FAF8FF 淡薰衣草底，仅在技术栈暗带与页脚果断切入 #1E1442 / #191034 深紫黑形成明暗节奏。",
    "标题采用 500 字重 Mackinac 温暖编辑衬线体（开源平替 Fraunces，68px、-0.04em 紧字距、#22183C 深紫墨色），配几何无衬线正文与等宽终端窗。",
    "工作负载卡片与四档定价列统一采用 1px #E7E6F4 浅紫灰细描边与 16px 温和圆角，克制阴影浓度。",
    "电光紫（#7C3AED）主掌核心动作与大号量化指标，珊瑚橙（#F86D60）仅节制用于顶栏异形右圆角注册胶囊。"
  ],
  antiAiRulesEn: [
    "NEVER turn Fly.io into a generic obsidian-black developer template; its signature identity is airy white + soft lavender clouds paired with plum ink.",
    "NEVER replace the warm Mackinac/Fraunces editorial serif headlines with rigid all-caps geometric sans-serifs.",
    "NEVER use pure neutral #000000/#666666 grays on white surfaces; tint text and borders toward plum (#22183C / #564C73 / #E7E6F4).",
    "NEVER flood the pricing usage tables with neon purple gradients; keep per-second rate cells clean, scannable, and tabular-aligned."
  ],
  antiAiRulesZh: [
    "严禁把 Fly.io 做成千篇一律的纯黑暗夜开发者官网，其辨识度来自明亮白底、柔紫云雾与深紫黑插叙暗带的反差。",
    "严禁把温暖的 Mackinac / Fraunces 编辑衬线大标题换成生硬冷冰的全大写机械无衬线体。",
    "严禁在白底上使用死板中性纯黑与纯灰，所有字色与细边均须带轻微紫墨色相（#22183C / #564C73 / #E7E6F4）。",
    "严禁给按秒计费价格表叠加炫彩紫粉渐变底，保持表格底色干净纯白与数字等宽对齐。"
  ],
  scraped: flyIoScrapedData
};
