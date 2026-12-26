import type { CatalogBrandSpec } from "@/core/design-md";
import { clerkScrapedData } from "./scraped";

export const clerkSpec: CatalogBrandSpec = {
  id: "clerk",
  slug: "clerk.com",
  siteUrl: "https://clerk.com",
  name: "Clerk",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/clerk/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 62 18" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="9" cy="9" rx="2.8125" ry="2.8125" fill="currentColor"/><path d="M14.0714 15.6581C14.3106 15.8974 14.2866 16.2936 14.0055 16.4819C12.5749 17.4401 10.8543 17.999 9.0032 17.999C7.15208 17.999 5.43149 17.4401 4.00095 16.4819C3.71979 16.2936 3.69577 15.8974 3.93505 15.6581L5.99039 13.6028C6.17615 13.417 6.46433 13.3877 6.69814 13.5074C7.3895 13.8616 8.17302 14.0615 9.0032 14.0615C9.83339 14.0615 10.6169 13.8616 11.3083 13.5074C11.5421 13.3877 11.8303 13.417 12.016 13.6028L14.0714 15.6581Z" fill="currentColor"/><path d="M14.0022 1.51706C14.2834 1.70539 14.3074 2.10155 14.0681 2.34084L12.0128 4.39619C11.827 4.58195 11.5388 4.61129 11.305 4.49151C10.6136 4.13733 9.83014 3.9375 8.99996 3.9375C6.20403 3.9375 3.93748 6.20406 3.93748 9C3.93748 9.83019 4.13731 10.6137 4.49149 11.3051C4.61127 11.5389 4.58193 11.827 4.39617 12.0128L2.34083 14.0682C2.10154 14.3074 1.70538 14.2834 1.51705 14.0023C0.558857 12.5717 0 10.8511 0 9C0 4.02944 4.02942 0 8.99996 0C10.8511 0 12.5717 0.55886 14.0022 1.51706Z" fill="currentColor" fill-opacity="0.55"/><path d="M23.4915 5.76562C25.0873 5.76562 26.766 6.38409 27.8372 7.58105L26.3987 9.00879C25.6314 8.21097 24.6291 7.90807 23.6223 7.91504C21.7327 7.91504 20.473 9.21003 20.4729 11.1035C20.4729 12.99 21.7327 14.2891 23.6223 14.2891C24.6215 14.2935 25.55 13.92 26.22 13.2764L27.8762 14.5312C26.9582 15.6985 25.3743 16.453 23.4065 16.4531C20.2 16.4531 18.0002 14.25 18.0002 11.1221C18.0002 7.93345 20.2785 5.7657 23.4915 5.76562Z" fill="currentColor"/><path d="M31.6409 1.6875V16.3125H29.3909V1.6875H31.6409Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M38.3333 5.7666C41.4425 5.76675 43.4534 7.95337 43.4534 10.9727L43.4016 11.9287H35.7405C36.1081 13.4612 37.2036 14.2861 38.6995 14.2861C39.75 14.2861 40.65 13.86 41.2688 13.1533L42.9143 14.626C42.0174 15.6841 40.5638 16.4531 38.5696 16.4531C35.5017 16.4531 33.1877 14.3283 33.1877 11.1006C33.1878 7.88 35.42 5.7666 38.3333 5.7666ZM38.4583 7.91211C37.05 7.91211 36.12 8.68 35.7844 10.0176H40.9622C40.6273 8.68588 39.7775 7.91221 38.4583 7.91211Z" fill="currentColor"/><path d="M50.9065 5.76758V8.41016C48.3304 8.37899 47.2502 9.67343 47.2502 11.373V16.3125H44.8596V5.91309H47.2502V7.48828C48.1012 6.38146 49.3181 5.76855 50.9065 5.76758Z" fill="currentColor"/><path d="M54.7034 1.6875V10.3926L59.05 5.90039H61.7356L58.1946 10.12L61.8538 16.3125H59.25L56.511 11.9385L54.7034 13.88V16.3125H52.3127V1.6875H54.7034Z" fill="currentColor"/></svg>',
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "devtools", "auth", "tactile", "bento", "chamfered"],
  shortTagsZh: ["桌面网站", "开发工具", "浅灰主调", "拟物组件"],
  shortTagsEn: ["Website", "DevTools", "Light-First", "Tactile UI"],
  goodForZh: ["开发者官网", "身份登录框", "多租户后台", "技术文档站"],
  goodForEn: ["Developer Landing", "Auth Components", "B2B SaaS Portals", "SDK Documentation"],
  notForZh: ["重图文杂志", "低龄教育页", "餐饮团购站"],
  notForEn: ["Editorial Magazines", "Kids Learning Apps", "Food Delivery Marketplaces"],
  summaryZh:
    "精密浅灰紫画布（#F7F7F8）衬托多层微环阴影的活体登录框标本，中段以 45° 机械斜切角切入 #131316 炭黑内高光安全便当盒，兼具触感拟物与工业克制。",
  summaryEn:
    "Precision #F7F7F8 light canvas framing multi-shadow tactile <SignUp /> specimens, punctuated by 45-degree chamfered #131316 dark security bentos with 1px inner specular rims.",
  openFontAlt: "Geist + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Söhne Mono",
    tracking: "-0.035em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "tactile-component-devtools",
  ctaLabel: "Sign up",
  light: {
    canvas: "#F7F7F8",
    surface: "#FFFFFF",
    elevated: "#EEEEF0",
    border: "#D9D9DE",
    ink: "#131316",
    muted: "#5E5F6E",
    accent: "#6C47FF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#131316",
    surface: "#19191E",
    elevated: "#212126",
    border: "#2F3037",
    ink: "#F7F7F8",
    muted: "#9394A1",
    accent: "#6C47FF",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Set the base canvas to cool off-white #F7F7F8 so #FFFFFF component cards pop naturally via `0 0 0 1px rgba(0,0,0,0.06)` micro-rings and layered soft shadows.",
    "Transition into #131316 dark technical sections using crisp 45-degree mechanical chamfered edges rather than blurry gradient fades, lighting #212126 cards with `inset 0 1px 0 rgba(255,255,255,0.06)` top rims.",
    "Style tactile primary controls at 6px–8px tight radius in charcoal #2F3037 (with 1px #131316 border and top inner highlight), reserving #6C47FF electric purple strictly for flagship conversion CTAs and active indicators.",
    "Pair tight 700-weight Geist headlines (56px / -0.035em tracking) with 13px monospace CLI & agent prompt pills (`Geist Mono` open-source fallback)."
  ],
  rulesZh: [
    "主画布采用 #F7F7F8 精密浅灰紫而非刺眼纯白，让 #FFFFFF 卡片靠 `1px rgba(0,0,0,0.06)` 外环线与多层微阴影自然浮起。",
    "亮暗区块交替统一用干脆的 45° 机械斜切角切入 #131316 炭黑底座，暗色卡片（#212126）顶部加 1px 6% 白内高光代替厚重外阴影。",
    "常规主按钮采用 6px 小圆角 #2F3037 炭黑填充配顶部内高光，高饱和 #6C47FF 电光紫严控在免费起步主按钮、活跃圆点与底部转化横幅。",
    "标题采用 56px / 700 字重紧凑无衬线（字距 -0.035em），智能体提示词与终端指令统一装入 13px 等宽字体（开源平替 Geist Mono）胶囊。"
  ],
  antiAiRulesEn: [
    "NEVER use blurry purple-pink aurora gradients behind the hero; showcase an authentic, pixel-accurate `<SignUp />` UI specimen on clean #F7F7F8.",
    "NEVER round form inputs or auth buttons to chunky 16px–24px pills inside the auth widget; keep controls crisp at 6px radius with 1px borders.",
    "NEVER blend light and dark sections with muddy vertical linear-gradients; use sharp geometric 45-degree chamfer cuts.",
    "NEVER flood every card icon with neon purple; keep security bento micro-UIs monochrome (#212126 / #2F3037) with subtle specular strokes."
  ],
  antiAiRulesZh: [
    "严禁在首屏背后铺设廉价的紫粉极光模糊光斑，直接在干净的 #F7F7F8 台面上展示像素级真实的登录框组件。",
    "严禁把表单输入框和登录按钮做成臃肿的 16px～24px 大圆角，组件内部统一严守 6px 利落圆角与 1px 细描边。",
    "严禁用脏灰渐变过渡亮暗大区，亮色画布切入 #131316 暗色技术仓必须保持锋利的几何折线边界。",
    "严禁把安全九宫格涂满花哨彩色图标，暗色便当盒内统一使用克制的炭灰单色微缩控件与顶边微高光。"
  ],
  scraped: clerkScrapedData
};
