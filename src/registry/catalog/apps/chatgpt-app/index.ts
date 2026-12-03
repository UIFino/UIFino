import type { CatalogBrandSpec } from "@/core/design-md";
import { chatgptAppScreens } from "./screens";

export const chatgptAppSpec: CatalogBrandSpec = {
  id: "chatgpt-app",
  slug: "chatgpt.ios",
  name: "ChatGPT",
  kind: "app",
  defaultTheme: "light",
  logoUrl: "/catalog/apps/chatgpt-app/icon.png",
  platformLabel: "iOS · AI Assistant",
  category: "AI & LLM",
  tags: ["mobile", "ios", "light", "chat", "ai", "minimal"],
  shortTagsZh: ["移动应用", "AI 助手", "极简对话", "留白充足"],
  shortTagsEn: ["iOS App", "AI Assistant", "Minimal Chat", "Generous Air"],
  goodForZh: ["对话助手", "写作工具", "AI 应用", "问答产品"],
  goodForEn: ["Chat Assistants", "Writing Tools", "AI Apps", "Q&A Products"],
  notForZh: ["数据大屏", "电商促销", "社交信息流"],
  notForEn: ["Data Wallboards", "Flash-Sale Stores", "Social Feeds"],
  summaryZh:
    "近白画布（#FBFBFB）占 78%，回答直接铺在画布上、不套气泡；用户消息是 #ECF4FC 浅蓝圆角气泡配蓝字，唯一的饱和色是 #047CFC，用在右下角语音按钮上。",
  summaryEn:
    "A near-white canvas (#FBFBFB) covers 78% of the screen; answers sit directly on it with no bubble, user messages are #ECF4FC pale-blue bubbles with blue text, and the only saturated color is #047CFC on the voice button.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "SF Pro Text",
    body: "SF Pro Text",
    mono: "SF Mono",
    tracking: "-0.01em",
    serif: false
  },
  radiusScale: ["8px", "20px", "28px", "9999px"],
  defaultRadius: "20px",
  spacingScale: [4, 8, 12, 16, 24, 32],
  archetype: "mobile-chat",
  ctaLabel: "Ask ChatGPT",
  light: {
    canvas: "#FBFBFB",
    surface: "#ECF4FC",
    elevated: "#EBEBEB",
    border: "#C4C4C4",
    ink: "#0B0B0B",
    muted: "#888888",
    accent: "#047CFC",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#151515",
    surface: "#1B2430",
    elevated: "#262626",
    border: "#3A3A3A",
    ink: "#FBFBFB",
    muted: "#A1A1A1",
    accent: "#047CFC",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Put assistant answers straight on the #FBFBFB canvas at 16pt with ~24pt line height and a 16pt side margin; never wrap them in a bubble or card.",
    "Draw user messages as right-aligned #ECF4FC bubbles with ~20pt corners and blue text, capped at about 75% of the screen width.",
    "Float a pill composer about 48pt tall at the bottom with a plus on the left, a microphone and a 32pt #047CFC voice button on the right.",
    "Keep header controls as two or three small round white buttons (~36pt) with a soft shadow floating over the canvas, with no title bar."
  ],
  rulesZh: [
    "助手的回答直接放在 #FBFBFB 画布上，16pt 字、约 24pt 行高、左右边距 16pt，不套气泡或卡片。",
    "用户消息是靠右的 #ECF4FC 气泡，圆角约 20pt、蓝字，宽度最多占屏幕约 75%。",
    "底部悬浮一个约 48pt 高的药丸输入框，左边是加号，右边是麦克风和 32pt 的 #047CFC 语音按钮。",
    "顶部控件是两三个约 36pt 的白色小圆按钮，带柔和阴影悬在画布上，不做标题栏。"
  ],
  antiAiRulesEn: [
    "NEVER put assistant replies inside colored bubbles or cards; only the user's message gets a tinted bubble.",
    "NEVER add a purple-blue gradient to the canvas or buttons; the single accent is a flat #047CFC.",
    "NEVER stack a title bar and borders on top; the header is floating round buttons over the content.",
    "NEVER use more than one accent hue; reply actions (copy, like, share) are small 16pt gray-black line icons in a row."
  ],
  antiAiRulesZh: [
    "严禁把助手回复放进彩色气泡或卡片，只有用户消息有浅蓝气泡。",
    "严禁给画布或按钮加紫蓝渐变，唯一强调色是纯色 #047CFC。",
    "严禁加标题栏和分割线，顶部就是悬在内容上的圆形按钮。",
    "严禁使用第二种强调色；回复下的复制、点赞、分享是一排 16pt 的黑灰线性小图标。"
  ],
  appCapture: {
    ...chatgptAppScreens,
    ptWidth: 393,
    measuredThemes: ["light"],
    measuredColors: [
      { roleZh: "画布底", roleEn: "Canvas", cssVar: "--brand-canvas", hex: "#FBFBFB", share: "78.1%" },
      { roleZh: "卡片面", roleEn: "Surface", cssVar: "--brand-surface", hex: "#ECF4FC", share: "5.8%" },
      { roleZh: "正文字", roleEn: "Ink", cssVar: "--brand-ink", hex: "#0B0B0B", share: "2.6%" },
      { roleZh: "浮层面", roleEn: "Elevated", cssVar: "--brand-elevated", hex: "#EBEBEB", share: "1.0%" },
      { roleZh: "分割线", roleEn: "Border", cssVar: "--brand-border", hex: "#C4C4C4", share: "0.3%" },
      { roleZh: "次要字", roleEn: "Muted", cssVar: "--brand-muted", hex: "#888888", share: "0.2%" },
      { roleZh: "强调色", roleEn: "Accent", cssVar: "--brand-accent", hex: "#047CFC", share: "0.2%" }
    ],
    measuredTypography: [
      {
        level: "Reply Body",
        detectedFamily: "SF Pro Text",
        freeAlternative: "Inter",
        size: "16pt",
        weight: "400",
        lineHeight: "24pt",
        tracking: "-0.01em",
        cssSnippet: "font-size: 16px; line-height: 24px; color: var(--brand-ink);"
      },
      {
        level: "Reply Bold Lead",
        detectedFamily: "SF Pro Text",
        freeAlternative: "Inter",
        size: "16pt",
        weight: "600",
        lineHeight: "24pt",
        tracking: "-0.01em",
        cssSnippet: "font-size: 16px; font-weight: 600; line-height: 24px;"
      },
      {
        level: "User Bubble",
        detectedFamily: "SF Pro Text",
        freeAlternative: "Inter",
        size: "17pt",
        weight: "400",
        lineHeight: "27pt",
        tracking: "-0.02em",
        cssSnippet: "font-size: 17px; line-height: 27px; color: var(--brand-accent);"
      },
      {
        level: "Composer Hint",
        detectedFamily: "SF Pro Text",
        freeAlternative: "Inter",
        size: "17pt",
        weight: "400",
        lineHeight: "22pt",
        tracking: "-0.01em",
        cssSnippet: "font-size: 17px; line-height: 22px; color: var(--brand-muted);"
      }
    ],
    measuredGeometry: [
      {
        targetZh: "用户气泡",
        targetEn: "User Bubble",
        radius: "20pt",
        border: "none",
        shadow: "none",
        extra: "right-aligned, ~75% max width, 16pt horizontal padding",
        cssSnippet: "border-radius: 20px; background: var(--brand-surface); max-width: 75%;"
      },
      {
        targetZh: "输入框",
        targetEn: "Composer Pill",
        radius: "9999px",
        border: "none",
        shadow: "0 2pt 12pt rgba(0, 0, 0, 0.10)",
        extra: "~48pt tall, floats 16pt above the bottom edge",
        cssSnippet: "height: 48px; border-radius: 9999px; box-shadow: 0 2px 12px rgba(0,0,0,0.10);"
      },
      {
        targetZh: "语音按钮",
        targetEn: "Voice Button",
        radius: "9999px",
        border: "none",
        shadow: "none",
        extra: "32pt circle with a white waveform, 8pt inside the pill's right end",
        cssSnippet: "width: 32px; height: 32px; border-radius: 9999px; background: var(--brand-accent);"
      }
    ]
  }
};
