import type { CatalogBrandSpec } from "@/core/design-md";
import { axiomScrapedData } from "./scraped";

export const axiomSpec: CatalogBrandSpec = {
  id: "axiom",
  slug: "axiom.co",
  siteUrl: "https://axiom.co",
  name: "Axiom",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/axiom/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path transform="translate(0.7 1.8)" d="m12.12 7.27-2.48-4.3a.8.8 0 0 0-.62-.37H7.48c-.36 0-.5-.25-.33-.56L8 .57A.38.38 0 0 0 7.67 0H5.52a.8.8 0 0 0-.62.36L.7 7.6a.8.8 0 0 0 0 .72l1.08 1.86c.18.31.47.32.65 0l.84-1.44c.18-.31.48-.31.66 0l.76 1.32c.11.2.4.36.62.36h4.98a.8.8 0 0 0 .62-.36l1.2-2.07a.8.8 0 0 0 0-.72m-3.34-.2c.18.3.03.56-.33.56H4.58c-.36 0-.5-.26-.33-.57L6.2 3.71c.18-.31.47-.31.65 0z" fill="currentColor"/></svg>',
  platformLabel: "Web · Machine Data",
  category: "Infra",
  tags: ["infra", "dark", "observability", "vermilion", "geist"],
  shortTagsZh: ["桌面网站", "数据基建", "深色主调", "黑曜朱红橙"],
  shortTagsEn: ["Website", "Infra", "Dark-First", "Obsidian Vermilion"],
  goodForZh: ["日志可观测", "事件存储", "运维控制台", "CLI 代理产品"],
  goodForEn: ["Log Observability", "Event Stores", "Ops Consoles", "CLI Agent Products"],
  notForZh: ["浅色阅读博客", "高饱和促销站", "柔和插画消费品"],
  notForEn: ["Light Editorial Blogs", "Flash-Sale Retail", "Pastel Consumer Apps"],
  summaryZh:
    "冷峻纯黑曜石画布（#0B0B0B）辅以极克制斜向暖橙光束、Geist 500 负字距精密排版、Berkeley Mono 遥测终端与紧凑朱红橙（#DA5C2B）主按钮，塑造高密度 PB 级可观测仪器质感。",
  summaryEn:
    "Obsidian #0B0B0B canvas accented by subtle diagonal orange light rays, tight Geist 500 typography, Berkeley Mono telemetry consoles, and compact #DA5C2B vermilion CTAs.",
  openFontAlt: "Geist + JetBrains Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Berkeley Mono",
    tracking: "-0.015em",
    serif: false
  },
  radiusScale: ["6px", "8px", "10px", "14px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "telemetry-dark",
  ctaLabel: "Start free",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F3F3F3",
    border: "#E4E4E4",
    ink: "#0B0B0B",
    muted: "#5C5C5C",
    accent: "#DA5C2B",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B0B0B",
    surface: "#121212",
    elevated: "#1B1B1B",
    border: "#262626",
    ink: "#F5F5F5",
    muted: "#9A9A9A",
    accent: "#DA5C2B",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Ground >= 90% of the canvas in pure obsidian (#0B0B0B) and #121212 workbench surfaces separated by 1px low-glare #262626 hairlines.",
    "Use vermilion orange (#DA5C2B) sparingly for compact 6px-radius primary CTAs, active histogram bars, and whisper-subtle diagonal hero rays.",
    "Set display headings in Geist 500 medium weight (64px H1 / 40px H2) with tight -0.015em to -0.025em tracking and 15px Geist body copy.",
    "Pair every observability console, APL query bar, and billing metric with crisp tabular monospace (Berkeley Mono / JetBrains Mono fallback)."
  ],
  rulesZh: [
    "保持 90% 以上面积为 #0B0B0B 深邃黑曜石画布与 #121212 暗炭工作台，仅靠 1px #262626 极细线区分层级。",
    "朱红橙（#DA5C2B）严格节制于紧凑 6px 圆角主按钮、活跃直方图柱体与极轻斜向首屏光束，杜绝整块大面积铺橙。",
    "大标题采用 Geist 500 中粗（64px H1 / 40px H2）配合 -0.015em 至 -0.025em 负字距，正文维持精炼 15px 密度。",
    "所有查询语句、事件时间轴与按 GB 计费数字统一采用等宽数字字体（开源平替 JetBrains Mono）。"
  ],
  antiAiRulesEn: [
    "NEVER swap #DA5C2B vermilion for generic cyan/purple AI glow blobs; Axiom's atmosphere is dry, warm-instrument obsidian.",
    "NEVER inflate navbar buttons into bulky 48px pills; Axiom's signature primary CTA is razor-compact (28px height, 6px radius).",
    "NEVER hide the product behind abstract 3D network orbs; lead immediately with authentic event histograms, APL queries, and CLI output.",
    "NEVER use thick glowing card borders; rely on 1px #262626 hairlines and subtle elevation contrast between #0B0B0B and #121212."
  ],
  antiAiRulesZh: [
    "严禁用青紫霓虹光团替代克制的斜向暖橙光束与 #DA5C2B 朱红橙，保持冷峻精密仪器基调。",
    "严禁把导航主按钮做大成 48px 笨重胶囊，Axiom 的标志动作键是极致紧凑的 28px 高、6px 微圆角按钮。",
    "严禁用抽象 3D 球体占位，首屏直接展示真实日志直方图、APL 查询语法与 CLI 代理终端。",
    "严禁给卡片加厚重外发光边框，坚持 #0B0B0B 与 #121212 的微阶差与 1px #262626 细线。"
  ],
  scraped: axiomScrapedData
};
