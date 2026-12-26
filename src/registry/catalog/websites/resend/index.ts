import type { CatalogBrandSpec } from "@/core/design-md";
import { resendScrapedData } from "./scraped";

export const resendSpec: CatalogBrandSpec = {
  id: "resend",
  slug: "resend.com",
  siteUrl: "https://resend.com",
  name: "Resend",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/resend/cover.webp",
  logoSvg:
    '<svg role="img" aria-label="Resend" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 377 81" fill="none"><path fill="currentColor" d="M103.704 22.537c17.023 0 29.411 11.829 28.532 33.327H90.781c1.548 5.975 5.684 11.109 13.963 11.109 4.635 0 8.871-1.279 12.068-5.275h14.306l-.241 1.279C128.4 73.926 115.932 80 104.744 80c-17.743 0-29.65-11.988-29.65-28.691 0-16.704 11.907-28.772 28.61-28.772Zm119.96 0c17.103 0 29.411 11.829 28.612 33.327H210.81c1.529 5.975 5.635 11.109 13.974 11.109 4.635 0 8.871-1.279 11.988-5.275h14.386l-.241 1.279C248.44 73.926 235.972 80 224.784 80c-17.743 0-29.651-11.988-29.651-28.691 0-16.704 11.908-28.772 28.531-28.772Zm-60.978-.32c12.627 0 23.736 4.556 26.933 15.745l.32 1.2h-15.744c-3.357-4.157-7.833-4.717-11.509-4.717-3.437 0-8.871.88-8.871 4.237 0 3.116 3.596 4.155 6.713 4.554l9.111.96c14.465 1.278 20.859 6.953 20.859 18.062 0 12.787-12.707 17.582-25.254 17.582-12.548 0-25.576-5.594-28.053-16.943l-.239-1.199h16.143c2.237 6.392 12.542 5.915 12.149 5.914 6.073 0 9.829-1.838 9.83-4.795 0-1.918-.64-4.156-6.873-4.955l-9.511-.959c-12.548-.879-20.14-7.512-20.14-17.422 0-12.148 11.509-17.263 24.136-17.263Zm214.185 56.184h-15.504l.799-7.752c-2.157 4.636-9.111 9.19-17.822 9.19-14.385 0-26.054-11.028-26.054-28.45 0-17.423 11.509-28.452 26.054-28.452 7.912 0 12.787 2.557 17.103 6.953V0h15.424v78.401ZM48.081 0c15.184 0 24.215 9.03 24.215 21.019 0 11.988-9.03 21.019-24.216 21.02h-7.672L78.53 78.4H51.597L22.587 50.83c-2.079-1.918-3.038-4.156-3.038-6.074 0-2.717 1.918-5.114 5.594-6.153l14.945-3.996c5.674-1.519 9.59-5.915 9.591-11.669 0-7.032-5.754-11.109-12.867-11.109H.128V0H48.08Zm241.677 22.617c13.587 0 23.098 9.91 23.098 24.056V78.4h-15.505v-29.09c0-7.992-4.236-12.788-11.748-12.788-7.513 0-12.388 4.955-12.388 12.787v29.091h-15.184V23.736h15.423l-.718 8.711c2.238-4.395 9.19-9.83 17.022-9.83Zm58.262 13.906c-9.35 0-14.306 6.954-14.306 14.866 0 8.471 5.595 14.945 14.306 14.945 8.391 0 13.826-6.554 13.826-14.945 0-8.392-5.275-14.866-13.826-14.866Zm-244.316-1.598c-7.554 0-11.871 4.512-13.21 10.55h26.148a24.052 24.052 0 0 0-.63-2.239c-1.918-5.434-6.394-8.311-12.308-8.311Zm119.96 0c-7.489 0-11.793 4.512-13.13 10.55h26.148a24.052 24.052 0 0 0-.63-2.239c-1.918-5.434-6.394-8.311-12.388-8.311Z"/></svg>',
  platformLabel: "Web · Email API",
  category: "DevTools",
  tags: ["dark", "devtools", "serif", "minimal", "code"],
  shortTagsZh: ["桌面网站", "开发工具", "纯黑舞台", "衬线混排"],
  shortTagsEn: ["Website", "DevTools", "Pitch Black", "Editorial Serif"],
  goodForZh: ["接口官网", "邮件工具", "开发定价", "接口文档"],
  goodForEn: ["API Landings", "Email Platforms", "Dev Pricing", "API Docs"],
  notForZh: ["明亮社区", "促销电商", "少儿产品"],
  notForEn: ["Bright Communities", "Flash-Sale E-Commerce", "Kids Products"],
  summaryZh:
    "92.6% 纯黑 #000000 舞台配 96px domaine 优雅衬线大标题、冰蓝微光 1px 玻璃细框（rgba(214,235,253,0.12)）与 Commit Mono 多语言 SDK 窗，兼具先锋雕塑感与极致开发者克制。",
  summaryEn:
    "92.6% pitch #000000 stage pairing 96px domaine editorial serif headlines, hairline ice-blue glass borders, and crisp Commit Mono multi-SDK code windows.",
  openFontAlt: "Newsreader + Inter + JetBrains Mono",
  fonts: {
    display: "domaine",
    body: "Inter Website",
    mono: "Commit Mono Website",
    tracking: "-0.01em",
    serif: true
  },
  radiusScale: ["8px", "12px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 56, 80],
  archetype: "sdk-minimal",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F9FA",
    elevated: "#F1F3F5",
    border: "#E6E8EB",
    ink: "#11181C",
    muted: "#687076",
    accent: "#11181C",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#000000",
    surface: "#080A0C",
    elevated: "#121518",
    border: "#212629",
    ink: "#F0F0F0",
    muted: "#A1A4A5",
    accent: "#FFFFFF",
    accentFg: "#000000"
  },
  rules: [
    "Anchor the marketing canvas on true #000000 pitch black (>90% viewport area) so sculptural 3D forms and subtle ice-blue borders carry maximum presence.",
    "Pair monumental 96px 400-weight editorial serif (domaine / Newsreader) strictly for hero headlines with tight-tracked 56px geometric sans (Inter -0.05em) for section headings.",
    "Frame dark glass surfaces with hairline rgba(214,235,253,0.12) / #212629 borders and keep primary CTAs in refined 16px-radius dark glass pills.",
    "Switch documentation routes intentionally to crisp #FFFFFF light paper for extended API reading legibility."
  ],
  rulesZh: [
    "官网营销页坚持 90% 以上面积为纯黑 #000000 舞台，仅靠微弱斜向高光与冰蓝微光细框拉出空间深度。",
    "首屏标题使用 96px 400 字重高雅衬线体（domaine / 平替 Newsreader），章节标题转为 -0.05em 紧字距无衬线，正文稳在 18px #A1A4A5。",
    "暗黑卡片与主按钮统一采用 16px 圆角暗玻璃配 rgba(214,235,253,0.12) 极细边框，零刺眼大霓虹阴影。",
    "SDK 代码窗使用 Commit Mono（平替 JetBrains Mono）真实高亮，长文 API 文档区主动切至纯白高可读阅读纸。"
  ],
  antiAiRulesEn: [
    "NEVER swap pure #000000 for washed-out #1E293B navy slate or muddy purple gradients.",
    "NEVER apply heavy 800-weight bold styling to the editorial serif hero headline; 400 regular weight is critical to the refined contrast.",
    "NEVER flood dark cards with cyan/magenta neon box-shadows; rely strictly on 1px translucent ice-blue hairlines.",
    "NEVER replace copyable multi-language SDK tabs with generic abstract SaaS feature icons."
  ],
  antiAiRulesZh: [
    "严禁把纯黑 #000000 画布替换成灰蓝 #1E293B 或廉价紫青渐变背景。",
    "严禁给衬线大标题强加 700/800 粗体，必须保持 400 常规字重以维持锐利刀锋优雅感。",
    "严禁在暗黑卡片外层堆叠发光霓虹外阴影，层次仅靠 1px 冰蓝微光描边与极轻顶部光晕。",
    "严禁用抽象插画替代真实可切换的多语言 SDK 代码窗与实时邮件预览。"
  ],
  scraped: resendScrapedData
};
