import type { CatalogBrandSpec } from "@/core/design-md";
import { closeCrmScrapedData } from "./scraped";

export const closeCrmSpec: CatalogBrandSpec = {
  id: "close-crm",
  slug: "close.com",
  siteUrl: "https://www.close.com",
  name: "Close",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/close-crm/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 94 26" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M47.35 18.1c-.03-.03-.07-.05-.11-.05-.04-.01-.08.01-.11.04-1.5 1.4-3.42 2.16-5.41 2.16-4.34 0-7.86-3.55-7.86-7.92S37.38 4.46 41.71 4.46c2 0 3.97.8 5.41 2.2.03.03.07.04.12.04.04 0 .08-.03.11-.06l.63-.83c.05-.07.04-.16-.02-.22-1.73-1.6-3.96-2.49-6.27-2.49-5.08 0-9.21 4.16-9.21 9.26 0 5.11 4.13 9.29 9.21 9.29 2.3 0 4.6-.94 6.3-2.57.06-.06.07-.16.01-.23l-.65-.75Z" fill="currentColor"/><path d="M52.4 2H51.35c-.09 0-.16.07-.16.17v19.29c0 .09.07.16.16.16h1.05c.09 0 .16-.07.16-.16V2.17c0-.1-.07-.17-.16-.17Z" fill="currentColor"/><path d="M62.02 7.73c-3.82 0-6.6 2.92-6.6 6.94 0 4.03 2.78 6.97 6.6 6.97 3.82 0 6.6-2.93 6.6-6.97 0-4.04-2.78-6.94-6.6-6.94Zm0 12.58c-3.1 0-5.26-2.3-5.26-5.6 0-3.31 2.16-5.62 5.26-5.62 3.1 0 5.26 2.31 5.26 5.61 0 3.31-2.16 5.61-5.26 5.61Z" fill="currentColor"/><path d="M75.04 13.82c-1.77-.55-3.31-1.03-3.31-2.6 0-1.37 1.16-2.18 3.1-2.18 1.17 0 2.32.33 3.23.94.04.03.08.03.12.02.04-.01.08-.04.1-.08l.45-.88c.04-.08.01-.17-.06-.22-1.14-.72-2.42-1.09-3.81-1.09-2.15 0-4.44.94-4.44 3.57 0 2.63 2.25 3.28 4.23 3.92 1.77.57 3.44 1.11 3.39 2.81-.1 2.15-2.57 2.31-3.33 2.31-1.6 0-3.16-.61-4.25-1.67-.03-.03-.08-.05-.13-.04-.05.01-.09.04-.11.08l-.48.83c-.04.07-.02.15.03.2 1.22 1.22 3.01 1.92 4.9 1.92 2.16 0 4.69-1 4.69-3.81 0-2.81-2.29-3.39-4.31-4.02Z" fill="currentColor"/><path d="M91.58 9.5C90.48 8.34 88.97 7.73 87.19 7.73c-3.78 0-6.52 2.93-6.52 6.97 0 4.04 2.74 6.95 6.52 6.95 2.07 0 3.91-.78 5.18-2.21.05-.06.05-.16 0-.22l-.6-.7c-.03-.04-.07-.06-.12-.06-.04.01-.09.01-.12.05-1.03 1.17-2.55 1.82-4.29 1.82-2.93 0-5.01-2.08-5.22-5.19h11.24c.08 0 .16-.07.16-.16.04-2.24-.61-4.19-1.84-5.49Zm-9.53 4.36c.3-2.89 2.35-4.82 5.14-4.82 2.78 0 4.68 1.88 4.94 4.82H82.05Z" fill="currentColor"/><path d="M13.37 20.37C5.87 20.37 0 17.13 0 13S5.87 5.64 13.37 5.64s13.37 3.24 13.37 7.37-5.87 7.37-13.37 7.37Zm0-12.57c-5.34 0-11.28 2.14-11.28 5.2 0 3.06 5.94 5.2 11.28 5.2s11.28-2.14 11.28-5.2c0-3.07-5.94-5.2-11.28-5.2Z" fill="#4EC375"/><path d="M17.9 25.59c-3.35 0-7.64-3.44-10.68-8.9C5.49 13.59 4.44 10.32 4.26 7.47 4.06 4.35 4.92 2.05 6.68 1c1.76-1.06 4.12-.68 6.62 1.05 2.29 1.59 4.49 4.17 6.22 7.27 3.75 6.73 3.98 13.63.53 15.7-.65.39-1.38.58-2.16.58Zm-9.02-23.02c-.43 0-.82.1-1.15.3-1.02.61-1.53 2.23-1.39 4.45.17 2.52 1.12 5.47 2.69 8.28 2.67 4.8 7.43 9.07 9.98 7.54 2.56-1.54 1.37-7.94-1.3-12.73-1.56-2.82-3.55-5.14-5.57-6.54-1.21-.84-2.34-1.28-3.27-1.28l.01-.02Z" fill="#1463FF"/><path d="M8.88 25.6c-.8 0-1.54-.2-2.19-.59-1.77-1.06-2.63-3.35-2.43-6.47.19-2.85 1.23-6.12 2.96-9.22C10.97 2.58 16.61-1.07 20.06.99c3.45 2.07 3.22 8.96-.53 15.69-1.73 3.1-3.93 5.68-6.22 7.27-1.57 1.1-3.08 1.65-4.43 1.65Zm8.93-23.05c-2.66 0-6.49 3.73-8.78 7.85-1.57 2.81-2.52 5.75-2.68 8.28-.14 2.22.36 3.84 1.39 4.45 1.02.61 2.63.26 4.41-.98 2.03-1.41 4-3.73 5.57-6.55 2.67-4.79 3.86-11.2 1.3-12.73-.36-.22-.76-.32-1.2-.32Z" fill="#FFBC00"/></svg>',
  platformLabel: "Web · Sales CRM",
  category: "Enterprise",
  tags: ["enterprise", "crm", "light", "royal-blue", "navy-contrast"],
  shortTagsZh: ["企业服务", "销售系统", "浅冷灰调", "蓝白反差"],
  shortTagsEn: ["Enterprise", "Sales CRM", "Cool Mist", "Navy Contrast"],
  goodForZh: ["销售管理官网", "多档定价页", "更新日志页", "智能体产品"],
  goodForEn: ["B2B Sales CRM Sites", "Multi-Tier Pricing", "Release Changelogs", "AI Sales Platforms"],
  notForZh: ["复古人文杂志", "极暗黑客工具", "潮牌电商页"],
  notForEn: ["Editorial Print Mags", "Pure-Dark Hacker Tools", "Streetwear Stores"],
  summaryZh:
    "浅冷灰（#EEF0F6）与纯白（#FFFFFF）明快底板交替切入深海蓝（#061029）证言带与电光蓝（#1463FF）AI 智能体色块，配 60px 紧字距无衬线大标题与 14px 圆角主按钮，呈现高效率 B2B 销售软件标杆秩序。",
  summaryEn:
    "Crisp cool-mist (#EEF0F6) and pure white (#FFFFFF) surfaces punctuated by deep navy (#061029) proof bands and royal-blue (#1463FF) AI agent stages, paired with tight 60px grotesk typography and 14px-radius buttons.",
  openFontAlt: "Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "InnovatorGroteskVF",
    body: "InnovatorGroteskVF",
    mono: "ui-monospace",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["0px", "8px", "14px", "16px"],
  defaultRadius: "14px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "cobalt-navy-b2b-crm",
  ctaLabel: "Try for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#EEF0F6",
    elevated: "#FAFAFA",
    border: "#E0E3EB",
    ink: "#0F0D1F",
    muted: "#4B5268",
    accent: "#1463FF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#061029",
    surface: "#0E1A3B",
    elevated: "#1B274C",
    border: "#303F6C",
    ink: "#F4F6FB",
    muted: "#B9C3DD",
    accent: "#1463FF",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Alternate cool-mist (#EEF0F6) and pure white (#FFFFFF) content zones with full-bleed deep navy (#061029) proof bands and royal blue (#1463FF) AI workflow sections for crisp visual rhythm.",
    "Set H1 (60px) and H2 (40px) in bold 600-weight neo-grotesk at tight 1.07 line-height and -0.025em tracking, anchored by uppercase 11px #1463FF section eyebrows.",
    "Use generous 14px button corners (44px height) and 16px card frames with crisp 1px #E0E3EB borders; elevate the flagship pricing tier by inverting its entire card to #061029 deep navy.",
    "Render response-time counters, pipeline stats, and agent telemetry logs in tabular monospace so sales KPIs stay aligned across breakpoints."
  ],
  rulesZh: [
    "以浅冷灰（#EEF0F6）与纯白（#FFFFFF）承载高频业务界面，穿插整块深海蓝（#061029）数据证言带与电光蓝（#1463FF）智能体板块拉出清晰节奏。",
    "主标题（60px）与区块标题（40px）统一用 600 字重无衬线体配 1.07 紧行高与 -0.025em 紧字距，顶部辅以 11px 全大写电光蓝眉标。",
    "行动按钮坚守 44px 高度与 14px 圆角，内容与定价卡采用 16px 圆角配 1px #E0E3EB 细边；主推套餐通过整卡反转深海蓝底建立视觉焦点。",
    "线索响应计时器、商机指标与智能体检索日志采用等宽数字排版，保证销售数据在多端严格对齐。"
  ],
  antiAiRulesEn: [
    "NEVER wash Close's crisp royal-blue (#1463FF) and deep-navy (#061029) color-blocking into pastel purple-pink SaaS gradients.",
    "NEVER drop the real CRM inbox and pipeline UI previews in favor of abstract 3D floating blobs or generic handshake stock photos.",
    "NEVER apply glowing neon drop-shadows around the inverted Growth pricing card; let the pure #061029 contrast block carry the hierarchy.",
    "NEVER mix sharp 0px corners with oversized 9999px pill buttons; maintain Close's signature 14px button and 16px card radius cadence."
  ],
  antiAiRulesZh: [
    "严禁把标志性的电光蓝（#1463FF）与深海蓝（#061029）纯色块节奏涂改成粉紫渐变风 SaaS 模板。",
    "严禁拿抽象 3D 发光球或握手图库照替代真实的销售收件箱、通话计时与商机管道界面展示。",
    "严禁给深海蓝反差主推套餐卡叠加外发光霓虹投影，靠高对比底色与留白建立主次层级。",
    "严禁混用尖直角与全胶囊按钮，全站按钮统一收敛在 14px 圆角、业务卡片收敛在 16px 圆角。"
  ],
  scraped: closeCrmScrapedData
};
