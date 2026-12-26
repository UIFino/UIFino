import type { CatalogBrandSpec } from "@/core/design-md";
import { heygenScrapedData } from "./scraped";

export const heygenSpec: CatalogBrandSpec = {
  id: "heygen",
  slug: "heygen.com",
  siteUrl: "https://www.heygen.com",
  name: "HeyGen",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/heygen/cover.webp",
  logoUrl: "/catalog/heygen/logo.png",
  platformLabel: "Web · AI Video & Avatar Studio",
  category: "AI & LLM",
  tags: ["ai", "light", "video", "cyan", "bold", "creator"],
  shortTagsZh: ["桌面网站", "人工智能", "明快霓虹青", "视频工作台"],
  shortTagsEn: ["Website", "AI & LLM", "Bright Cyan", "Video Studio"],
  goodForZh: ["AI视频站", "创意工具网", "数字人平台", "多档定价页"],
  goodForEn: ["AI Video Apps", "Avatar Studio", "Creator Tools", "Pricing Plans"],
  notForZh: ["严肃政企网", "银行报表页", "纯文字博客"],
  notForEn: ["Gov Portals", "Finance Ledgers", "Text Blogs"],
  summaryZh:
    "以纯净白底（#FFFFFF / 63.6%）托起 80px 紧凑粗体 Solar 宣言标题与淡青蓝（#DFF8FF）光晕提示框，穿插深黑（#0A0A0D）视频智能体工作台章节与高饱和电青（#00C3FF）微标，打造充满电影感的 AI 视频创作平台。",
  summaryEn:
    "Bright white editorial canvas (#FFFFFF, 63.6%) spotlighting tight 80px Solar display type and a pastel-cyan (#DFF8FF) prompt bar, contrasted with obsidian (#0A0A0D) AI video-agent stages and #00C3FF numeric accents.",
  openFontAlt: "Space Grotesk + DM Sans + JetBrains Mono",
  fonts: {
    display: "Solar",
    body: "TT Norms Pro",
    mono: "ui-monospace",
    tracking: "-0.04em",
    serif: false
  },
  radiusScale: ["12px", "16px", "24px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "bright-cyan-ai-video-studio",
  ctaLabel: "Try for free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F6F9",
    elevated: "#DFF8FF",
    border: "#D6DCE5",
    ink: "#232833",
    muted: "#4E5666",
    accent: "#0073A8",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0A0A0D",
    surface: "#14161D",
    elevated: "#1D2230",
    border: "#2E3545",
    ink: "#F2F2EF",
    muted: "#9CA3B2",
    accent: "#00C3FF",
    accentFg: "#081620"
  },
  rules: [
    "Pair crisp #FFFFFF white storytelling sections with soft #DFF8FF cyan ambient washes and full-bleed #0A0A0D cinema showcase bands.",
    "Set oversized bold headlines tightly (80px H1 / -3.2px tracking, Space Grotesk fallback) to create energetic creator-studio momentum.",
    "Reserve electric cyan (#00C3FF on dark, #0073A8 on light for AA contrast) strictly for primary actions, step indices, and active sliders.",
    "Frame video model previews in wide rounded 16px cinema cards letting generated avatars and footage carry all color depth."
  ],
  rulesZh: [
    "在纯净白底（#FFFFFF）叙事区中柔和融入淡青光晕（#DFF8FF），并用整块深黑（#0A0A0D）章节承载视频智能体剧场。",
    "主标题采用超紧凑 80px 粗体（-3.2px 负字距，开源平替 Space Grotesk），释放鲜明的现代创作工具动能。",
    "电青强调色（暗底 #00C3FF / 浅底合规深青 #0073A8）克制用于主生成按钮、步骤编号与激活状态指示。",
    "所有视频模型样片收进利落的 16px 圆角画框，让电影级数字人画面成为绝对视觉焦点。"
  ],
  antiAiRulesEn: [
    "NEVER drown HeyGen's clean daylight video studio in murky dark purple-pink neon slop.",
    "NEVER place white text over bright #00C3FF cyan buttons — pair bright cyan strictly with dark #081620 ink.",
    "NEVER shrink hero display typography into timid 28px SaaS headings.",
    "NEVER clutter the interactive pricing matrix with floating drop-shadows or jarring bordered pills."
  ],
  antiAiRulesZh: [
    "严禁把通透明亮的 AI 视频创作台改成俗套暗黑紫粉霓虹页面。",
    "严禁在明亮 #00C3FF 电青按钮上配白字，亮青按钮必须配深墨 #081620 确保清晰可读。",
    "严禁把极具冲击力的 80px 宣言主标题缩水成平庸小字。",
    "严禁在定价对账矩阵里堆砌浮夸投影或杂乱描边气泡。"
  ],
  scraped: heygenScrapedData
};
